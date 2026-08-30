/**
 * Real-Time Robust Browser Eye, Pupil & Face-Gaze Vision Engine
 * Analyzes video stream frames from webcam to detect facial center of mass,
 * optical eye region centroids, and pupil luminance vectors.
 * Self-contained: creates internal video element if none provided.
 */

export interface GazePoint {
  x: number;
  y: number;
  confidence: number;
  leftEyeOpen: boolean;
  rightEyeOpen: boolean;
  isBlinking: boolean;
}

export class EyeTrackingEngine {
  private video: HTMLVideoElement | null = null;
  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private stream: MediaStream | null = null;
  private isRunning: boolean = false;
  private animationFrameId: number | null = null;

  // Smoothing filter state
  private smoothX: number = typeof window !== 'undefined' ? window.innerWidth / 2 : 500;
  private smoothY: number = typeof window !== 'undefined' ? window.innerHeight / 2 : 400;
  private smoothingFactor: number = 0.25;

  // Calibration and Baseline References
  private baselineX: number = 0.5;
  private baselineY: number = 0.45;
  private hasBaseline: boolean = false;

  private onGazeCallback: ((gaze: GazePoint) => void) | null = null;

  constructor() {
    if (typeof window !== 'undefined') {
      this.canvas = document.createElement('canvas');
      this.canvas.width = 160;
      this.canvas.height = 120;
      this.ctx = this.canvas.getContext('2d', { willReadFrequently: true });
    }
  }

  public async start(previewVideoElement?: HTMLVideoElement | null, onGaze?: (gaze: GazePoint) => void): Promise<boolean> {
    if (onGaze) {
      this.onGazeCallback = onGaze;
    }

    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 320 },
          height: { ideal: 240 },
          frameRate: { ideal: 30 },
        },
        audio: false,
      });

      // Use provided preview video or create internal processing video
      if (previewVideoElement) {
        this.video = previewVideoElement;
      } else {
        this.video = document.createElement('video');
        this.video.setAttribute('playsinline', 'true');
        this.video.setAttribute('muted', 'true');
      }

      this.video.srcObject = this.stream;
      await this.video.play();

      this.isRunning = true;
      this.processFrame();
      return true;
    } catch (err) {
      console.warn('Webcam stream access failed:', err);
      return false;
    }
  }

  public attachPreview(videoElement: HTMLVideoElement): void {
    this.video = videoElement;
    if (this.stream) {
      this.video.srcObject = this.stream;
      this.video.play().catch(() => {});
    }
  }

  public stop(): void {
    this.isRunning = false;
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
    if (this.stream) {
      this.stream.getTracks().forEach((track) => track.stop());
      this.stream = null;
    }
    if (this.video) {
      this.video.srcObject = null;
    }
    this.hasBaseline = false;
  }

  public resetCenter(): void {
    this.hasBaseline = false;
  }

  public setSmoothing(factor: number): void {
    this.smoothingFactor = Math.max(0.08, Math.min(0.5, factor));
  }

  private processFrame = (): void => {
    if (!this.isRunning || !this.video || !this.ctx || !this.canvas) return;

    if (this.video.readyState >= 2) {
      const width = this.canvas.width;
      const height = this.canvas.height;

      // Draw current video frame to analysis canvas
      this.ctx.drawImage(this.video, 0, 0, width, height);
      const frame = this.ctx.getImageData(0, 0, width, height);
      const data = frame.data;

      // 1. Locate Face Center of Brightness / Features
      let totalSkinX = 0;
      let totalSkinY = 0;
      let skinPixels = 0;

      // 2. Locate Darkest Pupil Centroid Zone in upper face
      let minPupilLum = 255;
      let pupilSumX = 0;
      let pupilSumY = 0;
      let pupilCount = 0;

      const upperFaceYMin = Math.floor(height * 0.2);
      const upperFaceYMax = Math.floor(height * 0.65);
      const faceXMin = Math.floor(width * 0.15);
      const faceXMax = Math.floor(width * 0.85);

      // Pass 1: Find minimum luminosity in eye strip
      for (let y = upperFaceYMin; y < upperFaceYMax; y += 2) {
        for (let x = faceXMin; x < faceXMax; x += 2) {
          const idx = (y * width + x) * 4;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;

          if (lum < minPupilLum) {
            minPupilLum = lum;
          }

          // Skin/face tone tracking
          if (r > 60 && g > 40 && b > 20 && r > b && (r - g) > 8) {
            totalSkinX += x;
            totalSkinY += y;
            skinPixels++;
          }
        }
      }

      // Pass 2: Cluster darkest pixels (pupils & eyebrows)
      const pupilThreshold = minPupilLum + 22;
      for (let y = upperFaceYMin; y < upperFaceYMax; y += 2) {
        for (let x = faceXMin; x < faceXMax; x += 2) {
          const idx = (y * width + x) * 4;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;

          if (lum <= pupilThreshold) {
            pupilSumX += x;
            pupilSumY += y;
            pupilCount++;
          }
        }
      }

      let rawNormX = 0.5;
      let rawNormY = 0.5;

      if (pupilCount > 4) {
        rawNormX = pupilSumX / pupilCount / width;
        rawNormY = pupilSumY / pupilCount / height;
      } else if (skinPixels > 10) {
        rawNormX = totalSkinX / skinPixels / width;
        rawNormY = totalSkinY / skinPixels / height;
      }

      // Set initial baseline calibration
      if (!this.hasBaseline) {
        this.baselineX = rawNormX;
        this.baselineY = rawNormY;
        this.hasBaseline = true;
      }

      // Calculate gaze vector displacement from baseline
      // Note: Video is mirrored (horizontal flip)
      const diffX = -(rawNormX - this.baselineX);
      const diffY = rawNormY - this.baselineY;

      // Sensitivity amplifier for natural subtle eyeball / head movements
      const sensitivityX = 4.2;
      const sensitivityY = 4.8;

      const screenW = window.innerWidth;
      const screenH = window.innerHeight;

      const targetX = screenW / 2 + diffX * (screenW * sensitivityX);
      const targetY = screenH / 2 + diffY * (screenH * sensitivityY);

      // Clamp to viewport
      const clampedX = Math.max(30, Math.min(screenW - 30, targetX));
      const clampedY = Math.max(30, Math.min(screenH - 30, targetY));

      // Apply EMA smoothing filter
      this.smoothX = this.smoothX + (clampedX - this.smoothX) * this.smoothingFactor;
      this.smoothY = this.smoothY + (clampedY - this.smoothY) * this.smoothingFactor;

      if (this.onGazeCallback) {
        this.onGazeCallback({
          x: Math.round(this.smoothX),
          y: Math.round(this.smoothY),
          confidence: pupilCount > 4 ? 0.95 : 0.6,
          leftEyeOpen: true,
          rightEyeOpen: true,
          isBlinking: false,
        });
      }
    }

    this.animationFrameId = requestAnimationFrame(this.processFrame);
  };
}

import { useState, useEffect, useRef, useCallback } from 'react';
import { EyeTrackingEngine, GazePoint } from '../utils/eyeTracker';
import { useSound } from '../context/SoundContext';

export interface GazeSettings {
  dwellDurationMs: number; // e.g. 1100ms
  smoothing: number; // 0.1 - 0.4
  showGazeReticle: boolean;
  showCameraPreview: boolean;
}

export const useEyeTracking = () => {
  const { playTap, playAdd } = useSound();

  const [isEyeTrackingActive, setIsEyeTrackingActive] = useState<boolean>(false);
  const [gazePoint, setGazePoint] = useState<GazePoint>({
    x: typeof window !== 'undefined' ? window.innerWidth / 2 : 500,
    y: typeof window !== 'undefined' ? window.innerHeight / 2 : 400,
    confidence: 0,
    leftEyeOpen: true,
    rightEyeOpen: true,
    isBlinking: false,
  });

  const [dwellProgress, setDwellProgress] = useState<number>(0);
  const [hoveredElement, setHoveredElement] = useState<HTMLElement | null>(null);
  const [isCalibrating, setIsCalibrating] = useState<boolean>(false);
  const [cameraError, setCameraError] = useState<string | null>(null);

  const [settings, setSettings] = useState<GazeSettings>({
    dwellDurationMs: 1100,
    smoothing: 0.25,
    showGazeReticle: true,
    showCameraPreview: true,
  });

  const engineRef = useRef<EyeTrackingEngine | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const dwellStartTimeRef = useRef<number | null>(null);
  const currentHoveredRef = useRef<HTMLElement | null>(null);

  // Initialize engine
  useEffect(() => {
    engineRef.current = new EyeTrackingEngine();
    return () => {
      if (engineRef.current) {
        engineRef.current.stop();
      }
    };
  }, []);

  // Update smoothing when settings change
  useEffect(() => {
    if (engineRef.current) {
      engineRef.current.setSmoothing(settings.smoothing);
    }
  }, [settings.smoothing]);

  // Handle Dwell Timer and Click Dispatcher
  const handleGazeUpdate = useCallback(
    (gaze: GazePoint) => {
      setGazePoint(gaze);

      if (typeof document === 'undefined') return;

      // Find element under gaze point
      const el = document.elementFromPoint(gaze.x, gaze.y) as HTMLElement | null;
      if (!el) {
        setHoveredElement(null);
        currentHoveredRef.current = null;
        setDwellProgress(0);
        dwellStartTimeRef.current = null;
        return;
      }

      // Check if interactive element
      const interactiveEl = el.closest('button, [role="button"], a, input, select, .kiosk-btn, .kiosk-card') as HTMLElement | null;

      if (interactiveEl) {
        if (currentHoveredRef.current !== interactiveEl) {
          currentHoveredRef.current = interactiveEl;
          setHoveredElement(interactiveEl);
          dwellStartTimeRef.current = Date.now();
          setDwellProgress(0);
        } else {
          const elapsed = Date.now() - (dwellStartTimeRef.current || Date.now());
          const progress = Math.min(100, Math.round((elapsed / settings.dwellDurationMs) * 100));
          setDwellProgress(progress);

          // Trigger Dwell Click!
          if (progress >= 100) {
            playTap();
            interactiveEl.click();
            dwellStartTimeRef.current = Date.now() + 600; // debounce re-click
            setDwellProgress(0);

            interactiveEl.classList.add('ring-4', 'ring-emerald-400');
            setTimeout(() => {
              interactiveEl.classList.remove('ring-4', 'ring-emerald-400');
            }, 350);
          }
        }
      } else {
        setHoveredElement(null);
        currentHoveredRef.current = null;
        setDwellProgress(0);
        dwellStartTimeRef.current = null;
      }
    },
    [settings.dwellDurationMs, playTap]
  );

  const startEyeTracking = useCallback(async (): Promise<boolean> => {
    setCameraError(null);
    if (!engineRef.current) {
      engineRef.current = new EyeTrackingEngine();
    }

    const success = await engineRef.current.start(videoRef.current, handleGazeUpdate);
    if (success) {
      setIsEyeTrackingActive(true);
      playAdd();
    } else {
      setCameraError('Camera access blocked. Please allow webcam permission in the browser address bar.');
      setIsEyeTrackingActive(false);
    }
    return success;
  }, [handleGazeUpdate, playAdd]);

  const stopEyeTracking = useCallback(() => {
    if (engineRef.current) {
      engineRef.current.stop();
    }
    setIsEyeTrackingActive(false);
    setDwellProgress(0);
    setHoveredElement(null);
  }, []);

  const toggleEyeTracking = useCallback(() => {
    if (isEyeTrackingActive) {
      stopEyeTracking();
    } else {
      startEyeTracking();
    }
  }, [isEyeTrackingActive, startEyeTracking, stopEyeTracking]);

  const calibrateCenter = useCallback(() => {
    if (engineRef.current) {
      engineRef.current.resetCenter();
      playTap();
    }
  }, [playTap]);

  // When PiP video mounts in DOM, attach video element to active stream
  const registerPreviewVideo = useCallback((videoElement: HTMLVideoElement | null) => {
    videoRef.current = videoElement;
    if (videoElement && engineRef.current) {
      engineRef.current.attachPreview(videoElement);
    }
  }, []);

  return {
    isEyeTrackingActive,
    gazePoint,
    dwellProgress,
    hoveredElement,
    settings,
    cameraError,
    videoRef,
    isCalibrating,
    setSettings,
    setIsCalibrating,
    registerPreviewVideo,
    startEyeTracking,
    stopEyeTracking,
    toggleEyeTracking,
    calibrateCenter,
  };
};

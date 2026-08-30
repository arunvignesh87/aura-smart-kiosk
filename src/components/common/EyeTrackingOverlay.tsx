import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Eye,
  Crosshair,
  Sliders,
  X,
  Minimize2,
  Maximize2,
  Sparkles,
  AlertCircle,
} from 'lucide-react';
import { GazePoint } from '../../utils/eyeTracker';
import { GazeSettings } from '../../hooks/useEyeTracking';
import { useSound } from '../../context/SoundContext';

interface EyeTrackingOverlayProps {
  isActive: boolean;
  onRegisterVideo: (videoElement: HTMLVideoElement | null) => void;
  gazePoint: GazePoint;
  dwellProgress: number;
  hoveredElement: HTMLElement | null;
  settings: GazeSettings;
  cameraError: string | null;
  isCalibrating: boolean;
  onToggleActive: () => void;
  onStartTracking: () => void;
  onStopTracking: () => void;
  onCalibrateCenter: () => void;
  onUpdateSettings: (newSettings: Partial<GazeSettings>) => void;
  onSetCalibrating: (val: boolean) => void;
}

export const EyeTrackingOverlay: React.FC<EyeTrackingOverlayProps> = ({
  isActive,
  onRegisterVideo,
  gazePoint,
  settings,
  cameraError,
  isCalibrating,
  onStopTracking,
  onCalibrateCenter,
  onUpdateSettings,
  onSetCalibrating,
}) => {
  const { playTap } = useSound();
  const [minimized, setMinimized] = useState<boolean>(false);
  const [showSettings, setShowSettings] = useState<boolean>(false);
  const [calibrationStep, setCalibrationStep] = useState<number>(0);

  if (!isActive) return null;

  // 9 Calibration Point Targets
  const calibrationPoints = [
    { x: '10%', y: '10%' },
    { x: '50%', y: '10%' },
    { x: '90%', y: '10%' },
    { x: '10%', y: '50%' },
    { x: '50%', y: '50%' },
    { x: '90%', y: '50%' },
    { x: '10%', y: '90%' },
    { x: '50%', y: '90%' },
    { x: '90%', y: '90%' },
  ];

  return (
    <>
      {/* 9-Point Fullscreen Calibration Wizard Modal */}
      <AnimatePresence>
        {isCalibrating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-99999 bg-slate-950/95 backdrop-blur-xl flex flex-col items-center justify-center select-none"
          >
            <div className="absolute top-8 text-center text-white">
              <h2 className="text-2xl font-extrabold tracking-tight flex items-center justify-center gap-2">
                <Crosshair className="w-6 h-6 text-emerald-400" />
                <span>Aura Gaze™ Eye Calibration</span>
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Keep your head steady and look directly at the pulsing target dot.
              </p>
            </div>

            {/* Pulsing Target Dot */}
            <div
              className="absolute transition-all duration-500 ease-out"
              style={{
                left: calibrationPoints[calibrationStep].x,
                top: calibrationPoints[calibrationStep].y,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <button
                type="button"
                onClick={() => {
                  playTap();
                  if (calibrationStep < calibrationPoints.length - 1) {
                    setCalibrationStep((prev) => prev + 1);
                  } else {
                    onCalibrateCenter();
                    onSetCalibrating(false);
                    setCalibrationStep(0);
                  }
                }}
                className="kiosk-btn group relative flex items-center justify-center"
              >
                <span className="absolute w-20 h-20 rounded-full bg-emerald-500/30 animate-ping" />
                <span className="w-12 h-12 rounded-full bg-emerald-500 text-slate-950 font-black text-sm flex items-center justify-center shadow-[0_0_25px_rgba(52,211,153,1)] ring-4 ring-white">
                  {calibrationStep + 1}
                </span>
              </button>
            </div>

            {/* Exit Calibration */}
            <div className="absolute bottom-8 flex gap-4">
              <button
                type="button"
                onClick={() => {
                  playTap();
                  onSetCalibrating(false);
                  setCalibrationStep(0);
                }}
                className="kiosk-btn px-6 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-sm"
              >
                Skip Calibration
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Picture-in-Picture Webcam Monitor in Bottom-Right */}
      <motion.div
        drag
        dragConstraints={{ left: -600, right: 0, top: -500, bottom: 0 }}
        className="fixed bottom-24 right-6 z-50 select-none shadow-2xl rounded-3xl overflow-hidden border border-emerald-500/50 bg-slate-900/95 backdrop-blur-xl text-white pointer-events-auto"
      >
        {/* Header Bar */}
        <div className="px-3.5 py-2.5 bg-slate-950/90 border-b border-slate-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-extrabold tracking-wider text-emerald-400 uppercase flex items-center gap-1">
              <Eye className="w-3.5 h-3.5" />
              <span>Aura Gaze™ Active</span>
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setShowSettings((p) => !p)}
              className="p-1 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white"
              title="Gaze Settings"
            >
              <Sliders className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setMinimized((p) => !p)}
              className="p-1 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white"
              title={minimized ? 'Maximize' : 'Minimize'}
            >
              {minimized ? <Maximize2 className="w-3.5 h-3.5" /> : <Minimize2 className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={onStopTracking}
              className="p-1 rounded-lg hover:bg-rose-500/20 text-slate-400 hover:text-rose-400"
              title="Close Eye Tracking"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Video Monitor Feed */}
        {!minimized && (
          <div className="p-3 flex flex-col items-center">
            <div className="relative w-48 h-36 rounded-2xl overflow-hidden bg-black border border-slate-800 flex items-center justify-center">
              <video
                ref={(el) => onRegisterVideo(el)}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover scale-x-[-1]"
              />

              {/* Eye Overlay HUD Grid */}
              <div className="absolute inset-0 pointer-events-none border border-emerald-500/30 rounded-2xl flex flex-col items-center justify-center">
                <div className="w-full h-0.5 bg-emerald-500/30" />
                <div className="w-6 h-6 border border-emerald-400/60 rounded-full flex items-center justify-center mt-[-1px]">
                  <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                </div>
              </div>

              {/* Live coordinates indicator */}
              <div className="absolute bottom-1.5 left-1.5 bg-black/80 px-2 py-0.5 rounded text-[10px] font-mono text-emerald-400">
                X:{gazePoint.x} Y:{gazePoint.y}
              </div>
            </div>

            {/* Error Message */}
            {cameraError && (
              <div className="mt-2 p-2 bg-rose-950/80 border border-rose-500/40 rounded-xl text-[11px] text-rose-300 text-center font-medium flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                <span>{cameraError}</span>
              </div>
            )}

            {/* Controls Bar */}
            <div className="mt-2.5 w-full flex items-center justify-between gap-1.5 text-xs">
              <button
                type="button"
                onClick={() => {
                  playTap();
                  onCalibrateCenter();
                }}
                className="kiosk-btn flex-1 py-2 px-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-[11px] flex items-center justify-center gap-1 border border-slate-700"
              >
                <Crosshair className="w-3.5 h-3.5 text-emerald-400" />
                <span>Center Eyes</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  playTap();
                  onSetCalibrating(true);
                }}
                className="kiosk-btn flex-1 py-2 px-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] flex items-center justify-center gap-1 shadow-xs"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>9-Pt Calibrate</span>
              </button>
            </div>

            {/* Settings Expansion Drawer */}
            <AnimatePresence>
              {showSettings && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-2 pt-2 border-t border-slate-800 w-full text-xs text-slate-300 space-y-2"
                >
                  <div>
                    <span className="font-bold text-[11px] text-slate-400 uppercase tracking-wider block mb-1">
                      Dwell Click Speed:
                    </span>
                    <div className="grid grid-cols-3 gap-1">
                      {[
                        { label: 'Fast (1.0s)', val: 1000 },
                        { label: 'Normal (1.3s)', val: 1300 },
                        { label: 'Relaxed (1.8s)', val: 1800 },
                      ].map((item) => (
                        <button
                          key={item.val}
                          type="button"
                          onClick={() => {
                            playTap();
                            onUpdateSettings({ dwellDurationMs: item.val });
                          }}
                          className={`py-1 rounded-lg text-[10px] font-bold ${
                            settings.dwellDurationMs === item.val
                              ? 'bg-emerald-500 text-slate-950'
                              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </motion.div>
    </>
  );
};

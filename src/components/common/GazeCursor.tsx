import React from 'react';
import { motion } from 'framer-motion';
import { GazePoint } from '../../utils/eyeTracker';

interface GazeCursorProps {
  gazePoint: GazePoint;
  dwellProgress: number;
  isHoveringInteractive: boolean;
  visible: boolean;
}

export const GazeCursor: React.FC<GazeCursorProps> = ({
  gazePoint,
  dwellProgress,
  isHoveringInteractive,
  visible,
}) => {
  if (!visible) return null;

  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (dwellProgress / 100) * circumference;

  return (
    <div
      className="fixed pointer-events-none z-9999 transition-transform duration-75 ease-out select-none"
      style={{
        left: `${gazePoint.x}px`,
        top: `${gazePoint.y}px`,
        transform: 'translate(-50%, -50%)',
      }}
    >
      {/* Outer Dwell Progress SVG Ring */}
      <div className="relative flex items-center justify-center">
        <svg className="w-16 h-16 -rotate-90">
          {/* Background circle */}
          <circle
            cx="32"
            cy="32"
            r={radius}
            className={`fill-none stroke-2 ${
              isHoveringInteractive ? 'stroke-white/30' : 'stroke-transparent'
            }`}
          />
          {/* Progress stroke */}
          {isHoveringInteractive && (
            <circle
              cx="32"
              cy="32"
              r={radius}
              className="fill-none stroke-3 stroke-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.8)] transition-all duration-75"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
            />
          )}
        </svg>

        {/* Center Glowing Laser Reticle */}
        <motion.div
          animate={{
            scale: isHoveringInteractive ? (dwellProgress > 80 ? 1.4 : 1.15) : 1,
          }}
          className={`absolute w-5 h-5 rounded-full flex items-center justify-center backdrop-blur-xs transition-colors ${
            isHoveringInteractive
              ? 'bg-emerald-500/80 shadow-[0_0_15px_rgba(52,211,153,1)] ring-2 ring-white'
              : 'bg-cyan-400/80 shadow-[0_0_12px_rgba(34,211,238,0.9)] ring-2 ring-white/80'
          }`}
        >
          {/* Center pinpoint */}
          <div className="w-1.5 h-1.5 rounded-full bg-white shadow-xs" />
        </motion.div>

        {/* Dwell Percentage Badge */}
        {isHoveringInteractive && dwellProgress > 15 && (
          <div className="absolute -bottom-6 bg-slate-900/90 text-emerald-400 text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-md border border-emerald-500/40 shadow-md">
            {dwellProgress}%
          </div>
        )}
      </div>
    </div>
  );
};

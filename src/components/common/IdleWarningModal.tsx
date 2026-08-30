import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, RotateCcw, ArrowRight } from 'lucide-react';
import { useIdleTimer } from '../../hooks/useIdleTimer';
import { useSound } from '../../context/SoundContext';

export const IdleWarningModal: React.FC = () => {
  const { idleWarningOpen, secondsRemaining, continueOrdering, startOver } = useIdleTimer();
  const { playTap } = useSound();

  if (!idleWarningOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/85 backdrop-blur-md"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative w-full max-w-lg bg-white rounded-3xl sm:rounded-[36px] shadow-2xl border border-slate-100 overflow-hidden flex flex-col p-8 sm:p-10 text-center"
        >
          {/* Animated Clock Ring */}
          <div className="mx-auto mb-6 relative flex items-center justify-center">
            <div className="w-24 h-24 rounded-full bg-amber-50 border-4 border-amber-400 flex items-center justify-center text-amber-600 shadow-inner">
              <span className="text-3xl font-extrabold">{secondsRemaining}</span>
            </div>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border-t-4 border-amber-600 pointer-events-none"
            />
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            Still Ordering?
          </h3>
          <p className="text-sm sm:text-base text-slate-500 font-medium mb-8">
            Your session is about to time out to protect your privacy and clear the kiosk.
          </p>

          {/* Action Buttons */}
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => {
                playTap();
                continueOrdering();
              }}
              className="kiosk-btn w-full py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-lg shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2"
            >
              <span>Continue Ordering</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => {
                playTap();
                startOver();
              }}
              className="kiosk-btn w-full py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-base flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4 text-slate-500" />
              <span>Start Over</span>
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

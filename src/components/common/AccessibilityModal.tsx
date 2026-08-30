import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, Type, Sparkles, Volume2, X, Check, Activity } from 'lucide-react';
import { useKiosk } from '../../context/KioskContext';
import { useSound } from '../../context/SoundContext';

export const AccessibilityModal: React.FC = () => {
  const { a11yModalOpen, setA11yModalOpen, a11y, updateA11y, t } = useKiosk();
  const { playTap } = useSound();

  if (!a11yModalOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md"
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          className="relative w-full max-w-xl bg-white rounded-3xl sm:rounded-[36px] shadow-2xl border border-slate-100 overflow-hidden flex flex-col p-6 sm:p-8"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600">
                <Eye className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 tracking-tight">{t.a11y.title}</h3>
                <p className="text-xs text-slate-500 font-medium">Personalize visual & audio comfort</p>
              </div>
            </div>

            <button
              onClick={() => {
                playTap();
                setA11yModalOpen(false);
              }}
              className="kiosk-btn w-12 h-12 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center"
              aria-label="Close accessibility options"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Options Grid */}
          <div className="py-6 space-y-4">
            {/* Large Text */}
            <button
              type="button"
              onClick={() => {
                playTap();
                updateA11y({ largeText: !a11y.largeText });
              }}
              className={`w-full p-4 rounded-2xl border-2 flex items-center justify-between transition-all ${
                a11y.largeText
                  ? 'border-indigo-600 bg-indigo-50/50'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center">
                  <Type className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <span className="font-bold text-base text-slate-900 block">{t.a11y.largeText}</span>
                  <span className="text-xs text-slate-500">Increases font sizing across all screens</span>
                </div>
              </div>
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                  a11y.largeText ? 'bg-indigo-600 text-white' : 'border-2 border-slate-300'
                }`}
              >
                {a11y.largeText && <Check className="w-4 h-4" />}
              </div>
            </button>

            {/* High Contrast */}
            <button
              type="button"
              onClick={() => {
                playTap();
                updateA11y({ highContrast: !a11y.highContrast });
              }}
              className={`w-full p-4 rounded-2xl border-2 flex items-center justify-between transition-all ${
                a11y.highContrast
                  ? 'border-indigo-600 bg-indigo-50/50'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                  <Eye className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <span className="font-bold text-base text-slate-900 block">{t.a11y.highContrast}</span>
                  <span className="text-xs text-slate-500">Pure dark background with ultra high visibility</span>
                </div>
              </div>
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                  a11y.highContrast ? 'bg-indigo-600 text-white' : 'border-2 border-slate-300'
                }`}
              >
                {a11y.highContrast && <Check className="w-4 h-4" />}
              </div>
            </button>

            {/* Reduced Motion */}
            <button
              type="button"
              onClick={() => {
                playTap();
                updateA11y({ reducedMotion: !a11y.reducedMotion });
              }}
              className={`w-full p-4 rounded-2xl border-2 flex items-center justify-between transition-all ${
                a11y.reducedMotion
                  ? 'border-indigo-600 bg-indigo-50/50'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center">
                  <Activity className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <span className="font-bold text-base text-slate-900 block">{t.a11y.reducedMotion}</span>
                  <span className="text-xs text-slate-500">Disables floating transitions & screen motion</span>
                </div>
              </div>
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                  a11y.reducedMotion ? 'bg-indigo-600 text-white' : 'border-2 border-slate-300'
                }`}
              >
                {a11y.reducedMotion && <Check className="w-4 h-4" />}
              </div>
            </button>

            {/* Screen Reader Voice Guidance */}
            <button
              type="button"
              onClick={() => {
                playTap();
                updateA11y({ screenReaderActive: !a11y.screenReaderActive });
              }}
              className={`w-full p-4 rounded-2xl border-2 flex items-center justify-between transition-all ${
                a11y.screenReaderActive
                  ? 'border-indigo-600 bg-indigo-50/50'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
                  <Volume2 className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <span className="font-bold text-base text-slate-900 block">{t.a11y.screenReader}</span>
                  <span className="text-xs text-slate-500">Speaks screen names & actions aloud</span>
                </div>
              </div>
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                  a11y.screenReaderActive ? 'bg-indigo-600 text-white' : 'border-2 border-slate-300'
                }`}
              >
                {a11y.screenReaderActive && <Check className="w-4 h-4" />}
              </div>
            </button>
          </div>

          {/* Footer Save */}
          <button
            type="button"
            onClick={() => {
              playTap();
              setA11yModalOpen(false);
            }}
            className="kiosk-btn w-full py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-base shadow-lg transition-all"
          >
            {t.a11y.close}
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

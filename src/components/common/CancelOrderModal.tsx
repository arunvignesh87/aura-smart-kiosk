import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, X, Trash2, ArrowLeft } from 'lucide-react';
import { useKiosk } from '../../context/KioskContext';
import { useSound } from '../../context/SoundContext';

export const CancelOrderModal: React.FC = () => {
  const { cancelModalOpen, setCancelModalOpen, resetKiosk, t } = useKiosk();
  const { playTap, playRemove } = useSound();

  if (!cancelModalOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative w-full max-w-lg bg-white rounded-3xl sm:rounded-[36px] shadow-2xl border border-slate-100 overflow-hidden flex flex-col p-8 sm:p-10 text-center"
        >
          {/* Danger Icon */}
          <div className="mx-auto mb-5 w-16 h-16 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center">
            <AlertTriangle className="w-8 h-8" />
          </div>

          <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight mb-2">
            {t.cart.confirmCancelModalTitle}
          </h3>
          <p className="text-sm text-slate-500 font-medium mb-8">
            {t.cart.confirmCancelModalDesc}
          </p>

          {/* Action Buttons */}
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => {
                playTap();
                setCancelModalOpen(false);
              }}
              className="kiosk-btn w-full py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-base shadow-lg flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>{t.cart.keepMyOrder}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playRemove();
                resetKiosk(true);
              }}
              className="kiosk-btn w-full py-3.5 rounded-2xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 font-semibold text-base flex items-center justify-center gap-2"
            >
              <Trash2 className="w-4 h-4 text-rose-600" />
              <span>{t.common.cancelOrder}</span>
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

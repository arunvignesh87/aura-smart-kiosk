import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { PackageCheck, ArrowRight, RotateCcw, Utensils, Award } from 'lucide-react';
import { useKiosk } from '../../context/KioskContext';
import { useSound } from '../../context/SoundContext';

export const PickupScreen: React.FC = () => {
  const { currentOrder, resetKiosk, t } = useKiosk();
  const { playTap } = useSound();

  const [countdown, setCountdown] = useState<number>(30);

  const orderNum = currentOrder ? currentOrder.orderNumber : 'A128';

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          resetKiosk(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [resetKiosk]);

  const handleFinish = () => {
    playTap();
    resetKiosk(true);
  };

  return (
    <div className="w-full h-full flex-1 flex flex-col items-center justify-center p-6 bg-slate-950 text-white overflow-hidden select-none">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-xl bg-slate-900/90 border border-slate-800 rounded-3xl sm:rounded-[40px] p-8 sm:p-12 text-center shadow-2xl flex flex-col items-center"
      >
        {/* Animated Package Ready Icon */}
        <div className="w-24 h-24 rounded-3xl bg-emerald-500/10 border-2 border-emerald-500/40 text-emerald-400 flex items-center justify-center mb-6 shadow-xl shadow-emerald-500/20">
          <PackageCheck className="w-14 h-14" />
        </div>

        {/* Title */}
        <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-400 mb-1">
          {t.success.orderReady}
        </span>
        <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
          Collect Your Tray
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 font-medium mt-2 max-w-sm">
          {t.success.pickupCounter}
        </p>

        {/* Big Order Number Banner */}
        <div className="my-8 py-5 px-10 bg-slate-800 rounded-3xl border border-slate-700 shadow-inner">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">
            Order Number
          </span>
          <span className="text-6xl font-black text-white font-mono tracking-wider block mt-1">
            #{orderNum}
          </span>
        </div>

        {/* Finish Button */}
        <button
          type="button"
          onClick={handleFinish}
          className="kiosk-btn w-full py-5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-lg shadow-xl shadow-emerald-500/30 flex items-center justify-center gap-2"
        >
          <span>{t.success.startNewOrder}</span>
          <ArrowRight className="w-6 h-6" />
        </button>

        {/* Auto Reset Timer Text */}
        <span className="text-xs font-semibold text-slate-500 mt-4">
          Resetting kiosk in {countdown}s...
        </span>
      </motion.div>
    </div>
  );
};

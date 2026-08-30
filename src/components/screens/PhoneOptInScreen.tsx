import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Bell, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useKiosk } from '../../context/KioskContext';
import { useSound } from '../../context/SoundContext';

export const PhoneOptInScreen: React.FC = () => {
  const { navigate, setSmsAlertOptIn, t } = useKiosk();
  const { playTap, playCheckout } = useSound();

  const handleYes = () => {
    playCheckout();
    setSmsAlertOptIn(true);
    navigate('PHONE_INPUT');
  };

  const handleNo = () => {
    playTap();
    setSmsAlertOptIn(false);
    navigate('ORDER_TYPE');
  };

  return (
    <div className="w-full h-full flex-1 flex flex-col items-center justify-center p-4 sm:p-8 bg-slate-50 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-xl bg-white rounded-3xl sm:rounded-[36px] p-6 sm:p-10 border border-slate-200/80 shadow-xl text-center"
      >
        {/* Animated Phone Icon */}
        <div className="mx-auto mb-6 w-20 h-20 rounded-3xl bg-emerald-50 text-emerald-600 border border-emerald-200/80 flex items-center justify-center shadow-inner">
          <MessageSquare className="w-10 h-10" />
        </div>

        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          {t.phone.optInTitle}
        </h2>
        <p className="text-sm sm:text-base text-slate-500 max-w-md mx-auto mt-3 font-medium">
          {t.phone.optInDesc}
        </p>

        {/* Benefits list */}
        <div className="my-6 p-4 rounded-2xl bg-slate-50 border border-slate-100 text-left space-y-2">
          <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-700">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Relax at your table or explore nearby</span>
          </div>
          <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-700">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Instant single text alert when your order is ready</span>
          </div>
          <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-700">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{t.phone.optInSubtitle}</span>
          </div>
        </div>

        {/* Choice Buttons */}
        <div className="space-y-3">
          <button
            type="button"
            onClick={handleYes}
            className="kiosk-btn w-full py-5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-lg shadow-xl shadow-emerald-600/30 flex items-center justify-center gap-3"
          >
            <span>{t.phone.yesTextMe}</span>
            <ArrowRight className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={handleNo}
            className="kiosk-btn w-full py-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm"
          >
            {t.phone.noThanks}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

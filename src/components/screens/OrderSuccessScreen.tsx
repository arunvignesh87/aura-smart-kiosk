import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  Clock,
  Printer,
  Mail,
  MessageSquare,
  ArrowRight,
  Sparkles,
  RotateCcw,
  Check,
  Crown,
  Tag,
} from 'lucide-react';
import { useKiosk } from '../../context/KioskContext';
import { useSound } from '../../context/SoundContext';

export const OrderSuccessScreen: React.FC = () => {
  const { currentOrder, activeMember, resetKiosk, navigate, t, config } = useKiosk();
  const { playVictory, playTap, playAdd } = useSound();
  const [receiptFeedback, setReceiptFeedback] = useState<string | null>(null);

  useEffect(() => {
    playVictory();
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#10b981', '#06b6d4', '#f59e0b', '#ec4899'],
      });
    } catch (e) {}
  }, [playVictory]);

  const handleReceiptAction = (type: 'PRINT' | 'EMAIL' | 'SMS') => {
    playAdd();
    if (type === 'PRINT') {
      setReceiptFeedback('Receipt sent to thermal printer!');
    } else if (type === 'EMAIL') {
      setReceiptFeedback('Receipt sent to your email!');
    } else {
      setReceiptFeedback('Receipt sent via SMS text!');
    }
    setTimeout(() => setReceiptFeedback(null), 3000);
  };

  const handleGoToKitchenTracker = () => {
    playTap();
    navigate('ORDER_STATUS');
  };

  const handleDone = () => {
    playTap();
    resetKiosk(true);
  };

  const orderNum = currentOrder ? currentOrder.orderNumber : 'A142';

  return (
    <div className="w-full h-full flex-1 flex flex-col items-center justify-center p-4 sm:p-8 bg-radial from-slate-900 via-slate-950 to-black select-none overflow-y-auto">
      <div className="max-w-md w-full bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-2xl flex flex-col items-center text-center my-auto">
        {/* Animated Celebration Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', damping: 12, stiffness: 200 }}
          className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4 shadow-inner"
        >
          <CheckCircle2 className="w-12 h-12" />
        </motion.div>

        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-1">
          {t.success.thankYou}
        </h2>
        <p className="text-slate-500 text-xs sm:text-sm mb-4">
          {t.success.orderReceived}
        </p>

        {/* VIP Member Points Earned Badge */}
        {activeMember && (
          <div className="w-full mb-4 p-3 rounded-2xl bg-amber-50 border border-amber-200 text-left flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <Crown className="w-4 h-4 text-amber-600" />
              <div>
                <span className="font-extrabold text-amber-950 block">
                  {activeMember.tier} VIP Member: {activeMember.name}
                </span>
                <span className="text-emerald-700 font-bold">
                  +{(currentOrder?.total ? Math.round(currentOrder.total * 10) : 120)} Reward Points Earned!
                </span>
              </div>
            </div>
            <span className="font-mono font-black text-amber-900 bg-amber-200/70 px-2 py-0.5 rounded-md">
              VIP
            </span>
          </div>
        )}

        {/* Big Order Number Token Card */}
        <div className="w-full bg-slate-900 rounded-2xl p-5 mb-5 text-white flex flex-col items-center shadow-lg border border-slate-800">
          <span className="text-xs uppercase font-bold tracking-widest text-slate-400">
            {t.success.orderNumber}
          </span>
          <span className="text-5xl sm:text-6xl font-black tracking-wider my-1 font-mono text-white">
            #{orderNum}
          </span>
          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span>Estimated ready in ~5-8 mins</span>
          </div>
        </div>

        {/* SMS Notification Info */}
        {currentOrder?.phoneNumber && (
          <div className="mb-5 px-4 py-2.5 rounded-2xl bg-emerald-50 border border-emerald-200/80 text-emerald-900 text-xs sm:text-sm font-semibold flex items-center gap-2 w-full">
            <MessageSquare className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="truncate">We will text you at {currentOrder.phoneNumber} when ready!</span>
          </div>
        )}

        {/* Receipt Options */}
        <div className="w-full mb-6">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2.5">
            Receipt Options
          </span>
          <div className="grid grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={() => handleReceiptAction('PRINT')}
              className="kiosk-btn py-3 px-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex flex-col items-center justify-center gap-1"
            >
              <Printer className="w-4 h-4 text-slate-500" />
              <span>{t.success.printReceipt}</span>
            </button>

            <button
              type="button"
              onClick={() => handleReceiptAction('EMAIL')}
              className="kiosk-btn py-3 px-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex flex-col items-center justify-center gap-1"
            >
              <Mail className="w-4 h-4 text-slate-500" />
              <span>{t.success.emailReceipt}</span>
            </button>

            <button
              type="button"
              onClick={() => handleReceiptAction('SMS')}
              className="kiosk-btn py-3 px-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex flex-col items-center justify-center gap-1"
            >
              <MessageSquare className="w-4 h-4 text-slate-500" />
              <span>{t.success.smsReceipt}</span>
            </button>
          </div>

          {receiptFeedback && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-2 text-xs font-bold text-emerald-700 flex items-center justify-center gap-1"
            >
              <Check className="w-3.5 h-3.5" />
              <span>{receiptFeedback}</span>
            </motion.div>
          )}
        </div>

        {/* Primary Action Buttons */}
        <div className="w-full space-y-3">
          <button
            type="button"
            onClick={handleGoToKitchenTracker}
            className="kiosk-btn w-full py-4.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-base shadow-xl shadow-emerald-600/30 flex items-center justify-center gap-3"
          >
            <Sparkles className="w-5 h-5 text-emerald-300" />
            <span>{t.success.viewLiveStatus}</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={handleDone}
            className="kiosk-btn w-full py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs sm:text-sm flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4 text-slate-500" />
            <span>{t.success.startNewOrder}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

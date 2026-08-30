import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, CheckCircle2, Wifi, Sparkles, Phone } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useKiosk } from '../../context/KioskContext';
import { useSound } from '../../context/SoundContext';

export const PaymentProcessingScreen: React.FC = () => {
  const { paymentMethod, total, phoneNumber, createOrder, navigate, config, t } = useKiosk();
  const { playPaymentBeep, playSuccessChime } = useSound();

  const [step, setStep] = useState<'CONTACTLESS' | 'AUTHORIZING' | 'APPROVED'>('CONTACTLESS');

  useEffect(() => {
    // Step 1: Reader Active (1.2s)
    const t1 = setTimeout(() => {
      setStep('AUTHORIZING');
      playPaymentBeep();
    }, 1200);

    // Step 2: Authorizing -> Approved (2.4s)
    const t2 = setTimeout(() => {
      setStep('APPROVED');
      playSuccessChime();

      // Confetti burst
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#10B981', '#34D399', '#F59E0B', '#3B82F6'],
        });
      } catch (e) {}

      // Create Order
      createOrder();
    }, 2400);

    // Step 3: Transition (3.6s)
    // If phone number is missing, automatically open mandatory phone input
    const t3 = setTimeout(() => {
      if (phoneNumber && phoneNumber.trim().length >= 7) {
        navigate('ORDER_SUCCESS');
      } else {
        navigate('PHONE_INPUT');
      }
    }, 3600);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [navigate, createOrder, phoneNumber, playPaymentBeep, playSuccessChime]);

  const getMethodTitle = () => {
    switch (paymentMethod) {
      case 'APPLE_PAY':
        return 'Apple Pay Contactless';
      case 'GOOGLE_PAY':
        return 'Google Pay Contactless';
      case 'CREDIT_CARD':
        return 'Credit / Debit Card EMV';
      case 'GIFT_CARD':
        return 'Gift Card Reader';
      case 'CASH':
        return 'Cash Counter Register';
      default:
        return 'Payment Terminal';
    }
  };

  return (
    <div className="w-full h-full flex-1 flex flex-col items-center justify-center p-6 bg-slate-950 text-white overflow-hidden select-none">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-lg bg-slate-900/90 border border-slate-800 rounded-3xl sm:rounded-[36px] p-8 sm:p-12 text-center shadow-2xl flex flex-col items-center"
      >
        {/* Animated POS Terminal Graphic */}
        <div className="relative mb-8 flex items-center justify-center">
          {step === 'CONTACTLESS' && (
            <>
              <motion.div
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute w-32 h-32 rounded-full bg-emerald-500/20"
              />
              <div className="w-24 h-24 rounded-3xl bg-emerald-500/10 border-2 border-emerald-500/40 text-emerald-400 flex items-center justify-center shadow-lg">
                <Wifi className="w-12 h-12 rotate-90 animate-pulse" />
              </div>
            </>
          )}

          {step === 'AUTHORIZING' && (
            <div className="relative w-24 h-24 rounded-3xl bg-amber-500/10 border-2 border-amber-500/40 text-amber-400 flex items-center justify-center shadow-lg">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
                className="w-12 h-12 rounded-full border-3 border-amber-400 border-t-transparent"
              />
            </div>
          )}

          {step === 'APPROVED' && (
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-24 h-24 rounded-3xl bg-emerald-500 text-slate-950 flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.5)]"
            >
              <CheckCircle2 className="w-14 h-14 stroke-[2.5]" />
            </motion.div>
          )}
        </div>

        {/* Status Text */}
        <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
          {step === 'CONTACTLESS' && 'Please Tap or Insert Card'}
          {step === 'AUTHORIZING' && 'Authorizing Payment...'}
          {step === 'APPROVED' && 'Payment Approved!'}
        </h2>

        <p className="text-xs sm:text-sm text-slate-400 font-medium mb-6">
          {step === 'CONTACTLESS' && `Hold your card or phone near the ${getMethodTitle()}`}
          {step === 'AUTHORIZING' && 'Secure 256-bit encryption in progress'}
          {step === 'APPROVED' && (!phoneNumber ? 'Opening Mobile Number Entry for SMS Updates...' : 'Order confirmed! Printing live receipt...')}
        </p>

        {/* Amount Pill */}
        <div className="px-6 py-2.5 bg-slate-950 border border-slate-800 rounded-2xl text-emerald-400 font-mono font-black text-xl">
          {config.currencySymbol}{total.toFixed(2)} Paid
        </div>
      </motion.div>
    </div>
  );
};

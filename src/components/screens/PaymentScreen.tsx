import React from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Smartphone, Gift, Banknote, ShieldCheck, ArrowRight, Zap } from 'lucide-react';
import { useKiosk } from '../../context/KioskContext';
import { useSound } from '../../context/SoundContext';
import { PaymentMethod } from '../../types/kiosk';

export const PaymentScreen: React.FC = () => {
  const { total, setPaymentMethod, navigate, config, t } = useKiosk();
  const { playPaymentBeep } = useSound();

  const handleSelectPayment = (method: PaymentMethod) => {
    playPaymentBeep();
    setPaymentMethod(method);
    navigate('PAYMENT_PROCESSING');
  };

  return (
    <div className="w-full h-full flex-1 flex flex-col items-center justify-center p-4 sm:p-8 bg-slate-50 overflow-y-auto">
      <div className="w-full max-w-3xl bg-white rounded-3xl sm:rounded-[36px] p-6 sm:p-10 border border-slate-200/80 shadow-xl flex flex-col">
        {/* Header & Total Due Banner */}
        <div className="text-center pb-6 border-b border-slate-100 flex flex-col items-center">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            {t.payment.totalDue}
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight mt-1 font-mono">
            {config.currencySymbol}{total.toFixed(2)}
          </h2>
          <p className="text-xs text-slate-500 font-medium mt-2">
            {t.payment.subtitle}
          </p>
        </div>

        {/* Payment Methods Grid */}
        <div className="py-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Apple Pay */}
          <button
            type="button"
            onClick={() => handleSelectPayment('APPLE_PAY')}
            className="kiosk-btn p-5 rounded-3xl bg-slate-900 hover:bg-slate-800 text-white border border-slate-800 text-left flex items-center justify-between group shadow-md"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-white">
                <span className="text-2xl font-bold"></span>
              </div>
              <div>
                <span className="font-extrabold text-lg block">{t.payment.applePay}</span>
                <span className="text-xs text-slate-400">{t.payment.applePayDesc}</span>
              </div>
            </div>
            <Zap className="w-5 h-5 text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>

          {/* Google Pay */}
          <button
            type="button"
            onClick={() => handleSelectPayment('GOOGLE_PAY')}
            className="kiosk-btn p-5 rounded-3xl bg-white hover:bg-slate-50 text-slate-900 border-2 border-slate-200 hover:border-slate-300 text-left flex items-center justify-between group shadow-xs"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-black text-lg">
                G
              </div>
              <div>
                <span className="font-extrabold text-lg block">{t.payment.googlePay}</span>
                <span className="text-xs text-slate-500">{t.payment.googlePayDesc}</span>
              </div>
            </div>
            <Zap className="w-5 h-5 text-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>

          {/* Credit / Debit Card */}
          <button
            type="button"
            onClick={() => handleSelectPayment('CREDIT_CARD')}
            className="kiosk-btn p-5 rounded-3xl bg-white hover:bg-slate-50 text-slate-900 border-2 border-slate-200 hover:border-slate-300 text-left flex items-center justify-between group shadow-xs"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <CreditCard className="w-6 h-6" />
              </div>
              <div>
                <span className="font-extrabold text-lg block">{t.payment.creditCard}</span>
                <span className="text-xs text-slate-500">{t.payment.creditCardDesc}</span>
              </div>
            </div>
            <Zap className="w-5 h-5 text-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>

          {/* Gift Card */}
          <button
            type="button"
            onClick={() => handleSelectPayment('GIFT_CARD')}
            className="kiosk-btn p-5 rounded-3xl bg-white hover:bg-slate-50 text-slate-900 border-2 border-slate-200 hover:border-slate-300 text-left flex items-center justify-between group shadow-xs"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center">
                <Gift className="w-6 h-6" />
              </div>
              <div>
                <span className="font-extrabold text-lg block">{t.payment.giftCard}</span>
                <span className="text-xs text-slate-500">{t.payment.giftCardDesc}</span>
              </div>
            </div>
            <Zap className="w-5 h-5 text-purple-600 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
        </div>

        {/* Pay Cash at Counter */}
        <div className="pt-4 border-t border-slate-100 flex justify-center">
          <button
            type="button"
            onClick={() => handleSelectPayment('CASH')}
            className="kiosk-btn px-6 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs sm:text-sm flex items-center gap-2"
          >
            <Banknote className="w-4 h-4 text-slate-500" />
            <span>{t.payment.cash}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

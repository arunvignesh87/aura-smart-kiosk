import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, ArrowRight, Check, CheckCircle2, ShieldCheck, MessageSquare, BellRing } from 'lucide-react';
import { useKiosk } from '../../context/KioskContext';
import { useSound } from '../../context/SoundContext';
import { TouchKeypad } from '../common/TouchKeypad';

export const PhoneInputScreen: React.FC = () => {
  const { phoneNumber, setPhoneNumber, navigate, t } = useKiosk();
  const { playTap, playSuccessChime } = useSound();

  const [rawDigits, setRawDigits] = useState<string>(phoneNumber.replace(/\D/g, ''));
  const [countryCode, setCountryCode] = useState<string>('+1');

  // Format as (555) 123-4567
  const formatPhoneNumber = (digits: string) => {
    if (!digits) return '';
    if (digits.length <= 3) return `(${digits}`;
    if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6, 10)}`;
  };

  const formatted = formatPhoneNumber(rawDigits);
  const isValid = rawDigits.length === 10;

  const handleConfirmNumber = () => {
    if (!isValid) return;
    playSuccessChime();
    const finalPhone = `${countryCode} ${formatted}`;
    setPhoneNumber(finalPhone);
    navigate('ORDER_CONFIRM');
  };

  return (
    <div className="w-full h-full flex-1 flex flex-col items-center justify-center p-4 sm:p-6 bg-slate-50 overflow-y-auto select-none">
      <div className="w-full max-w-xl bg-white rounded-3xl sm:rounded-[36px] p-6 sm:p-8 border border-slate-200/80 shadow-xl flex flex-col items-center">
        {/* Mandatory SMS Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-black mb-3">
          <BellRing className="w-3.5 h-3.5 text-emerald-600 animate-bounce" />
          <span>Mandatory for Live SMS Order Tracking</span>
        </div>

        {/* Title */}
        <div className="text-center mb-4">
          <h2 className="text-xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Enter Mobile Number
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1 max-w-md">
            Enter your mobile number before payment to receive instant kitchen updates, digital receipt, and pickup buzzer.
          </p>
        </div>

        {/* Formatted Phone Display Box */}
        <div className="w-full max-w-sm mb-4">
          <div className="flex items-center gap-2 p-3 bg-slate-50 border-2 border-slate-200 rounded-2xl">
            {/* Country flag pill */}
            <div className="px-2.5 py-1.5 bg-white rounded-xl border border-slate-200 text-xs font-bold text-slate-700 flex items-center gap-1 shrink-0">
              <span>🇺🇸</span>
              <span>{countryCode}</span>
            </div>

            <div className="flex-1 text-center font-mono font-black text-xl sm:text-2xl text-slate-900 tracking-wider">
              {formatted || <span className="text-slate-300 font-normal">(___) ___-____</span>}
            </div>

            {isValid && (
              <div className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-xs">
                <Check className="w-4 h-4 stroke-[3]" />
              </div>
            )}
          </div>
        </div>

        {/* Large Touch Keypad */}
        <TouchKeypad
          value={rawDigits}
          onChange={(val) => setRawDigits(val)}
          maxLength={10}
          showClear={true}
        />

        {/* Quick Demo Preset & Submit Action */}
        <div className="w-full max-w-sm mt-4 space-y-2">
          <button
            type="button"
            onClick={() => {
              playTap();
              setRawDigits('9876543210');
            }}
            className="kiosk-btn w-full py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5"
          >
            <span>Quick Fill: 9876543210</span>
          </button>

          <button
            type="button"
            disabled={!isValid}
            onClick={handleConfirmNumber}
            className="kiosk-btn w-full py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-base shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
          >
            <MessageSquare className="w-5 h-5" />
            <span>Confirm & Review Order</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

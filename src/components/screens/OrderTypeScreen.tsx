import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Utensils, ArrowRight, Check, MapPin } from 'lucide-react';
import { useKiosk } from '../../context/KioskContext';
import { useSound } from '../../context/SoundContext';
import { OrderType } from '../../types/kiosk';

export const OrderTypeScreen: React.FC = () => {
  const { orderType, setOrderType, tableNumber, setTableNumber, cart, navigate, t } = useKiosk();
  const { playTap, playCheckout } = useSound();

  const [selectedType, setSelectedType] = useState<OrderType>(orderType);
  const [tableInput, setTableInput] = useState<string>(tableNumber || '14');

  const handleSelectType = (type: OrderType) => {
    playTap();
    setSelectedType(type);
    setOrderType(type);
  };

  const handleContinue = (type?: OrderType) => {
    const finalType = type || selectedType;
    playCheckout();
    setOrderType(finalType);
    if (finalType === 'DINE_IN') {
      setTableNumber(tableInput || '14');
    }

    if (cart && cart.length > 0) {
      navigate('ORDER_CONFIRM');
    } else {
      navigate('CATEGORIES');
    }
  };

  return (
    <div className="w-full h-full flex-1 flex flex-col items-center justify-center p-4 sm:p-8 bg-white overflow-y-auto select-none">
      <div className="w-full max-w-3xl bg-white rounded-3xl sm:rounded-[36px] p-6 sm:p-10 border-2 border-slate-200 shadow-2xl flex flex-col items-center">
        {/* Title */}
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight">
            {t.orderType.title}
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 font-bold mt-1">
            {t.orderType.subtitle}
          </p>
        </div>

        {/* 2 Big Visual Order Type Cards */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-8">
          {/* Take Out Card */}
          <button
            type="button"
            onClick={() => {
              handleSelectType('TAKE_OUT');
              handleContinue('TAKE_OUT');
            }}
            className={`kiosk-btn p-6 sm:p-8 rounded-3xl border-3 flex flex-col justify-between text-left transition-all relative overflow-hidden group ${
              selectedType === 'TAKE_OUT'
                ? 'border-emerald-600 bg-emerald-50/70 shadow-lg shadow-emerald-600/20 ring-2 ring-emerald-500/30'
                : 'border-slate-200 hover:border-slate-400 bg-white hover:bg-slate-50'
            }`}
          >
            {selectedType === 'TAKE_OUT' && (
              <div className="absolute top-4 right-4 w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-xs">
                <Check className="w-4 h-4 stroke-[3]" />
              </div>
            )}
            <div className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform shadow-xs">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <div>
              <h3 className="font-black text-xl sm:text-2xl text-slate-950">
                {t.orderType.takeOutTitle}
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 mt-1 font-semibold">
                {t.orderType.takeOutDesc}
              </p>
            </div>
          </button>

          {/* Dine In Card */}
          <button
            type="button"
            onClick={() => handleSelectType('DINE_IN')}
            className={`kiosk-btn p-6 sm:p-8 rounded-3xl border-3 flex flex-col justify-between text-left transition-all relative overflow-hidden group ${
              selectedType === 'DINE_IN'
                ? 'border-emerald-600 bg-emerald-50/70 shadow-lg shadow-emerald-600/20 ring-2 ring-emerald-500/30'
                : 'border-slate-200 hover:border-slate-400 bg-white hover:bg-slate-50'
            }`}
          >
            {selectedType === 'DINE_IN' && (
              <div className="absolute top-4 right-4 w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-xs">
                <Check className="w-4 h-4 stroke-[3]" />
              </div>
            )}
            <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform shadow-xs">
              <Utensils className="w-8 h-8" />
            </div>
            <div>
              <h3 className="font-black text-xl sm:text-2xl text-slate-950">
                {t.orderType.dineInTitle}
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 mt-1 font-semibold">
                {t.orderType.dineInDesc}
              </p>
            </div>
          </button>
        </div>

        {/* Table Number Option if Dine In is Selected */}
        {selectedType === 'DINE_IN' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full p-4 sm:p-5 rounded-2xl bg-slate-50 border-2 border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 mb-6"
          >
            <div className="flex items-center gap-3 text-center sm:text-left">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-black text-slate-950">Table Locator Number</h4>
                <p className="text-xs text-slate-600 font-semibold">
                  Place this table tent locator on your table for server delivery
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="text"
                value={tableInput}
                onChange={(e) => setTableInput(e.target.value)}
                maxLength={4}
                className="w-20 text-center font-mono font-black text-xl py-2 px-3 bg-white border-2 border-slate-300 rounded-xl text-slate-950 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <button
                type="button"
                onClick={() => handleContinue('DINE_IN')}
                className="kiosk-btn px-4 py-2.5 rounded-xl bg-emerald-600 text-white font-black text-xs shadow-md"
              >
                Confirm Table
              </button>
            </div>
          </motion.div>
        )}

        {/* Continue Action */}
        <button
          type="button"
          onClick={() => handleContinue()}
          className="kiosk-btn w-full max-w-sm py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-base shadow-xl shadow-emerald-600/30 flex items-center justify-center gap-2 transition-all"
        >
          <span>Continue to Menu</span>
          <ArrowRight className="w-5 h-5 stroke-[2.5]" />
        </button>
      </div>
    </div>
  );
};

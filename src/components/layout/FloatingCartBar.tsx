import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { useKiosk } from '../../context/KioskContext';
import { useSound } from '../../context/SoundContext';

export const FloatingCartBar: React.FC = () => {
  const { currentScreen, cart, itemCount, total, navigate, config, t } = useKiosk();
  const { playTap, playCheckout } = useSound();

  const isVisible =
    itemCount > 0 &&
    (currentScreen === 'CATEGORIES' || currentScreen === 'PRODUCTS');

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed bottom-4 left-4 right-4 sm:left-8 sm:right-8 z-40 max-w-4xl mx-auto"
        >
          <div className="bg-slate-900/95 backdrop-blur-xl text-white rounded-3xl p-3.5 sm:p-4 shadow-2xl border border-slate-700/60 flex items-center justify-between gap-4">
            {/* Left: Summary */}
            <div className="flex items-center gap-3.5 pl-2">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center font-extrabold text-lg shadow-md shadow-emerald-500/20">
                {itemCount}
              </div>
              <div>
                <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider block">
                  Current Tray
                </span>
                <span className="text-lg sm:text-xl font-extrabold tracking-tight">
                  {config.currencySymbol}{total.toFixed(2)}{' '}
                  <span className="text-xs font-normal text-slate-400">incl. tax</span>
                </span>
              </div>
            </div>

            {/* Right: Review & Checkout CTA */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  playTap();
                  navigate('CART');
                }}
                className="kiosk-btn h-12 px-5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs sm:text-sm flex items-center gap-2"
              >
                <ShoppingBag className="w-4 h-4 text-slate-300" />
                <span>{t.cart.yourOrder}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  playCheckout();
                  navigate('CART');
                }}
                className="kiosk-btn h-12 px-6 sm:px-8 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm sm:text-base flex items-center gap-2 shadow-lg shadow-emerald-500/30"
              >
                <span>{t.common.checkout}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

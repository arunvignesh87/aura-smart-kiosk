import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  Sparkles,
  SlidersHorizontal,
  Utensils,
  Crown,
  Tag,
} from 'lucide-react';
import { useKiosk } from '../../context/KioskContext';
import { useSound } from '../../context/SoundContext';

export const CartScreen: React.FC = () => {
  const {
    cart,
    updateQuantity,
    removeFromCart,
    startEditingCartItem,
    subtotal,
    memberDiscountAmount,
    memberDiscountRate,
    activeMember,
    tax,
    total,
    phoneNumber,
    navigate,
    products,
    addToCart,
    config,
    t,
  } = useKiosk();

  const { playTap, playAdd, playRemove, playCheckout } = useSound();

  const handleProceed = () => {
    playCheckout();
    if (phoneNumber && phoneNumber.trim().length >= 7) {
      navigate('ORDER_CONFIRM');
    } else {
      navigate('PHONE_INPUT');
    }
  };

  const upsellItems = products
    .filter((p) => p.categoryId === 'sides' || p.categoryId === 'drinks' || p.categoryId === 'desserts')
    .slice(0, 3);

  if (cart.length === 0) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center select-none">
        <div className="w-24 h-24 rounded-3xl bg-slate-100 flex items-center justify-center text-slate-400 mb-6 shadow-inner">
          <ShoppingBag className="w-12 h-12" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-2">
          {t.cart.emptyCartTitle}
        </h2>
        <p className="text-slate-500 max-w-sm mb-8 text-sm sm:text-base">
          {t.cart.emptyCartDesc}
        </p>
        <button
          type="button"
          onClick={() => {
            playTap();
            navigate('PRODUCTS');
          }}
          className="kiosk-btn px-8 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-base shadow-lg shadow-emerald-600/30 flex items-center gap-2"
        >
          <Utensils className="w-5 h-5" />
          <span>{t.cart.startOrdering}</span>
        </button>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex-1 flex flex-col overflow-hidden bg-white select-none">
      <div className="flex-1 p-4 sm:p-8 overflow-y-auto pb-28">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          {/* Left Column: Itemized Cart List (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200">
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                <ShoppingBag className="w-6 h-6 text-emerald-600" />
                <span>{t.cart.yourOrder}</span>
              </h2>
              <span className="text-xs font-bold text-slate-500 bg-white px-3 py-1 rounded-full border border-slate-200">
                {cart.length} unique items
              </span>
            </div>

            {/* Cart Items List */}
            <AnimatePresence mode="popLayout">
              {cart.map((item, itemIdx) => {
                const itemId = item.cartItemId || item.id || `item_${itemIdx}`;
                const productImg = item.product?.image || item.product?.imageUrl || item.image || '';
                const productName = item.product?.name || item.name || 'Custom Item';
                const itemTotal = item.itemTotal ?? item.totalPrice ?? 0;

                return (
                  <motion.div
                    key={itemId}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs space-y-3"
                  >
                    <div className="flex gap-4">
                      <img
                        src={productImg}
                        alt={productName}
                        className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover bg-slate-100 shrink-0"
                      />

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-extrabold text-base sm:text-lg text-slate-900 truncate">
                            {productName}
                          </h3>
                          <span className="font-mono font-black text-base sm:text-lg text-slate-900 shrink-0">
                            {config.currencySymbol}{itemTotal.toFixed(2)}
                          </span>
                        </div>

                        {/* Selected Modifiers Summary */}
                        {item.selectedModifiers && item.selectedModifiers.length > 0 && (
                          <div className="mt-1 flex flex-wrap gap-1">
                            {item.selectedModifiers.map((mod, idx) => (
                              <span
                                key={idx}
                                className={`text-[11px] font-semibold px-2 py-0.5 rounded-md ${
                                  mod.isRemoval
                                    ? 'bg-rose-50 text-rose-700 border border-rose-100 line-through'
                                    : 'bg-slate-100 text-slate-700'
                                }`}
                              >
                                {mod.optionName}
                                {mod.price > 0 && (
                                  <span className="font-mono ml-1 text-slate-500">
                                    (+{config.currencySymbol}{mod.price.toFixed(2)})
                                  </span>
                                )}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* Special instructions */}
                        {item.specialInstructions && (
                          <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 border-2 border-amber-300 text-amber-950 rounded-xl text-xs font-black shadow-xs">
                            <span className="text-amber-700">📝 Chef Note:</span>
                            <span>"{item.specialInstructions}"</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Quantity & Edit/Delete Controls */}
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            playTap();
                            startEditingCartItem(item);
                          }}
                          className="kiosk-btn px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5"
                        >
                          <SlidersHorizontal className="w-3.5 h-3.5" />
                          <span>{t.common.edit}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            playRemove();
                            removeFromCart(itemId);
                          }}
                          className="kiosk-btn px-3 py-1.5 rounded-xl hover:bg-rose-50 text-slate-400 hover:text-rose-600 text-xs font-bold flex items-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>{t.common.remove}</span>
                        </button>
                      </div>

                      {/* Quantity Selector */}
                      <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl border border-slate-200">
                        <button
                          type="button"
                          onClick={() => {
                            playTap();
                            updateQuantity(itemId, -1);
                          }}
                          className="kiosk-btn w-9 h-9 rounded-lg bg-white hover:bg-slate-50 text-slate-800 flex items-center justify-center shadow-xs"
                        >
                          <Minus className="w-4 h-4" />
                        </button>

                        <span className="w-7 text-center font-bold text-sm text-slate-900">
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          onClick={() => {
                            playTap();
                            updateQuantity(itemId, 1);
                          }}
                          className="kiosk-btn w-9 h-9 rounded-lg bg-white hover:bg-slate-50 text-slate-800 flex items-center justify-center shadow-xs"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* Upsell Cross-Sells */}
            {upsellItems.length > 0 && (
              <div className="mt-6 pt-4 border-t border-slate-200/80">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>{t.cart.upsellTitle}</span>
                </h4>

                <div className="grid grid-cols-3 gap-3">
                  {upsellItems.map((u) => {
                    const uPrice = u.price ?? u.basePrice ?? 0;
                    return (
                      <div
                        key={u.id}
                        className="p-3 bg-white rounded-2xl border border-slate-200/80 hover:border-slate-300 shadow-2xs flex flex-col justify-between"
                      >
                        <img
                          src={u.image || u.imageUrl}
                          alt={u.name}
                          className="w-full h-16 rounded-xl object-cover mb-2"
                        />
                        <span className="font-bold text-xs text-slate-900 truncate block">
                          {u.name}
                        </span>
                        <div className="mt-2 flex items-center justify-between">
                          <span className="text-xs font-extrabold text-slate-700">
                            {config.currencySymbol}{uPrice.toFixed(2)}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              playAdd();
                              addToCart(u, [], 1);
                            }}
                            className="kiosk-btn p-1.5 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-800"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Order Pricing Summary & Big Checkout Button (5 cols) */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-md sticky top-4 space-y-6">
              <h3 className="font-extrabold text-lg sm:text-xl text-slate-900 pb-3 border-b border-slate-100">
                Payment Breakdown
              </h3>

              {/* VIP Member Badge if Logged In */}
              {activeMember && (
                <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Crown className="w-5 h-5 text-amber-600" />
                    <div>
                      <div className="text-xs font-black text-amber-900">
                        {activeMember.tier} VIP: {activeMember.name}
                      </div>
                      <div className="text-[11px] text-amber-700 font-medium">
                        {(memberDiscountRate * 100).toFixed(0)}% Discount Applied
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-bold text-amber-900">
                    {activeMember.rewardPoints} pts
                  </span>
                </div>
              )}

              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between text-slate-600">
                  <span>{t.common.subtotal}</span>
                  <span className="font-semibold text-slate-900 font-mono">
                    {config.currencySymbol}{subtotal.toFixed(2)}
                  </span>
                </div>

                {/* VIP Savings Line */}
                {activeMember && memberDiscountAmount > 0 && (
                  <div className="flex items-center justify-between text-emerald-600 font-bold bg-emerald-50 px-2.5 py-1.5 rounded-xl border border-emerald-200">
                    <span className="flex items-center gap-1">
                      <Tag className="w-3.5 h-3.5" />
                      <span>VIP Savings ({(memberDiscountRate * 100).toFixed(0)}% {activeMember.tier})</span>
                    </span>
                    <span className="font-mono">
                      -{config.currencySymbol}{memberDiscountAmount.toFixed(2)}
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between text-slate-600">
                  <span>
                    {t.common.tax} ({(config.taxRate * 100).toFixed(1)}%)
                  </span>
                  <span className="font-semibold text-slate-900 font-mono">
                    {config.currencySymbol}{tax.toFixed(2)}
                  </span>
                </div>

                <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-lg sm:text-xl font-black text-slate-900">
                  <span>{t.common.total}</span>
                  <span className="font-mono text-2xl text-emerald-700">
                    {config.currencySymbol}{total.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-2">
                <button
                  type="button"
                  onClick={handleProceed}
                  className="kiosk-btn w-full py-5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-lg shadow-xl shadow-emerald-600/30 flex items-center justify-center gap-3"
                >
                  <span>{t.common.checkout}</span>
                  <ArrowRight className="w-6 h-6" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playTap();
                    navigate('PRODUCTS');
                  }}
                  className="kiosk-btn w-full py-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>{t.common.addMore}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

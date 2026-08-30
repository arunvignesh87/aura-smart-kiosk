import React from 'react';
import {
  CheckCircle2,
  Utensils,
  ShoppingBag,
  Phone,
  ArrowRight,
  ShieldCheck,
  Crown,
  Tag,
  UserCheck,
  CreditCard,
  Receipt,
  Sparkles,
} from 'lucide-react';
import { useKiosk } from '../../context/KioskContext';
import { useSound } from '../../context/SoundContext';

export const OrderConfirmScreen: React.FC = () => {
  const {
    cart,
    subtotal,
    memberDiscountAmount,
    memberDiscountRate,
    activeMember,
    tax,
    total,
    orderType,
    tableNumber,
    phoneNumber,
    navigate,
    config,
    t,
  } = useKiosk();

  const { playCheckout } = useSound();

  const handleProceedToPayment = () => {
    playCheckout();
    navigate('PAYMENT');
  };

  return (
    <div className="w-full h-full flex-1 flex flex-col justify-between p-4 sm:p-8 bg-white select-none overflow-y-auto">
      <div className="max-w-4xl mx-auto w-full bg-white rounded-3xl sm:rounded-[36px] p-6 sm:p-10 border-2 border-slate-200 shadow-2xl space-y-6 my-auto">
        {/* Header Title with High-Contrast Typography */}
        <div className="text-center pb-5 border-b-2 border-slate-100 flex flex-col items-center">
          <div className="w-14 h-14 rounded-2xl bg-emerald-100 border-2 border-emerald-300 text-emerald-800 flex items-center justify-center mb-3 shadow-sm">
            <Receipt className="w-7 h-7 stroke-[2.5]" />
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight">
            {t.confirm.title}
          </h2>
          <p className="text-slate-700 text-xs sm:text-sm font-bold mt-1">
            {t.confirm.subtitle}
          </p>
        </div>

        {/* VIP Member Banner if Logged In */}
        {activeMember && (
          <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-50 via-amber-100/70 to-emerald-50 border-2 border-amber-300 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-black shrink-0 shadow-md">
                <Crown className="w-5 h-5" />
              </div>
              <div>
                <span className="text-sm font-black text-slate-950 block">
                  {activeMember.tier} VIP Member: <strong className="text-amber-950">{activeMember.name}</strong> (#{activeMember.membershipNumber})
                </span>
                <span className="text-xs text-amber-900 font-bold">
                  {(memberDiscountRate * 100).toFixed(0)}% VIP Discount Applied to your order
                </span>
              </div>
            </div>
            <span className="text-xs font-mono font-black text-amber-950 bg-amber-200 px-3 py-1 rounded-xl shadow-xs border border-amber-300">
              {activeMember.rewardPoints} pts
            </span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Left: Item Summary List (7 cols) */}
          <div className="md:col-span-7 space-y-3">
            <div className="flex items-center justify-between pb-1">
              <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                {t.confirm.reviewDetails} ({cart.length} items)
              </h3>
              <button
                type="button"
                onClick={() => navigate('PRODUCTS')}
                className="text-xs font-black text-emerald-700 hover:text-emerald-800 underline"
              >
                + Add more items
              </button>
            </div>

            <div className="max-h-72 overflow-y-auto space-y-2.5 pr-1.5 no-scrollbar">
              {cart.map((item, idx) => {
                const itemTotal = item.itemTotal ?? item.totalPrice ?? 0;
                return (
                  <div
                    key={item.cartItemId || idx}
                    className="p-3.5 bg-white hover:bg-slate-50 rounded-2xl border-2 border-slate-200 flex items-start justify-between text-xs sm:text-sm transition-colors shadow-xs"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <span className="w-6 h-6 rounded-lg bg-emerald-600 text-white font-black flex items-center justify-center text-xs shrink-0 shadow-xs mt-0.5">
                        {item.quantity}x
                      </span>
                      <div>
                        <span className="font-black text-slate-950 block text-sm">
                          {item.product?.name || item.name}
                        </span>

                        {/* Modifiers Pill */}
                        {item.selectedModifiers && item.selectedModifiers.length > 0 && (
                          <div className="mt-1 flex flex-wrap gap-1">
                            {item.selectedModifiers.map((mod, mIdx) => (
                              <span
                                key={mIdx}
                                className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${
                                  mod.isRemoval
                                    ? 'bg-rose-50 text-rose-700 border border-rose-300 line-through'
                                    : 'bg-slate-100 border border-slate-300 text-slate-900'
                                }`}
                              >
                                {mod.optionName}
                              </span>
                            ))}
                          </div>
                        )}

                        {item.specialInstructions && (
                          <div className="mt-1.5 inline-flex items-center gap-1 px-2.5 py-0.5 bg-amber-50 border border-amber-300 text-amber-950 rounded-lg text-[11px] font-bold">
                            <span className="text-amber-700">📝 Note:</span>
                            <span>"{item.specialInstructions}"</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <span className="font-mono font-black text-sm sm:text-base text-slate-950 shrink-0 ml-2">
                      {config.currencySymbol}{itemTotal.toFixed(2)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Order Metadata & Bill Breakdown (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">
              Order Details & Summary
            </h3>

            {/* Dining & SMS Tracking Box */}
            <div className="p-4 bg-white rounded-2xl border-2 border-slate-200 space-y-2.5 text-xs sm:text-sm shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-700 font-bold">Dining Option:</span>
                <span className="font-black text-slate-950 flex items-center gap-1.5">
                  {orderType === 'DINE_IN' ? (
                    <>
                      <Utensils className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Dine In (Table #{tableNumber || '14'})</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-3.5 h-3.5 text-amber-600" />
                      <span>Take Out (Pickup)</span>
                    </>
                  )}
                </span>
              </div>

              {phoneNumber && (
                <div className="flex items-center justify-between pt-2 border-t-2 border-slate-100">
                  <span className="text-slate-700 font-bold">SMS Alert Sent To:</span>
                  <span className="font-mono font-black text-slate-950 flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{phoneNumber}</span>
                  </span>
                </div>
              )}
            </div>

            {/* Price Calculations */}
            <div className="p-4 bg-white rounded-2xl border-2 border-slate-200 space-y-2.5 text-xs sm:text-sm shadow-xs">
              <div className="flex justify-between text-slate-700 font-bold">
                <span>{t.common.subtotal}</span>
                <span className="font-mono font-black text-slate-950">
                  {config.currencySymbol}{subtotal.toFixed(2)}
                </span>
              </div>

              {activeMember && memberDiscountAmount > 0 && (
                <div className="flex justify-between text-amber-900 font-black">
                  <span className="flex items-center gap-1">
                    <Crown className="w-3.5 h-3.5 text-amber-600" />
                    <span>VIP Member Savings ({(memberDiscountRate * 100).toFixed(0)}%)</span>
                  </span>
                  <span className="font-mono font-black">
                    -{config.currencySymbol}{memberDiscountAmount.toFixed(2)}
                  </span>
                </div>
              )}

              <div className="flex justify-between text-slate-700 font-bold">
                <span>{t.common.tax} ({(config.taxRate * 100).toFixed(1)}%)</span>
                <span className="font-mono font-black text-slate-950">
                  {config.currencySymbol}{tax.toFixed(2)}
                </span>
              </div>

              <div className="pt-3 border-t-2 border-slate-200 flex justify-between items-center">
                <span className="text-base font-black text-slate-950">{t.common.total}</span>
                <span className="text-2xl font-black text-emerald-700 font-mono">
                  {config.currencySymbol}{total.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Big Action CTA: Proceed to Payment */}
        <button
          type="button"
          onClick={handleProceedToPayment}
          className="kiosk-btn w-full py-5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-lg sm:text-xl shadow-xl shadow-emerald-600/30 flex items-center justify-center gap-3 transition-all"
        >
          <CreditCard className="w-6 h-6 stroke-[2.5]" />
          <span>Proceed to Payment — {config.currencySymbol}{total.toFixed(2)}</span>
          <ArrowRight className="w-6 h-6 stroke-[2.5]" />
        </button>
      </div>
    </div>
  );
};

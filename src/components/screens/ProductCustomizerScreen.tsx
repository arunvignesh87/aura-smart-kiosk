import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Plus,
  Minus,
  Check,
  Sparkles,
  ShoppingBag,
  Flame,
  AlertCircle,
  MessageSquare,
  UtensilsCrossed,
  Info,
} from 'lucide-react';
import { useKiosk } from '../../context/KioskContext';
import { useSound } from '../../context/SoundContext';
import { Product, ModifierGroup, ModifierOption, SelectedModifier } from '../../types/kiosk';

const QUICK_KITCHEN_CHIPS = [
  'Sauce on Side',
  'Extra Crispy',
  'Cut in Half',
  'No Salt / Low Sodium',
  'Extra Napkins',
  'Allergy: Nut-Free',
  'Allergy: Gluten-Free',
  'Well Done',
];

export const ProductCustomizerScreen: React.FC = () => {
  const {
    customizingProduct,
    editingCartItem,
    closeCustomizer,
    addToCart,
    updateCartItem,
    config,
    activeMember,
    memberDiscountRate,
    t,
  } = useKiosk();

  const { playTap, playAdd, playRemove } = useSound();

  const product = customizingProduct || editingCartItem?.product;

  const [selectedMods, setSelectedMods] = useState<SelectedModifier[]>(
    editingCartItem?.selectedModifiers || []
  );
  const [quantity, setQuantity] = useState<number>(editingCartItem?.quantity || 1);
  const [specialInstructions, setSpecialInstructions] = useState<string>(
    editingCartItem?.specialInstructions || ''
  );

  // Price calculations declared unconditionally at top
  const basePrice = product?.price ?? product?.basePrice ?? 0;
  const modifiersTotal = useMemo(() => {
    return selectedMods.reduce((sum, mod) => sum + (mod.price || 0), 0);
  }, [selectedMods]);

  const singleItemPrice = basePrice + modifiersTotal;
  const totalPrice = singleItemPrice * quantity;
  const memberPrice = activeMember ? Number((totalPrice * (1 - memberDiscountRate)).toFixed(2)) : null;

  // Handle single selection modifier groups (e.g. Choose Bun)
  const handleSelectSingle = (groupId: string, groupTitle: string, option: ModifierOption) => {
    playTap();
    setSelectedMods((prev) => {
      const filtered = prev.filter((m) => m.groupId !== groupId);
      return [
        ...filtered,
        {
          groupId,
          groupTitle,
          optionId: option.id,
          optionName: option.name,
          price: option.price,
        },
      ];
    });
  };

  // Handle multi selection modifier groups (e.g. Extras / Toppings)
  const handleToggleMultiple = (
    groupId: string,
    groupTitle: string,
    option: ModifierOption,
    maxSelections?: number
  ) => {
    playTap();
    setSelectedMods((prev) => {
      const currentGroupMods = prev.filter((m) => m.groupId === groupId);
      const isSelected = currentGroupMods.some((m) => m.optionId === option.id);

      if (isSelected) {
        return prev.filter((m) => !(m.groupId === groupId && m.optionId === option.id));
      } else {
        if (maxSelections && currentGroupMods.length >= maxSelections) {
          return prev;
        }

        const cleaned = prev.filter((m) => {
          if (option.conflictsWith && option.conflictsWith.includes(m.optionId)) return false;
          return true;
        });

        return [
          ...cleaned,
          {
            groupId,
            groupTitle,
            optionId: option.id,
            optionName: option.name,
            price: option.price,
          },
        ];
      }
    });
  };

  // Handle removal toggles (e.g. No Onion, No Tomato)
  const handleToggleRemoval = (groupId: string, groupTitle: string, option: ModifierOption) => {
    playTap();
    setSelectedMods((prev) => {
      const exists = prev.some((m) => m.groupId === groupId && m.optionId === option.id);
      if (exists) {
        return prev.filter((m) => !(m.groupId === groupId && m.optionId === option.id));
      } else {
        const cleaned = prev.filter((m) => {
          if (option.conflictsWith && option.conflictsWith.includes(m.optionId)) return false;
          return true;
        });

        return [
          ...cleaned,
          {
            groupId,
            groupTitle,
            optionId: option.id,
            optionName: option.name,
            price: 0,
            isRemoval: true,
          },
        ];
      }
    });
  };

  const isOptionSelected = (groupId: string, optionId: string) => {
    return selectedMods.some((m) => m.groupId === groupId && m.optionId === optionId);
  };

  const handleQuickChipToggle = (chipText: string) => {
    playTap();
    setSpecialInstructions((prev) => {
      const parts = prev ? prev.split(', ').filter(Boolean) : [];
      if (parts.includes(chipText)) {
        return parts.filter((p) => p !== chipText).join(', ');
      } else {
        return [...parts, chipText].join(', ');
      }
    });
  };

  const handleSaveToCart = () => {
    if (!product) return;
    playAdd();
    const targetCartId = editingCartItem?.cartItemId || editingCartItem?.id || '';
    if (editingCartItem && targetCartId) {
      updateCartItem(targetCartId, selectedMods, quantity, specialInstructions);
    } else {
      addToCart(product, selectedMods, quantity, specialInstructions);
    }
  };

  if (!product) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-white select-none">
        <h2 className="text-2xl font-black text-slate-900 mb-4">No product selected</h2>
        <button
          type="button"
          onClick={closeCustomizer}
          className="kiosk-btn px-6 py-3 rounded-2xl bg-slate-900 text-white font-black"
        >
          Return to Menu
        </button>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex-1 flex flex-col overflow-hidden bg-white select-none">
      {/* Scrollable Customization Content with Generous Bottom Clearance */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-8 pb-56">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Header Product Card */}
          <div className="p-6 rounded-3xl bg-slate-50 border-2 border-slate-200 flex flex-col sm:flex-row items-center gap-6 shadow-xs">
            <img
              src={product.image}
              alt={product.name}
              className="w-32 h-32 sm:w-40 sm:h-40 rounded-2xl object-cover border-2 border-slate-200 shrink-0"
            />
            <div className="flex-1 text-center sm:text-left">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-2">
                {product.popular && (
                  <span className="bg-amber-400 text-slate-950 text-xs font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    Popular
                  </span>
                )}
                {product.calories && (
                  <span className="bg-white border border-slate-200 text-slate-700 text-xs font-bold px-2.5 py-0.5 rounded-full">
                    {product.calories} cal
                  </span>
                )}
              </div>

              <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
                {product.name}
              </h2>
              <p className="text-xs sm:text-sm text-slate-700 font-medium mt-1 leading-relaxed">
                {product.description}
              </p>

              <div className="mt-3 flex items-center justify-center sm:justify-start gap-3">
                <span className="text-xl font-black text-emerald-700 font-mono">
                  {config.currencySymbol}{basePrice.toFixed(2)} Base
                </span>
                {activeMember && (
                  <span className="text-xs font-black text-amber-800 bg-amber-100 border border-amber-300 px-2.5 py-1 rounded-xl">
                    👑 VIP {(memberDiscountRate * 100).toFixed(0)}% OFF Applied
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Modifier Groups Section */}
          {product.modifierGroups && product.modifierGroups.length > 0 && (
            <div className="space-y-6">
              {product.modifierGroups.map((group: ModifierGroup) => {
                const isSingle = group.type === 'SINGLE';
                const isRemoval = group.type === 'REMOVAL';

                return (
                  <div
                    key={group.id}
                    className="p-6 rounded-3xl bg-slate-50 border-2 border-slate-200 shadow-xs space-y-4"
                  >
                    <div className="flex items-center justify-between pb-2 border-b-2 border-slate-200">
                      <div>
                        <h3 className="text-base sm:text-lg font-black text-slate-950">
                          {group.title}
                        </h3>
                        <p className="text-xs text-slate-600 font-semibold">
                          {isSingle
                            ? 'Choose exactly 1 option'
                            : isRemoval
                            ? 'Select ingredients to omit'
                            : `Select up to ${group.maxSelections || 'multiple'} extras`}
                        </p>
                      </div>

                      {group.required && (
                        <span className="bg-rose-100 text-rose-800 border border-rose-300 text-xs font-black px-2.5 py-1 rounded-xl">
                          Required
                        </span>
                      )}
                    </div>

                    {/* Options Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {group.options.map((opt: ModifierOption) => {
                        const selected = isOptionSelected(group.id, opt.id);

                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => {
                              if (isSingle) {
                                handleSelectSingle(group.id, group.title, opt);
                              } else if (isRemoval) {
                                handleToggleRemoval(group.id, group.title, opt);
                              } else {
                                handleToggleMultiple(group.id, group.title, opt, group.maxSelections);
                              }
                            }}
                            className={`kiosk-btn p-3.5 rounded-2xl border-2 text-left flex items-center justify-between transition-all ${
                              selected
                                ? 'bg-emerald-50 border-emerald-600 ring-2 ring-emerald-500/30'
                                : 'bg-white border-slate-200 hover:border-slate-400'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-6 h-6 rounded-lg flex items-center justify-center transition-all ${
                                  selected
                                    ? 'bg-emerald-600 text-white'
                                    : 'border-2 border-slate-300'
                                }`}
                              >
                                {selected && <Check className="w-4 h-4 stroke-[3]" />}
                              </div>
                              <div>
                                <span className={`text-sm font-black block ${selected ? 'text-emerald-950' : 'text-slate-900'}`}>
                                  {opt.name}
                                </span>
                                {opt.calories && (
                                  <span className="text-[11px] text-slate-500 font-semibold">
                                    +{opt.calories} cal
                                  </span>
                                )}
                              </div>
                            </div>

                            {opt.price > 0 && (
                              <span className="text-xs font-mono font-black text-slate-900 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-lg">
                                +{config.currencySymbol}{opt.price.toFixed(2)}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Kitchen Special Requests Note - Prominently Displayed with Quick Chips */}
          <div className="p-6 rounded-3xl bg-amber-50/60 border-2 border-amber-300/80 shadow-xs space-y-3">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-amber-700" />
              <div>
                <h3 className="text-base font-black text-slate-950">
                  Special Kitchen Instructions (Always Visible)
                </h3>
                <p className="text-xs text-slate-600 font-semibold">
                  Tap quick presets or type specific chef requests:
                </p>
              </div>
            </div>

            {/* Quick Tap Chips */}
            <div className="flex flex-wrap gap-2 pt-1">
              {QUICK_KITCHEN_CHIPS.map((chip) => {
                const isChipSelected = specialInstructions.includes(chip);
                return (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => handleQuickChipToggle(chip)}
                    className={`kiosk-btn px-3 py-1.5 rounded-xl text-xs font-black transition-all border ${
                      isChipSelected
                        ? 'bg-amber-500 text-slate-950 border-amber-600 shadow-xs'
                        : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    <span>{isChipSelected ? `✓ ${chip}` : `+ ${chip}`}</span>
                  </button>
                );
              })}
            </div>

            {/* Text Input */}
            <input
              type="text"
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              placeholder="e.g. Extra napkins, sauce on the side, cut in half..."
              className="w-full px-4 py-3 rounded-2xl bg-white border-2 border-slate-300 text-slate-950 font-medium text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all shadow-xs"
            />
          </div>
        </div>
      </div>

      {/* Sticky Bottom Action Bar (Fixed, Non-blocking, Fully Responsive) */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/98 backdrop-blur-xl border-t-2 border-slate-200 px-4 sm:px-12 py-3.5 shadow-2xl flex flex-wrap items-center justify-between gap-3 z-30">
        {/* Left: Back */}
        <button
          type="button"
          onClick={closeCustomizer}
          className="kiosk-btn h-12 px-5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-black text-sm flex items-center gap-2 border border-slate-300"
          aria-label="Back to menu"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="hidden sm:inline">{t.common.back}</span>
        </button>

        {/* Center: Quantity Adjuster */}
        <div className="flex items-center gap-3 bg-slate-100 p-1 rounded-2xl border-2 border-slate-300">
          <button
            type="button"
            onClick={() => {
              playTap();
              setQuantity((q) => Math.max(1, q - 1));
            }}
            disabled={quantity <= 1}
            className={`kiosk-btn w-10 h-10 rounded-xl flex items-center justify-center font-black text-slate-900 bg-white shadow-xs ${
              quantity <= 1 ? 'opacity-30 cursor-not-allowed' : 'hover:bg-slate-50'
            }`}
            aria-label="Decrease quantity"
          >
            <Minus className="w-4 h-4 stroke-[3]" />
          </button>

          <span className="w-8 text-center font-black text-lg text-slate-950">
            {quantity}
          </span>

          <button
            type="button"
            onClick={() => {
              playTap();
              setQuantity((q) => q + 1);
            }}
            className="kiosk-btn w-10 h-10 rounded-xl flex items-center justify-center font-black text-slate-900 bg-white hover:bg-slate-50 shadow-xs"
            aria-label="Increase quantity"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
          </button>
        </div>

        {/* Right: Add to Order CTA */}
        <button
          type="button"
          onClick={handleSaveToCart}
          className="kiosk-btn h-12 px-6 sm:px-10 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm sm:text-base shadow-xl shadow-emerald-600/30 flex items-center gap-2.5 transition-all"
        >
          <ShoppingBag className="w-5 h-5" />
          <span>
            {editingCartItem ? 'Update Item' : t.common.addToCart} — {config.currencySymbol}{totalPrice.toFixed(2)}
          </span>
        </button>
      </div>
    </div>
  );
};

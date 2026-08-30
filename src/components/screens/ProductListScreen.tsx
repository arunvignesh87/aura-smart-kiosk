import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Flame,
  Leaf,
  Sparkles,
  Clock,
  Plus,
  Sliders,
  Check,
  Crown,
  Tag,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  ShieldAlert,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useKiosk } from '../../context/KioskContext';
import { useSound } from '../../context/SoundContext';
import { Product } from '../../types/kiosk';
import { AllergenFilterModal } from '../common/AllergenFilterModal';

type QuickPillFilter = 'ALL' | 'POPULAR' | 'CHEF' | 'VEG' | 'VEGAN' | 'GLUTEN_FREE' | 'DAIRY_FREE' | 'NUT_FREE';

export const ProductListScreen: React.FC = () => {
  const {
    products,
    categories,
    selectedCategoryId,
    setSelectedCategoryId,
    startCustomizing,
    addToCart,
    cart,
    itemCount,
    total,
    navigate,
    config,
    activeMember,
    memberDiscountRate,
    t,
  } = useKiosk();

  const { playTap, playAdd } = useSound();
  const [quickPill, setQuickPill] = useState<QuickPillFilter>('ALL');
  const [excludedAllergens, setExcludedAllergens] = useState<string[]>([]);
  const [dietaryPreferences, setDietaryPreferences] = useState<string[]>([]);
  const [isAllergenModalOpen, setIsAllergenModalOpen] = useState<boolean>(false);
  const [justAddedToast, setJustAddedToast] = useState<string | null>(null);

  // Filter products by Category, Quick Pill, Excluded Allergens, and Dietary Preferences
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => p.categoryId === selectedCategoryId)
      .filter((p) => {
        // Quick Pill Filter
        if (quickPill === 'POPULAR' && !(p.popular || p.isPopular)) return false;
        if (quickPill === 'CHEF' && !(p.chefSpecial || p.isChefSpecial)) return false;
        if (quickPill === 'VEG' && !(p.vegetarian || p.isVegetarian)) return false;
        if (quickPill === 'VEGAN') {
          const isVeg = p.vegetarian || p.isVegetarian;
          const hasDairy = p.allergens?.includes('Dairy');
          const hasEggs = p.allergens?.includes('Eggs');
          if (!isVeg || hasDairy || hasEggs) return false;
        }
        if (quickPill === 'GLUTEN_FREE' && p.allergens?.includes('Gluten')) return false;
        if (quickPill === 'DAIRY_FREE' && p.allergens?.includes('Dairy')) return false;
        if (quickPill === 'NUT_FREE' && p.allergens?.includes('Nuts')) return false;

        // Excluded Allergens check
        if (excludedAllergens.length > 0 && p.allergens) {
          const hasExcluded = excludedAllergens.some((alg) => p.allergens?.includes(alg));
          if (hasExcluded) return false;
        }

        // Dietary preferences check
        if (dietaryPreferences.includes('VEGETARIAN') && !(p.vegetarian || p.isVegetarian)) return false;
        if (dietaryPreferences.includes('VEGAN')) {
          const isVeg = p.vegetarian || p.isVegetarian;
          const hasDairy = p.allergens?.includes('Dairy');
          const hasEggs = p.allergens?.includes('Eggs');
          if (!isVeg || hasDairy || hasEggs) return false;
        }
        if (dietaryPreferences.includes('GLUTEN_FREE') && p.allergens?.includes('Gluten')) return false;
        if (dietaryPreferences.includes('DAIRY_FREE') && p.allergens?.includes('Dairy')) return false;

        return true;
      });
  }, [products, selectedCategoryId, quickPill, excludedAllergens, dietaryPreferences]);

  const handleToggleAllergen = (allergenId: string) => {
    setExcludedAllergens((prev) =>
      prev.includes(allergenId) ? prev.filter((a) => a !== allergenId) : [...prev, allergenId]
    );
  };

  const handleToggleDietary = (dietaryId: string) => {
    setDietaryPreferences((prev) =>
      prev.includes(dietaryId) ? prev.filter((d) => d !== dietaryId) : [...prev, dietaryId]
    );
  };

  const handleResetFilters = () => {
    setExcludedAllergens([]);
    setDietaryPreferences([]);
    setQuickPill('ALL');
  };

  const handleProductAction = (product: Product) => {
    const hasModifiers = product.modifierGroups && product.modifierGroups.length > 0;
    if (hasModifiers) {
      playTap();
      startCustomizing(product);
    } else {
      playAdd();
      addToCart(product, [], 1);
      setJustAddedToast(`Added ${product.name} to tray!`);
      setTimeout(() => setJustAddedToast(null), 2500);
    }
  };

  const handleDirectAdd = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    playAdd();
    addToCart(product, [], 1);
    setJustAddedToast(`Added ${product.name} to tray!`);
    setTimeout(() => setJustAddedToast(null), 2500);
  };

  const getItemCartCount = (productId: string) => {
    return cart
      .filter((item) => item.product?.id === productId || item.productId === productId)
      .reduce((sum, item) => sum + item.quantity, 0);
  };

  const activeAllergenCount = excludedAllergens.length + dietaryPreferences.length;

  return (
    <div className="w-full h-full flex-1 flex flex-col bg-white overflow-hidden relative select-none">
      {/* Allergen & Dietary Filter Modal */}
      <AllergenFilterModal
        isOpen={isAllergenModalOpen}
        onClose={() => setIsAllergenModalOpen(false)}
        excludedAllergens={excludedAllergens}
        onToggleAllergen={handleToggleAllergen}
        dietaryPreferences={dietaryPreferences}
        onToggleDietary={handleToggleDietary}
        onResetFilters={handleResetFilters}
        matchingCount={filteredProducts.length}
      />

      {/* Visual Toast Notification on Add */}
      <AnimatePresence>
        {justAddedToast && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="absolute top-16 left-1/2 -translate-x-1/2 z-50 bg-slate-950 text-white px-5 py-2.5 rounded-full shadow-2xl border-2 border-emerald-400 flex items-center gap-2 text-xs sm:text-sm font-black"
          >
            <div className="w-5 h-5 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center">
              <Check className="w-3.5 h-3.5 stroke-[3]" />
            </div>
            <span>{justAddedToast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* VIP Member Top Strip */}
      {activeMember && (
        <div className="bg-gradient-to-r from-amber-100 via-amber-50 to-emerald-100 border-b-2 border-amber-300 px-4 sm:px-8 py-2.5 flex items-center justify-between text-xs sm:text-sm font-bold text-amber-950 shrink-0 shadow-xs">
          <div className="flex items-center gap-2">
            <Crown className="w-4 h-4 text-amber-700 animate-bounce" />
            <span>
              VIP Member: <strong className="text-slate-950 font-black">{activeMember.name}</strong> ({activeMember.tier} Tier — {(memberDiscountRate * 100).toFixed(0)}% OFF Applied)
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-amber-900 font-mono text-xs">
            <span>Points:</span>
            <span className="font-black text-slate-950 bg-amber-200/80 px-2 py-0.5 rounded-md">{activeMember.rewardPoints} pts</span>
          </div>
        </div>
      )}

      {/* High-Contrast Category Navigation Bar */}
      <div className="bg-white border-b-2 border-slate-200 px-4 sm:px-8 py-3 shrink-0 shadow-xs z-20">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar flex-1 py-1">
            {categories.map((cat) => {
              const isSelected = cat.id === selectedCategoryId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    playTap();
                    setSelectedCategoryId(cat.id);
                  }}
                  className={`kiosk-btn px-4 sm:px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-black whitespace-nowrap shrink-0 flex items-center gap-2 transition-all shadow-xs ${
                    isSelected
                      ? 'bg-slate-950 text-white shadow-md ring-2 ring-emerald-400'
                      : 'bg-white border-2 border-slate-300 text-slate-900 hover:bg-slate-100 hover:border-slate-400'
                  }`}
                >
                  <span>{cat.name}</span>
                  {isSelected && (
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Quick Cart Shortcut */}
          {itemCount > 0 && (
            <button
              type="button"
              onClick={() => {
                playTap();
                navigate('CART');
              }}
              className="kiosk-btn h-11 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs sm:text-sm flex items-center gap-2 shrink-0 shadow-lg shadow-emerald-600/30"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Tray ({itemCount}) — {config.currencySymbol}{total.toFixed(2)}</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Product Grid & Allergen Filter Toolbar */}
      <div className="flex-1 bg-slate-50/50 p-4 sm:p-8 overflow-y-auto pb-28">
        <div className="max-w-6xl mx-auto">
          {/* Dietary & Allergen Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 flex-1">
              {/* Allergen Shield Modal Button */}
              <button
                type="button"
                onClick={() => {
                  playTap();
                  setIsAllergenModalOpen(true);
                }}
                className={`kiosk-btn px-4 py-2 rounded-xl text-xs font-black shrink-0 flex items-center gap-2 transition-all shadow-sm ${
                  activeAllergenCount > 0
                    ? 'bg-rose-600 text-white shadow-rose-600/20 ring-2 ring-rose-400'
                    : 'bg-white border-2 border-slate-300 text-slate-900 hover:bg-slate-100 hover:border-slate-400'
                }`}
              >
                <ShieldAlert className={`w-4 h-4 ${activeAllergenCount > 0 ? 'text-white animate-pulse' : 'text-rose-600'}`} />
                <span>Allergen Filter</span>
                {activeAllergenCount > 0 && (
                  <span className="bg-white text-rose-700 px-2 py-0.5 rounded-full text-[10px] font-black">
                    {activeAllergenCount} Active
                  </span>
                )}
              </button>

              <div className="h-6 w-px bg-slate-300 mx-1 shrink-0" />

              {/* Quick Pills */}
              {[
                { id: 'ALL', label: 'All Items' },
                { id: 'POPULAR', label: 'Popular', icon: Flame },
                { id: 'CHEF', label: "Chef's Choice", icon: Sparkles },
                { id: 'VEG', label: 'Vegetarian', icon: Leaf },
                { id: 'VEGAN', label: 'Vegan', icon: Leaf },
                { id: 'GLUTEN_FREE', label: 'Gluten-Free', icon: Check },
                { id: 'DAIRY_FREE', label: 'Dairy-Free', icon: Check },
                { id: 'NUT_FREE', label: 'Nut-Free', icon: Check },
              ].map((pill) => {
                const isSelected = quickPill === pill.id;
                const Icon = pill.icon;
                return (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => {
                      playTap();
                      setQuickPill(pill.id as any);
                    }}
                    className={`kiosk-btn px-3.5 py-2 rounded-xl text-xs font-black shrink-0 flex items-center gap-1.5 transition-all shadow-xs ${
                      isSelected
                        ? 'bg-emerald-700 text-white shadow-md'
                        : 'bg-white border-2 border-slate-300 text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    {Icon && <Icon className="w-3.5 h-3.5" />}
                    <span>{pill.label}</span>
                  </button>
                );
              })}
            </div>

            <span className="text-xs font-black text-slate-700 shrink-0">
              {filteredProducts.length} dishes available
            </span>
          </div>

          {/* Active Allergen Tag Warning Bar if Filters are active */}
          {activeAllergenCount > 0 && (
            <div className="mb-6 p-3 bg-rose-50 border-2 border-rose-200 rounded-2xl flex items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-rose-600 shrink-0" />
                <span className="text-rose-950 font-bold">
                  Active Exclusions: <strong className="text-rose-700">{[...excludedAllergens, ...dietaryPreferences].join(', ')}</strong>
                </span>
              </div>
              <button
                type="button"
                onClick={handleResetFilters}
                className="font-black text-rose-700 hover:underline flex items-center gap-1 shrink-0"
              >
                <X className="w-3.5 h-3.5" />
                <span>Clear Exclusions</span>
              </button>
            </div>
          )}

          {/* Product Cards Grid */}
          {filteredProducts.length === 0 ? (
            <div className="p-12 text-center bg-white rounded-3xl border-2 border-slate-200 shadow-sm max-w-lg mx-auto">
              <ShieldAlert className="w-12 h-12 text-rose-500 mx-auto mb-3" />
              <h3 className="text-lg font-black text-slate-950">No dishes match active allergen filter</h3>
              <p className="text-xs text-slate-600 mt-1 font-medium">
                Try clearing some allergen exclusions to see more menu options.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="kiosk-btn mt-4 px-6 py-2.5 rounded-xl bg-slate-900 text-white font-black text-xs shadow-md"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {filteredProducts.map((prod, idx) => {
                const inCartQty = getItemCartCount(prod.id);
                const hasModifiers = prod.modifierGroups && prod.modifierGroups.length > 0;
                const basePrice = prod.price ?? prod.basePrice ?? 0;
                const memberPrice = activeMember ? Number((basePrice * (1 - memberDiscountRate)).toFixed(2)) : null;

                const isGlutenFree = !prod.allergens?.includes('Gluten');
                const isDairyFree = !prod.allergens?.includes('Dairy');
                const isNutFree = !prod.allergens?.includes('Nuts');

                return (
                  <motion.div
                    key={prod.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.2 }}
                    onClick={() => handleProductAction(prod)}
                    className="bg-white rounded-3xl overflow-hidden flex flex-col justify-between hover:shadow-2xl border-2 border-slate-200 hover:border-emerald-500 transition-all duration-300 shadow-md cursor-pointer group"
                  >
                    {/* Photo Container */}
                    <div className="relative w-full h-44 sm:h-48 bg-slate-100 overflow-hidden">
                      <img
                        src={prod.image}
                        alt={prod.name}
                        className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                        loading="lazy"
                      />

                      {/* Top Badges */}
                      <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
                        {prod.popular && (
                          <span className="bg-amber-400 text-slate-950 text-[11px] font-black px-2.5 py-0.5 rounded-full shadow-md uppercase tracking-wider flex items-center gap-1">
                            <Flame className="w-3 h-3 fill-slate-950" />
                            <span>Popular</span>
                          </span>
                        )}
                        {prod.chefSpecial && (
                          <span className="bg-rose-500 text-white text-[11px] font-black px-2.5 py-0.5 rounded-full shadow-md uppercase tracking-wider flex items-center gap-1">
                            <Sparkles className="w-3 h-3" />
                            <span>Chef's Choice</span>
                          </span>
                        )}
                        {prod.vegetarian && (
                          <span className="bg-emerald-600 text-white text-[11px] font-black px-2.5 py-0.5 rounded-full shadow-md uppercase tracking-wider flex items-center gap-1">
                            <Leaf className="w-3 h-3" />
                            <span>Veg</span>
                          </span>
                        )}
                      </div>

                      {/* Allergen Free Micro Tags on Photo */}
                      <div className="absolute bottom-2.5 left-2.5 flex gap-1">
                        {isGlutenFree && (
                          <span className="bg-black/70 backdrop-blur-md text-emerald-300 text-[10px] font-black px-2 py-0.5 rounded-lg border border-emerald-400/30">
                            🌾 GF
                          </span>
                        )}
                        {isDairyFree && (
                          <span className="bg-black/70 backdrop-blur-md text-cyan-300 text-[10px] font-black px-2 py-0.5 rounded-lg border border-cyan-400/30">
                            🥛 DF
                          </span>
                        )}
                      </div>

                      {/* Calories Tag */}
                      <div className="absolute bottom-2.5 right-2.5 bg-black/70 backdrop-blur-md text-white text-xs font-black px-2.5 py-1 rounded-xl border border-white/20">
                        {prod.calories ? `${prod.calories} cal` : '5-8 mins'}
                      </div>

                      {/* Cart In-tray Quantity Badge */}
                      {inCartQty > 0 && (
                        <div className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-emerald-600 text-white font-black text-xs flex items-center justify-center shadow-lg border-2 border-white">
                          {inCartQty}
                        </div>
                      )}
                    </div>

                    {/* Card Body */}
                    <div className="p-5 flex-1 flex flex-col justify-between bg-white">
                      <div>
                        <h3 className="text-lg sm:text-xl font-black text-slate-950 group-hover:text-emerald-700 transition-colors">
                          {prod.name}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-700 font-medium mt-1 line-clamp-2 leading-relaxed">
                          {prod.description}
                        </p>

                        {/* Allergen warning if any */}
                        {prod.allergens && prod.allergens.length > 0 && (
                          <div className="mt-2 text-[11px] text-slate-500 font-semibold">
                            Contains: <span className="text-slate-800 font-bold">{prod.allergens.join(', ')}</span>
                          </div>
                        )}
                      </div>

                      <div className="mt-4 pt-3.5 border-t-2 border-slate-100 flex items-center justify-between">
                        {/* Price Section */}
                        <div>
                          {memberPrice ? (
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span className="text-xl font-black text-emerald-700 font-mono">
                                  {config.currencySymbol}{memberPrice.toFixed(2)}
                                </span>
                                <span className="text-xs text-slate-400 line-through font-mono">
                                  {config.currencySymbol}{basePrice.toFixed(2)}
                                </span>
                              </div>
                              <span className="text-[10px] font-black text-amber-700 uppercase tracking-wider block">
                                👑 VIP Member Price
                              </span>
                            </div>
                          ) : (
                            <span className="text-xl font-black text-slate-950 font-mono">
                              {config.currencySymbol}{basePrice.toFixed(2)}
                            </span>
                          )}
                        </div>

                        {/* Action Button */}
                        {hasModifiers ? (
                          <div className="px-3.5 py-2 rounded-xl bg-slate-950 text-white text-xs font-black flex items-center gap-1.5 shadow-md group-hover:bg-emerald-600 transition-colors">
                            <Sliders className="w-3.5 h-3.5" />
                            <span>Customize</span>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={(e) => handleDirectAdd(e, prod)}
                            className="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center hover:bg-emerald-500 transition-colors shadow-md"
                            aria-label={`Add ${prod.name} to tray`}
                          >
                            <Plus className="w-5 h-5 stroke-[2.5]" />
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

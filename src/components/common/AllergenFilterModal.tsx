import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldAlert,
  ShieldCheck,
  X,
  Check,
  RotateCcw,
  Sparkles,
  AlertTriangle,
  Leaf,
  Flame,
  Info,
} from 'lucide-react';
import { useSound } from '../../context/SoundContext';

export interface AllergenFilterOptions {
  excludedAllergens: string[];
  dietaryPreferences: string[];
}

export const COMMON_ALLERGENS = [
  { id: 'Gluten', label: 'Gluten / Wheat', icon: '🌾', description: 'Breads, buns, battered coatings' },
  { id: 'Dairy', label: 'Dairy / Milk / Lactose', icon: '🥛', description: 'Cheese, butter, creamy sauces' },
  { id: 'Nuts', label: 'Peanuts & Tree Nuts', icon: '🥜', description: 'Pecan toppings, nut oils' },
  { id: 'Eggs', label: 'Eggs', icon: '🥚', description: 'Mayo, brioche buns, aioli' },
  { id: 'Shellfish', label: 'Shellfish / Seafood', icon: '🦐', description: 'Shrimp, crab, lobster' },
  { id: 'Soy', label: 'Soy', icon: '🫘', description: 'Soy sauces, plant proteins' },
  { id: 'Fish', label: 'Fish', icon: '🐟', description: 'Anchovy dressings, fillets' },
];

export const DIETARY_PREFS = [
  { id: 'VEGETARIAN', label: 'Vegetarian', icon: '🌱' },
  { id: 'VEGAN', label: '100% Plant Vegan', icon: '🌿' },
  { id: 'GLUTEN_FREE', label: 'Gluten-Free Only', icon: '🌾' },
  { id: 'DAIRY_FREE', label: 'Dairy-Free Only', icon: '🥛' },
];

interface AllergenFilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  excludedAllergens: string[];
  onToggleAllergen: (allergenId: string) => void;
  dietaryPreferences: string[];
  onToggleDietary: (dietaryId: string) => void;
  onResetFilters: () => void;
  matchingCount: number;
}

export const AllergenFilterModal: React.FC<AllergenFilterModalProps> = ({
  isOpen,
  onClose,
  excludedAllergens,
  onToggleAllergen,
  dietaryPreferences,
  onToggleDietary,
  onResetFilters,
  matchingCount,
}) => {
  const { playTap, playSuccessChime } = useSound();

  if (!isOpen) return null;

  const totalActiveFilters = excludedAllergens.length + dietaryPreferences.length;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md select-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          className="w-full max-w-2xl bg-white rounded-3xl sm:rounded-[36px] shadow-2xl border-2 border-slate-200 overflow-hidden flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="p-5 sm:p-6 bg-gradient-to-r from-emerald-50 via-slate-50 to-amber-50 border-b-2 border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-md">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-950">
                  Allergen & Dietary Safety Filter
                </h2>
                <p className="text-xs text-slate-600 font-semibold mt-0.5">
                  Select ingredients to safely exclude from the menu
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                playTap();
                onClose();
              }}
              className="w-10 h-10 rounded-2xl bg-white hover:bg-slate-100 text-slate-700 flex items-center justify-center border border-slate-300 shadow-xs"
              aria-label="Close modal"
            >
              <X className="w-5 h-5 stroke-[2.5]" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-6 overflow-y-auto space-y-6 flex-1">
            {/* Allergen Exclusion Section */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-rose-600" />
                  <h3 className="text-sm font-black text-slate-950 uppercase tracking-wider">
                    Exclude Allergens (Hide Dishes Containing):
                  </h3>
                </div>
                {excludedAllergens.length > 0 && (
                  <span className="text-xs font-black text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
                    {excludedAllergens.length} Excluded
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {COMMON_ALLERGENS.map((alg) => {
                  const isExcluded = excludedAllergens.includes(alg.id);
                  return (
                    <button
                      key={alg.id}
                      type="button"
                      onClick={() => {
                        playTap();
                        onToggleAllergen(alg.id);
                      }}
                      className={`kiosk-btn p-3.5 rounded-2xl border-2 text-left flex items-start gap-3 transition-all ${
                        isExcluded
                          ? 'bg-rose-50 border-rose-500 ring-2 ring-rose-400/30'
                          : 'bg-white border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      <span className="text-2xl shrink-0 mt-0.5">{alg.icon}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className={`text-sm font-black ${isExcluded ? 'text-rose-950' : 'text-slate-950'}`}>
                            {alg.label}
                          </span>
                          <div
                            className={`w-5 h-5 rounded-lg flex items-center justify-center text-xs font-bold ${
                              isExcluded
                                ? 'bg-rose-600 text-white'
                                : 'border-2 border-slate-300'
                            }`}
                          >
                            {isExcluded && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                        </div>
                        <span className="text-[11px] text-slate-500 font-medium block mt-0.5">
                          {alg.description}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dietary Preferences */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Leaf className="w-4 h-4 text-emerald-600" />
                <h3 className="text-sm font-black text-slate-950 uppercase tracking-wider">
                  Dietary Preferences:
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {DIETARY_PREFS.map((diet) => {
                  const isSelected = dietaryPreferences.includes(diet.id);
                  return (
                    <button
                      key={diet.id}
                      type="button"
                      onClick={() => {
                        playTap();
                        onToggleDietary(diet.id);
                      }}
                      className={`kiosk-btn p-3 rounded-2xl border-2 text-left flex items-center justify-between gap-2 transition-all ${
                        isSelected
                          ? 'bg-emerald-50 border-emerald-600 ring-2 ring-emerald-500/30 text-emerald-950 font-black'
                          : 'bg-white border-slate-200 hover:border-slate-400 text-slate-900 font-bold'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-xl">{diet.icon}</span>
                        <span className="text-xs sm:text-sm">{diet.label}</span>
                      </div>
                      <div
                        className={`w-5 h-5 rounded-lg flex items-center justify-center text-xs ${
                          isSelected
                            ? 'bg-emerald-600 text-white'
                            : 'border-2 border-slate-300'
                        }`}
                      >
                        {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Footer Status & Apply Actions */}
          <div className="p-5 bg-slate-50 border-t-2 border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {totalActiveFilters > 0 ? (
                <button
                  type="button"
                  onClick={() => {
                    playTap();
                    onResetFilters();
                  }}
                  className="kiosk-btn px-3 py-2 rounded-xl bg-white hover:bg-slate-200 text-rose-700 font-bold text-xs flex items-center gap-1.5 border border-slate-300 shadow-xs"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset All ({totalActiveFilters})</span>
                </button>
              ) : (
                <span className="text-xs text-slate-500 font-semibold">
                  No allergen exclusions active
                </span>
              )}
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs sm:text-sm font-black text-slate-900">
                {matchingCount} safe dishes available
              </span>

              <button
                type="button"
                onClick={() => {
                  playSuccessChime();
                  onClose();
                }}
                className="kiosk-btn px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm shadow-lg shadow-emerald-600/30 flex items-center gap-2"
              >
                <span>Apply Safe Filter</span>
                <Check className="w-4 h-4 stroke-[3]" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

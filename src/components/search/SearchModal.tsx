import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  X,
  Plus,
  Sliders,
  Sparkles,
  Flame,
  ArrowRight,
} from 'lucide-react';
import { useKiosk } from '../../context/KioskContext';
import { useSound } from '../../context/SoundContext';
import { Product } from '../../types/kiosk';

export const SearchModal: React.FC = () => {
  const {
    searchOpen,
    setSearchOpen,
    products,
    startCustomizing,
    addToCart,
    config,
    t,
  } = useKiosk();

  const { playTap, playAdd } = useSound();
  const [searchQuery, setSearchQuery] = useState<string>('');

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase().trim();
    return products.filter((p) => {
      return (
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.categoryId.toLowerCase().includes(q) ||
        (p.allergens && p.allergens.some((a) => a.toLowerCase().includes(q)))
      );
    });
  }, [searchQuery, products]);

  if (!searchOpen) return null;

  const handleClose = () => {
    playTap();
    setSearchOpen(false);
    setSearchQuery('');
  };

  const handleSelectProduct = (product: Product) => {
    playTap();
    startCustomizing(product);
    setSearchOpen(false);
  };

  const popularKeywords = ['Burger', 'Truffle', 'Chicken', 'Fries', 'Pizza', 'Shake', 'Salad', 'Coffee'];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-8 bg-slate-950/80 backdrop-blur-md select-none">
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.96 }}
          className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[85vh] mt-6"
        >
          {/* Search Header */}
          <div className="p-4 sm:p-6 border-b border-slate-100 flex items-center gap-3">
            <Search className="w-6 h-6 text-slate-400 shrink-0" />
            <input
              type="text"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for burgers, sides, drinks, or ingredients..."
              className="flex-1 text-base sm:text-lg font-bold text-slate-900 placeholder:text-slate-400 focus:outline-none bg-transparent"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="p-1 rounded-full text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={handleClose}
              className="kiosk-btn px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold shrink-0"
            >
              Close
            </button>
          </div>

          {/* Quick Keywords Strip */}
          <div className="px-6 py-3 bg-slate-50 border-b border-slate-100 flex items-center gap-2 overflow-x-auto no-scrollbar">
            <span className="text-xs font-bold text-slate-400 shrink-0">Popular:</span>
            {popularKeywords.map((kw) => (
              <button
                key={kw}
                type="button"
                onClick={() => setSearchQuery(kw)}
                className="kiosk-btn px-3 py-1 rounded-lg bg-white border border-slate-200 hover:border-slate-300 text-xs font-semibold text-slate-700 shrink-0"
              >
                {kw}
              </button>
            ))}
          </div>

          {/* Results List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3">
            {searchQuery.trim() === '' ? (
              <div className="text-center py-12 text-slate-400">
                <Sparkles className="w-10 h-10 mx-auto text-slate-300 mb-2" />
                <p className="text-sm font-medium">Type any food, burger, or beverage name to search.</p>
              </div>
            ) : searchResults.length === 0 ? (
              <div className="text-center py-12 text-slate-400">
                <p className="text-sm font-bold text-slate-700 mb-1">No matches found for "{searchQuery}"</p>
                <p className="text-xs text-slate-400">Try searching for generic terms like "Burger", "Chicken", or "Fries".</p>
              </div>
            ) : (
              searchResults.map((prod) => {
                const basePrice = prod.price ?? prod.basePrice ?? 0;
                return (
                  <div
                    key={prod.id}
                    className="p-3.5 rounded-2xl border border-slate-200/80 hover:border-slate-300 bg-white flex gap-3.5 items-center group transition-all"
                  >
                    <img
                      src={prod.image || prod.imageUrl}
                      alt={prod.name}
                      className="w-20 h-20 rounded-xl object-cover shrink-0 shadow-sm"
                    />

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h4 className="font-bold text-slate-900 text-sm truncate">{prod.name}</h4>
                        {(prod.popular || prod.isPopular) && (
                          <span className="p-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-extrabold uppercase">
                            HOT
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">{prod.description}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-sm font-extrabold text-slate-900">
                          {config.currencySymbol}{basePrice.toFixed(2)}
                        </span>
                        <span className="text-[11px] text-slate-400 font-medium">
                          {prod.calories} {t.common.cal}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleSelectProduct(prod)}
                        className="kiosk-btn px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-1"
                      >
                        <Sliders className="w-3.5 h-3.5" />
                        <span>Order</span>
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

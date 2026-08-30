import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Flame, Award, Utensils } from 'lucide-react';
import { useKiosk } from '../../context/KioskContext';
import { useSound } from '../../context/SoundContext';

export const CategoryScreen: React.FC = () => {
  const { categories, setSelectedCategoryId, navigate, t } = useKiosk();
  const { playTap } = useSound();

  const handleCategorySelect = (categoryId: string) => {
    playTap();
    setSelectedCategoryId(categoryId);
    navigate('PRODUCTS');
  };

  return (
    <div className="w-full h-full flex-1 bg-white p-4 sm:p-8 overflow-y-auto pb-28 select-none">
      {/* Category Grid */}
      <div className="max-w-6xl mx-auto">
        {/* Screen Header with High-Contrast Typography */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b-2 border-slate-100">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-black mb-1.5">
              <Utensils className="w-3.5 h-3.5 text-emerald-700" />
              <span>Full Restaurant Menu</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight">
              Select a Category
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 font-semibold mt-1">
              Explore gourmet meals, flame-grilled burgers, wood-fired pizzas, and artisan drinks
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.04, duration: 0.25 }}
              onClick={() => handleCategorySelect(cat.id)}
              className="kiosk-btn group bg-white rounded-3xl overflow-hidden cursor-pointer flex flex-col justify-between hover:shadow-2xl border-2 border-slate-200 hover:border-emerald-500 transition-all duration-300 shadow-md"
            >
              {/* Image Container */}
              <div className="relative w-full h-44 sm:h-48 overflow-hidden bg-slate-100">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                {cat.highlight && (
                  <div className="absolute top-3 left-3 bg-amber-400 text-slate-950 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider flex items-center gap-1.5 shadow-lg">
                    <Flame className="w-4 h-4 fill-slate-950" />
                    <span>Popular</span>
                  </div>
                )}

                <div className="absolute bottom-3 right-3 text-white text-xs font-black px-2.5 py-1 rounded-xl bg-black/60 backdrop-blur-md border border-white/20">
                  {cat.itemCount} items
                </div>
              </div>

              {/* Text info with High-Contrast Dark Text */}
              <div className="p-5 flex-1 flex flex-col justify-between bg-white">
                <div>
                  <h3 className="text-xl font-black text-slate-950 group-hover:text-emerald-700 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 font-medium mt-1 line-clamp-2 leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t-2 border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-extrabold text-emerald-800 uppercase tracking-wider">
                    Browse Category
                  </span>
                  <div className="w-9 h-9 rounded-2xl bg-emerald-50 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white flex items-center justify-center transition-all shadow-xs">
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

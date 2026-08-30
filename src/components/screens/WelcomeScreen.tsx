import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Utensils,
  Sparkles,
  Crown,
  Eye,
  Globe,
  Flame,
  Clock,
  Award,
  Settings,
  ScanFace,
  ArrowRight,
  ShieldCheck,
  Star,
  Zap,
  Heart,
} from 'lucide-react';
import { useKiosk } from '../../context/KioskContext';
import { useSound } from '../../context/SoundContext';

const HERO_FEATURED_DISHES = [
  {
    id: 'f1',
    name: 'Truffle Wagyu Deluxe',
    tag: "Chef's Signature",
    price: '$14.99',
    calories: '680 cal',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    color: 'from-amber-500/30 to-rose-500/20',
    borderColor: 'border-amber-500/40',
    badgeBg: 'bg-amber-500 text-slate-950',
  },
  {
    id: 'f2',
    name: 'Stone-Baked Margherita',
    tag: 'Artisan Oven',
    price: '$15.50',
    calories: '720 cal',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    color: 'from-rose-500/30 to-orange-500/20',
    borderColor: 'border-rose-500/40',
    badgeBg: 'bg-rose-500 text-white',
  },
  {
    id: 'f3',
    name: 'Crispy Honey Chicken',
    tag: 'Trending Favorite',
    price: '$12.99',
    calories: '590 cal',
    image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&w=800&q=80',
    color: 'from-emerald-500/30 to-teal-500/20',
    borderColor: 'border-emerald-500/40',
    badgeBg: 'bg-emerald-500 text-slate-950',
  },
];

export const WelcomeScreen: React.FC = () => {
  const {
    navigate,
    setA11yModalOpen,
    setAdminDrawerOpen,
    currentLanguage,
    setLanguage,
    config,
    t,
  } = useKiosk();

  const { playTap, playCheckout } = useSound();
  const [activeSlide, setActiveSlide] = useState<number>(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_FEATURED_DISHES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const handleStartOrder = () => {
    playCheckout();
    navigate('MEMBER_LOGIN');
  };

  return (
    <div
      onClick={handleStartOrder}
      className="relative w-full h-full min-h-screen bg-[#070b14] text-white flex flex-col justify-between overflow-hidden cursor-pointer select-none"
    >
      {/* Dynamic Ambient Background Aura & Glow Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-[#0a0f1d] to-[#05070d] z-0 pointer-events-none" />
      <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-amber-500/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-emerald-500/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Top Header Bar */}
      <div className="relative z-20 w-full px-6 sm:px-12 py-6 flex items-center justify-between">
        {/* Brand Logo with Live Pulse */}
        <div className="flex items-center gap-3.5">
          <div className="w-13 h-13 rounded-2xl bg-gradient-to-tr from-emerald-400 via-teal-400 to-cyan-400 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-emerald-500/30 ring-2 ring-white/30">
            <Utensils className="w-7 h-7 stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                {config.restaurantName}
              </h1>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            </div>
            <p className="text-xs text-slate-400 font-medium">Smart AI Kiosk • Kitchen Live & Ready</p>
          </div>
        </div>

        {/* Top Right Controls */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="flex items-center gap-3"
        >
          {/* Language Selector */}
          <div className="relative group">
            <button
              type="button"
              className="kiosk-btn h-11 px-4 rounded-2xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 font-bold text-xs sm:text-sm flex items-center gap-2 border border-slate-700/80 shadow-md backdrop-blur-md"
            >
              <Globe className="w-4 h-4 text-emerald-400" />
              <span className="uppercase">{currentLanguage}</span>
            </button>
            <div className="absolute right-0 mt-1.5 w-36 bg-slate-900 text-white rounded-2xl shadow-2xl border border-slate-700 p-1.5 hidden group-hover:block z-40">
              {[
                { code: 'en', label: 'English 🇺🇸' },
                { code: 'es', label: 'Español 🇪🇸' },
                { code: 'fr', label: 'Français 🇫🇷' },
                { code: 'ja', label: '日本語 🇯🇵' },
              ].map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => {
                    playTap();
                    setLanguage(lang.code);
                  }}
                  className={`w-full px-3 py-2 text-left rounded-xl text-xs font-semibold ${
                    currentLanguage === lang.code
                      ? 'bg-emerald-600 text-white font-bold'
                      : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>

          {/* A11y Button */}
          <button
            type="button"
            onClick={() => {
              playTap();
              setA11yModalOpen(true);
            }}
            className="kiosk-btn w-11 h-11 rounded-2xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 flex items-center justify-center border border-slate-700/80 shadow-md backdrop-blur-md"
            aria-label="Open accessibility options"
          >
            <Eye className="w-4 h-4" />
          </button>

          {/* Admin Drawer */}
          <button
            type="button"
            onClick={() => {
              playTap();
              setAdminDrawerOpen(true);
            }}
            className="kiosk-btn w-9 h-11 rounded-2xl text-slate-500 hover:text-slate-300 flex items-center justify-center"
            aria-label="Admin settings"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Flash Showcase Area */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 sm:px-8 max-w-6xl mx-auto w-full my-auto">
        {/* Top Floating VIP Member Pill */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 via-amber-500/30 to-emerald-500/20 border border-amber-400/50 text-amber-300 text-xs sm:text-sm font-black mb-4 shadow-[0_0_20px_rgba(245,158,11,0.2)]"
        >
          <Crown className="w-4 h-4 text-amber-400 animate-bounce" />
          <span>VIP Member Face ID Check-In • Up to 20% OFF</span>
        </motion.div>

        {/* Hero Catchy Titles */}
        <div className="text-center max-w-3xl mb-6">
          <motion.h2
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.08]"
          >
            Crafted with Passion.{' '}
            <span className="bg-gradient-to-r from-amber-300 via-emerald-300 to-cyan-300 bg-clip-text text-transparent drop-shadow-sm">
              Served Fresh.
            </span>
          </motion.h2>

          <p className="text-xs sm:text-base text-slate-300 font-medium mt-2 max-w-xl mx-auto">
            100% Angus smash patties, artisan wood-fired crusts, and hand-spun shakes.
          </p>
        </div>

        {/* Mouth-Watering Visual Food Showcase Cards (3 Glass Highlights) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 w-full max-w-4xl mb-8">
          {HERO_FEATURED_DISHES.map((dish, idx) => {
            const isSlideActive = activeSlide === idx;

            return (
              <motion.div
                key={dish.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.4 }}
                className={`relative rounded-3xl p-4 bg-slate-900/80 backdrop-blur-xl border ${dish.borderColor} shadow-2xl flex flex-col justify-between overflow-hidden group transition-all duration-300 hover:scale-105 ${
                  isSlideActive ? 'ring-2 ring-white/30 scale-[1.02]' : 'opacity-90'
                }`}
              >
                {/* Background Tint */}
                <div className={`absolute inset-0 bg-gradient-to-br ${dish.color} opacity-40 pointer-events-none`} />

                {/* Dish Photo */}
                <div className="relative w-full h-36 sm:h-40 rounded-2xl overflow-hidden mb-3.5 bg-black/40">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className={`absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider ${dish.badgeBg} shadow-md`}>
                    {dish.tag}
                  </div>
                  <div className="absolute bottom-2.5 right-2.5 bg-black/70 backdrop-blur-xs text-white font-mono text-xs font-bold px-2 py-0.5 rounded-lg">
                    {dish.calories}
                  </div>
                </div>

                {/* Info & Price */}
                <div className="relative z-10 flex items-center justify-between">
                  <div className="text-left">
                    <h3 className="font-extrabold text-sm sm:text-base text-white truncate max-w-[170px]">
                      {dish.name}
                    </h3>
                    <span className="text-xs text-emerald-400 font-bold font-mono">
                      {dish.price}
                    </span>
                  </div>

                  <div className="w-8 h-8 rounded-xl bg-white/10 text-emerald-400 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-slate-950 transition-colors shadow-xs">
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Breathing Big CTA Button */}
        <motion.div
          animate={{
            scale: [1, 1.03, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="relative group mb-3"
        >
          <div className="absolute -inset-1.5 bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-400 rounded-full blur-xl opacity-80 group-hover:opacity-100 transition duration-500" />
          <button
            type="button"
            onClick={handleStartOrder}
            className="relative px-10 py-5 sm:px-16 sm:py-6 bg-slate-900 ring-2 ring-white/30 rounded-full flex items-center gap-3.5 text-white font-black text-xl sm:text-2xl shadow-2xl group-hover:scale-105 transition-transform"
          >
            <Sparkles className="w-6 h-6 text-emerald-400 animate-spin" style={{ animationDuration: '4s' }} />
            <span>{t.welcome.tapToStart}</span>
            <ArrowRight className="w-6 h-6 text-emerald-400 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>

        <span className="text-xs sm:text-sm text-slate-400 font-semibold flex items-center gap-2">
          <ScanFace className="w-4 h-4 text-amber-400" />
          <span>Touch screen anywhere to start ordering</span>
        </span>
      </div>

      {/* Bottom Features & Trust Bar */}
      <div className="relative z-20 w-full px-6 sm:px-12 py-4 border-t border-slate-800/80 bg-slate-950/70 backdrop-blur-md flex flex-wrap items-center justify-around gap-4 text-xs sm:text-sm text-slate-400 font-medium">
        <div className="flex items-center gap-2">
          <ScanFace className="w-4 h-4 text-amber-400" />
          <span>AI Biometric VIP Recognition</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-emerald-400" />
          <span>Fast 5-8 Min Average Prep</span>
        </div>
        <div className="flex items-center gap-2">
          <Flame className="w-4 h-4 text-amber-400" />
          <span>100% Angus Beef & Fresh Ingredients</span>
        </div>
        <div className="flex items-center gap-2">
          <Award className="w-4 h-4 text-cyan-400" />
          <span>Contactless Tap & Pay + SMS Order Tracking</span>
        </div>
      </div>
    </div>
  );
};

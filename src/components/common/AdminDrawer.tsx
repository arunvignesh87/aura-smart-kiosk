import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, X, Phone, Mic, Volume2, Clock, Zap, ShoppingBag, DollarSign, Store } from 'lucide-react';
import { useKiosk } from '../../context/KioskContext';
import { useSound } from '../../context/SoundContext';

export const AdminDrawer: React.FC = () => {
  const { adminDrawerOpen, setAdminDrawerOpen, config, updateConfig, loadDemoOrder, navigate, resetKiosk } = useKiosk();
  const { playTap, playSuccessChime } = useSound();

  if (!adminDrawerOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex justify-end bg-slate-950/70 backdrop-blur-sm"
      >
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 280 }}
          className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col p-6 sm:p-8 overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-800">
                <Settings className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">Kiosk Configuration</h3>
                <p className="text-xs text-slate-500 font-medium">Developer & Restaurant Controls</p>
              </div>
            </div>

            <button
              onClick={() => {
                playTap();
                setAdminDrawerOpen(false);
              }}
              className="kiosk-btn w-10 h-10 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center"
              aria-label="Close admin drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Settings List */}
          <div className="py-6 space-y-5 text-sm">
            {/* Restaurant Info */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                <Store className="w-4 h-4" /> Restaurant Name
              </label>
              <input
                type="text"
                value={config.restaurantName}
                onChange={(e) => updateConfig({ restaurantName: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-slate-900"
              />
            </div>

            {/* Feature Toggles */}
            <div className="space-y-3 pt-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                Workflow Modules
              </span>

              {/* Phone & SMS Collection */}
              <label className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-200 cursor-pointer">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-emerald-600" />
                  <div>
                    <span className="font-semibold text-slate-800 block text-sm">Phone / SMS Alerts</span>
                    <span className="text-xs text-slate-500">Show SMS notification opt-in steps</span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={config.phoneCollectionEnabled}
                  onChange={(e) => {
                    playTap();
                    updateConfig({ phoneCollectionEnabled: e.target.checked });
                  }}
                  className="w-5 h-5 accent-emerald-600 rounded cursor-pointer"
                />
              </label>

              {/* Voice Assist */}
              <label className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-200 cursor-pointer">
                <div className="flex items-center gap-3">
                  <Mic className="w-4 h-4 text-indigo-600" />
                  <div>
                    <span className="font-semibold text-slate-800 block text-sm">Aura Voice Assistant</span>
                    <span className="text-xs text-slate-500">Enable microphone speech ordering</span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={config.voiceAssistEnabled}
                  onChange={(e) => {
                    playTap();
                    updateConfig({ voiceAssistEnabled: e.target.checked });
                  }}
                  className="w-5 h-5 accent-indigo-600 rounded cursor-pointer"
                />
              </label>

              {/* Sound FX */}
              <label className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-200 cursor-pointer">
                <div className="flex items-center gap-3">
                  <Volume2 className="w-4 h-4 text-amber-600" />
                  <div>
                    <span className="font-semibold text-slate-800 block text-sm">Sound Effects</span>
                    <span className="text-xs text-slate-500">Acoustic chimes and tactile cues</span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={config.soundEffectsEnabled}
                  onChange={(e) => {
                    playTap();
                    updateConfig({ soundEffectsEnabled: e.target.checked });
                  }}
                  className="w-5 h-5 accent-amber-600 rounded cursor-pointer"
                />
              </label>
            </div>

            {/* Kitchen Prep Speed */}
            <div className="space-y-2 pt-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-amber-500" /> Kitchen Simulation Speed
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['INSTANT', 'FAST', 'NORMAL'] as const).map((spd) => (
                  <button
                    key={spd}
                    type="button"
                    onClick={() => {
                      playTap();
                      updateConfig({ kitchenPrepSpeed: spd });
                    }}
                    className={`py-2 px-3 rounded-xl font-bold text-xs border ${
                      config.kitchenPrepSpeed === spd
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {spd}
                  </button>
                ))}
              </div>
            </div>

            {/* Idle Timeout */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-blue-500" /> Idle Inactivity Reset
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[45, 75, 120].map((sec) => (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => {
                      playTap();
                      updateConfig({ idleTimeoutSeconds: sec });
                    }}
                    className={`py-2 px-3 rounded-xl font-bold text-xs border ${
                      config.idleTimeoutSeconds === sec
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {sec}s
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Demo Pre-loader */}
            <div className="pt-4 border-t border-slate-100 space-y-2.5">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                Testing Shortcuts
              </span>
              <button
                type="button"
                onClick={() => {
                  playSuccessChime();
                  loadDemoOrder();
                  setAdminDrawerOpen(false);
                  navigate('CART');
                }}
                className="kiosk-btn w-full py-3 px-4 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 font-bold text-xs sm:text-sm flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" /> Load Sample Burger & Fries Order
              </button>

              <button
                type="button"
                onClick={() => {
                  playTap();
                  resetKiosk(true);
                  setAdminDrawerOpen(false);
                }}
                className="kiosk-btn w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs text-center"
              >
                Reset Entire Session
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

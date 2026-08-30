import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, Volume2, Sparkles, ChevronDown, Check, ArrowRight, AlertCircle, Play } from 'lucide-react';
import { useKiosk } from '../../context/KioskContext';
import { useVoiceAssist } from '../../hooks/useVoiceAssist';
import { useSound } from '../../context/SoundContext';

export const AmbientVoiceBar: React.FC = () => {
  const { config, currentScreen } = useKiosk();
  const { playTap } = useSound();
  const {
    isMicActive,
    voiceState,
    liveTranscript,
    lastActionText,
    micPermissionError,
    toggleMic,
    simulateVoiceCommand,
    speakFeedback,
  } = useVoiceAssist();

  const [expanded, setExpanded] = useState<boolean>(false);

  // Hide on welcome screen since welcome screen has its own clean hero
  if (!config.voiceAssistEnabled || currentScreen === 'WELCOME') return null;

  return (
    <div className="fixed bottom-24 right-4 sm:right-8 z-40 select-none max-w-sm w-auto">
      <div className="flex flex-col items-end">
        {/* Quick Voice Command Chips Drawer */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="mb-3 w-80 sm:w-96 bg-slate-900/95 backdrop-blur-xl border border-slate-700/90 rounded-3xl p-4 shadow-2xl text-white pointer-events-auto"
            >
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800 text-xs">
                <span className="font-bold text-slate-400 uppercase tracking-wider">
                  Voice Commands:
                </span>
                <button
                  onClick={() => {
                    playTap();
                    speakFeedback('Hi there! I am Aura. You can say anything like Add chicken burger, Show drinks, or Checkout.');
                  }}
                  className="text-xs font-bold text-rose-400 hover:text-rose-300 flex items-center gap-1.5 bg-rose-950/50 px-2 py-0.5 rounded-full border border-rose-800"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Preview</span>
                </button>
              </div>

              {/* Suggestions Grid */}
              <div className="grid grid-cols-1 gap-1.5 text-xs">
                {[
                  'Add a Truffle Burger with extra bacon',
                  'Add a Crispy Chicken Sandwich',
                  'Show me drinks',
                  'Add Truffle Fries',
                  'Checkout my order',
                ].map((phrase, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      playTap();
                      simulateVoiceCommand(phrase);
                      setExpanded(false);
                    }}
                    className="kiosk-btn px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-left flex items-center justify-between group transition-colors border border-slate-700/60"
                  >
                    <span className="truncate">"{phrase}"</span>
                    <ArrowRight className="w-3 h-3 text-slate-400 group-hover:text-emerald-400" />
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Voice Pill in Bottom-Right */}
        <motion.div
          layout
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className={`px-3.5 sm:px-4 py-2 rounded-full backdrop-blur-xl border shadow-2xl flex items-center gap-2.5 transition-all duration-300 pointer-events-auto ${
            isMicActive
              ? voiceState === 'SPEAKING'
                ? 'bg-rose-950/95 border-rose-400 text-rose-100 shadow-rose-500/30 ring-4 ring-rose-400/20'
                : 'bg-emerald-950/95 border-emerald-400 text-emerald-100 shadow-emerald-500/30 ring-4 ring-emerald-400/20'
              : 'bg-slate-900/90 border-slate-700/90 text-slate-300 hover:border-slate-500 shadow-xl'
          }`}
        >
          {/* Mic Toggle Button */}
          <button
            type="button"
            onClick={toggleMic}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
              isMicActive
                ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/40 animate-pulse'
                : 'bg-slate-800 hover:bg-slate-700 text-emerald-400 border border-slate-700'
            }`}
            aria-label="Toggle microphone for voice ordering"
          >
            {isMicActive ? (
              <Mic className="w-4 h-4" />
            ) : (
              <MicOff className="w-3.5 h-3.5 text-slate-400" />
            )}
          </button>

          {/* Equalizer Bars when listening */}
          {isMicActive && (
            <div className="flex items-center gap-1 h-3.5 px-0.5">
              {[10, 18, 12, 22, 14].map((h, i) => (
                <motion.span
                  key={i}
                  animate={{
                    scaleY: voiceState === 'LISTENING' || voiceState === 'SPEAKING' ? [0.2, 1.3, 0.3] : 0.2,
                  }}
                  transition={{
                    duration: 0.45,
                    repeat: Infinity,
                    delay: i * 0.09,
                    ease: 'easeInOut',
                  }}
                  className={`w-1 rounded-full ${
                    voiceState === 'SPEAKING' ? 'bg-rose-400' : 'bg-emerald-400'
                  }`}
                  style={{ height: `${h}px` }}
                />
              ))}
            </div>
          )}

          {/* Live Status or Real-time Spoken Words */}
          <div
            onClick={() => setExpanded((p) => !p)}
            className="text-xs font-bold max-w-[150px] sm:max-w-[200px] truncate cursor-pointer"
          >
            {liveTranscript ? (
              <span className="italic text-white font-medium bg-black/40 px-1.5 py-0.5 rounded-md">
                "{liveTranscript}"
              </span>
            ) : lastActionText ? (
              <span className="text-emerald-300 font-bold flex items-center gap-1 truncate">
                <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span className="truncate">{lastActionText}</span>
              </span>
            ) : isMicActive ? (
              <span className="text-emerald-300 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>Listening...</span>
              </span>
            ) : (
              <span className="text-slate-200 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-400" />
                <span>Voice Order</span>
              </span>
            )}
          </div>

          {/* Expand Suggestions Dropdown */}
          <button
            type="button"
            onClick={() => setExpanded((p) => !p)}
            className="p-1 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
            aria-label="Show voice commands suggestions"
          >
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                expanded ? 'rotate-180' : ''
              }`}
            />
          </button>
        </motion.div>

        {/* Mic Permission Warning Banner */}
        {micPermissionError && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-2 p-2.5 bg-rose-950/90 border border-rose-500/60 rounded-2xl text-rose-200 text-xs font-semibold flex items-center gap-2 shadow-xl pointer-events-auto max-w-xs"
          >
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{micPermissionError}</span>
          </motion.div>
        )}
      </div>
    </div>
  );
};

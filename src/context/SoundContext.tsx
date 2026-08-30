import React, { createContext, useContext, useRef, useCallback } from 'react';

interface SoundContextType {
  playTap: () => void;
  playAdd: () => void;
  playRemove: () => void;
  playCheckout: () => void;
  playPaymentBeep: () => void;
  playSuccessChime: () => void;
  playVictory: () => void;
  playWarning: () => void;
  playSmsReceive: () => void;
  playVoiceActivate: () => void;
}

const SoundContext = createContext<SoundContextType | null>(null);

export const SoundProvider: React.FC<{ children: React.ReactNode; enabled?: boolean; volume?: number }> = ({
  children,
  enabled = true,
  volume = 0.7,
}) => {
  const audioCtxRef = useRef<AudioContext | null>(null);

  const getAudioContext = useCallback(() => {
    if (!audioCtxRef.current) {
      const AudioCtxClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtxClass) {
        audioCtxRef.current = new AudioCtxClass();
      }
    }
    if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  }, []);

  const playTone = useCallback(
    (freq: number, type: OscillatorType, duration: number, delay = 0, gainLevel = 0.15) => {
      if (!enabled) return;
      try {
        const ctx = getAudioContext();
        if (!ctx) return;

        const now = ctx.currentTime + delay;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);

        const currentVol = gainLevel * volume;
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(currentVol, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + duration + 0.05);
      } catch (e) {}
    },
    [enabled, volume, getAudioContext]
  );

  const playTap = useCallback(() => {
    playTone(600, 'sine', 0.04, 0, 0.08);
  }, [playTone]);

  const playAdd = useCallback(() => {
    playTone(523.25, 'sine', 0.08, 0, 0.12);
    playTone(659.25, 'sine', 0.12, 0.06, 0.14);
  }, [playTone]);

  const playRemove = useCallback(() => {
    playTone(400, 'sine', 0.06, 0, 0.1);
    playTone(320, 'sine', 0.08, 0.04, 0.08);
  }, [playTone]);

  const playCheckout = useCallback(() => {
    playTone(440, 'triangle', 0.08, 0, 0.1);
    playTone(554.37, 'triangle', 0.1, 0.06, 0.12);
    playTone(659.25, 'triangle', 0.15, 0.12, 0.15);
  }, [playTone]);

  const playPaymentBeep = useCallback(() => {
    playTone(1800, 'sine', 0.15, 0, 0.15);
  }, [playTone]);

  const playSuccessChime = useCallback(() => {
    playTone(523.25, 'triangle', 0.15, 0, 0.15);
    playTone(659.25, 'triangle', 0.15, 0.1, 0.15);
    playTone(783.99, 'triangle', 0.2, 0.2, 0.18);
    playTone(1046.5, 'triangle', 0.35, 0.3, 0.2);
  }, [playTone]);

  const playWarning = useCallback(() => {
    playTone(300, 'sawtooth', 0.1, 0, 0.08);
    playTone(300, 'sawtooth', 0.1, 0.15, 0.08);
  }, [playTone]);

  const playSmsReceive = useCallback(() => {
    playTone(880, 'sine', 0.06, 0, 0.15);
    playTone(1320, 'sine', 0.12, 0.08, 0.2);
  }, [playTone]);

  const playVoiceActivate = useCallback(() => {
    playTone(440, 'sine', 0.08, 0, 0.1);
    playTone(880, 'sine', 0.12, 0.08, 0.14);
  }, [playTone]);

  return (
    <SoundContext.Provider
      value={{
        playTap,
        playAdd,
        playRemove,
        playCheckout,
        playPaymentBeep,
        playSuccessChime,
        playVictory: playSuccessChime,
        playWarning,
        playSmsReceive,
        playVoiceActivate,
      }}
    >
      {children}
    </SoundContext.Provider>
  );
};

export const useSound = () => {
  const ctx = useContext(SoundContext);
  if (!ctx) throw new Error('useSound must be used within SoundProvider');
  return ctx;
};

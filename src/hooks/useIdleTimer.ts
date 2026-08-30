import { useEffect, useRef, useState, useCallback } from 'react';
import { useKiosk } from '../context/KioskContext';
import { useSound } from '../context/SoundContext';

export const useIdleTimer = () => {
  const { currentScreen, config, resetKiosk, idleWarningOpen, setIdleWarningOpen } = useKiosk();
  const { playWarning } = useSound();
  const [secondsRemaining, setSecondsRemaining] = useState<number>(30);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const countdownIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const resetActivity = useCallback(() => {
    // If we're on welcome screen or success/status, no need for idle warning
    if (currentScreen === 'WELCOME' || currentScreen === 'ORDER_STATUS' || currentScreen === 'PICKUP' || currentScreen === 'MEMBER_LOGIN') {
      if (idleWarningOpen) setIdleWarningOpen(false);
      return;
    }

    if (idleWarningOpen) {
      setIdleWarningOpen(false);
    }

    if (timerRef.current) clearTimeout(timerRef.current);
    if (countdownIntervalRef.current) clearInterval(countdownIntervalRef.current);

    // Timeout duration before warning (generous 180s = 3 minutes)
    const timeoutSec = Math.max(120, config.idleTimeoutSeconds || 180);
    const warningThresholdMs = (timeoutSec - 30) * 1000;

    timerRef.current = setTimeout(() => {
      // Trigger warning modal
      setIdleWarningOpen(true);
      setSecondsRemaining(30);
      playWarning();

      // Start 30s countdown
      let count = 30;
      countdownIntervalRef.current = setInterval(() => {
        count -= 1;
        setSecondsRemaining(count);
        if (count <= 0) {
          if (countdownIntervalRef.current) clearInterval(countdownIntervalRef.current);
          setIdleWarningOpen(false);
          resetKiosk(true);
        }
      }, 1000);
    }, warningThresholdMs);
  }, [currentScreen, config.idleTimeoutSeconds, idleWarningOpen, setIdleWarningOpen, playWarning, resetKiosk]);

  useEffect(() => {
    const events = ['pointerdown', 'touchstart', 'mousemove', 'keydown', 'click', 'scroll'];
    const handleUserActivity = () => {
      if (!idleWarningOpen) {
        resetActivity();
      }
    };

    events.forEach((ev) => window.addEventListener(ev, handleUserActivity));
    resetActivity();

    return () => {
      events.forEach((ev) => window.removeEventListener(ev, handleUserActivity));
      if (timerRef.current) clearTimeout(timerRef.current);
      if (countdownIntervalRef.current) clearInterval(countdownIntervalRef.current);
    };
  }, [resetActivity, idleWarningOpen]);

  const extendSession = () => {
    resetActivity();
  };

  const cancelSession = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (countdownIntervalRef.current) clearInterval(countdownIntervalRef.current);
    setIdleWarningOpen(false);
    resetKiosk(true);
  };

  return {
    idleWarningOpen,
    secondsRemaining,
    continueOrdering: extendSession,
    startOver: cancelSession,
    extendSession,
    cancelSession,
  };
};

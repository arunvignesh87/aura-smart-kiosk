import React from 'react';
import { Delete, RotateCcw } from 'lucide-react';
import { useSound } from '../../context/SoundContext';

interface TouchKeypadProps {
  value: string;
  onChange: (val: string) => void;
  maxLength?: number;
  showClear?: boolean;
  onEnter?: () => void;
}

export const TouchKeypad: React.FC<TouchKeypadProps> = ({
  value,
  onChange,
  maxLength = 10,
  showClear = true,
  onEnter,
}) => {
  const { playTap } = useSound();

  const handleDigit = (digit: string) => {
    if (value.length < maxLength) {
      playTap();
      onChange(value + digit);
    }
  };

  const handleBackspace = () => {
    if (value.length > 0) {
      playTap();
      onChange(value.slice(0, -1));
    }
  };

  const handleClear = () => {
    playTap();
    onChange('');
  };

  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

  return (
    <div className="w-full max-w-sm mx-auto select-none">
      <div className="grid grid-cols-3 gap-3">
        {keys.map((num) => (
          <button
            key={num}
            type="button"
            onClick={() => handleDigit(num)}
            className="kiosk-btn h-16 sm:h-20 bg-white hover:bg-slate-50 border border-slate-200/80 rounded-2xl sm:rounded-3xl text-2xl sm:text-3xl font-bold text-slate-800 shadow-sm flex items-center justify-center transition-all"
            aria-label={`Digit ${num}`}
          >
            {num}
          </button>
        ))}

        {/* Bottom row: Clear, 0, Backspace */}
        {showClear ? (
          <button
            type="button"
            onClick={handleClear}
            className="kiosk-btn h-16 sm:h-20 bg-slate-100 hover:bg-slate-200 border border-slate-200/80 rounded-2xl sm:rounded-3xl text-xs sm:text-sm font-bold text-slate-600 flex flex-col items-center justify-center gap-1"
            aria-label="Clear all input"
          >
            <RotateCcw className="w-5 h-5 text-slate-400" />
            <span>Clear</span>
          </button>
        ) : (
          <div />
        )}

        <button
          type="button"
          onClick={() => handleDigit('0')}
          className="kiosk-btn h-16 sm:h-20 bg-white hover:bg-slate-50 border border-slate-200/80 rounded-2xl sm:rounded-3xl text-2xl sm:text-3xl font-bold text-slate-800 shadow-sm flex items-center justify-center transition-all"
          aria-label="Digit 0"
        >
          0
        </button>

        <button
          type="button"
          onClick={handleBackspace}
          className="kiosk-btn h-16 sm:h-20 bg-slate-100 hover:bg-slate-200 border border-slate-200/80 rounded-2xl sm:rounded-3xl text-slate-700 flex items-center justify-center transition-all"
          aria-label="Backspace"
        >
          <Delete className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

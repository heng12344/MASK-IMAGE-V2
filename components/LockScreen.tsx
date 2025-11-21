
import React, { useState, useEffect } from 'react';
import { Lock, Delete } from 'lucide-react';

interface LockScreenProps {
  onUnlock: () => void;
}

export const LockScreen: React.FC<LockScreenProps> = ({ onUnlock }) => {
  const [pin, setPin] = useState('');
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    if (pin.length === 4) {
      if (pin === '1601') {
        onUnlock();
      } else {
        setIsError(true);
        const timer = setTimeout(() => {
          setPin('');
          setIsError(false);
        }, 400);
        return () => clearTimeout(timer);
      }
    }
  }, [pin, onUnlock]);

  const handleNumClick = (num: number) => {
    if (pin.length < 4) {
      setPin(prev => prev + num);
    }
  };

  const handleDelete = () => {
    setPin(prev => prev.slice(0, -1));
  };

  return (
    <div className="fixed inset-0 bg-slate-950 flex flex-col items-center justify-center z-[100]">
      <div className="w-full max-w-md px-6 flex flex-col items-center">
        <div className="mb-10 flex flex-col items-center animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="w-16 h-16 bg-indigo-500/10 rounded-2xl flex items-center justify-center mb-6 ring-1 ring-indigo-500/20 shadow-xl shadow-indigo-500/10">
            <Lock className="text-indigo-400" size={32} strokeWidth={1.5} />
          </div>
          <h1 className="text-3xl font-light text-white tracking-tight mb-2">MaskMaster</h1>
          <p className="text-slate-500 text-sm font-medium tracking-wide uppercase">Security Access</p>
        </div>

        <div className="flex gap-6 mb-12">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className={`w-3.5 h-3.5 rounded-full border border-indigo-500/30 transition-all duration-300 ${
                i < pin.length
                  ? 'bg-indigo-500 scale-110 border-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]'
                  : 'bg-transparent'
              } ${isError ? 'bg-red-500 border-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)] animate-pulse' : ''}`}
            />
          ))}
        </div>

        <div className="grid grid-cols-3 gap-x-8 gap-y-6 w-full max-w-[280px]">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
            <button
              key={num}
              onClick={() => handleNumClick(num)}
              className="w-16 h-16 rounded-full bg-slate-900/50 hover:bg-slate-800 border border-white/5 text-2xl font-light text-white transition-all duration-200 active:scale-95 active:bg-indigo-500/20 flex items-center justify-center shadow-lg shadow-black/20"
            >
              {num}
            </button>
          ))}
          <div className="w-16 h-16" />
          <button
            onClick={() => handleNumClick(0)}
            className="w-16 h-16 rounded-full bg-slate-900/50 hover:bg-slate-800 border border-white/5 text-2xl font-light text-white transition-all duration-200 active:scale-95 active:bg-indigo-500/20 flex items-center justify-center shadow-lg shadow-black/20"
          >
            0
          </button>
          <button
            onClick={handleDelete}
            className="w-16 h-16 rounded-full hover:bg-white/5 text-slate-400 hover:text-white transition-all duration-200 active:scale-95 flex items-center justify-center"
          >
            <Delete size={24} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </div>
  );
};

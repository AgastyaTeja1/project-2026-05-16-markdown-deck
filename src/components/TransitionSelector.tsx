'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDeckStore } from '@/store/deck';
import { TRANSITION_LIST } from '@/lib/transitions';
import type { TransitionType } from '@/types';
import { cn } from '@/lib/utils';

export function TransitionSelector() {
  const { transitionType, setTransitionType } = useDeckStore();
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = TRANSITION_LIST.find((t) => t.id === transitionType) ?? TRANSITION_LIST[0];

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setIsOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setIsOpen((o) => !o)}
        className={cn(
          'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-all duration-200',
          'glass border border-white/10 hover:border-purple-500/30 active:scale-95 text-slate-300'
        )}
        aria-label="Choose transition"
      >
        <span>{current.emoji}</span>
        <span className="hidden sm:inline">{current.name}</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full right-0 mt-2 z-50 w-40"
          >
            <div className="glass-strong rounded-xl border border-white/10 shadow-2xl p-1.5">
              <p className="text-[10px] font-medium text-slate-500 px-2 py-1 uppercase tracking-wider">
                Transitions
              </p>
              {TRANSITION_LIST.map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    setTransitionType(t.id as TransitionType);
                    setIsOpen(false);
                  }}
                  className={cn(
                    'w-full flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-left text-sm',
                    t.id === transitionType
                      ? 'bg-purple-500/20 text-white'
                      : 'hover:bg-white/5 text-slate-300'
                  )}
                >
                  <span>{t.emoji}</span>
                  <span>{t.name}</span>
                  {t.id === transitionType && (
                    <div className="ml-auto w-2 h-2 rounded-full bg-purple-400" />
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDeckStore } from '@/store/deck';
import { THEME_LIST } from '@/lib/themes';
import type { ThemeId } from '@/types';
import { cn } from '@/lib/utils';

export function ThemeSelector() {
  const { themeId, setThemeId } = useDeckStore();
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const current = THEME_LIST.find((t) => t.id === themeId) ?? THEME_LIST[0];

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setIsOpen((o) => !o)}
        className={cn(
          'flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200',
          'glass border border-white/10 hover:border-purple-500/30 active:scale-95'
        )}
        aria-expanded={isOpen}
        aria-label="Choose theme"
      >
        <span className="text-base">{current.emoji}</span>
        <span className="text-slate-300 hidden sm:inline">{current.name}</span>
        <div
          className="w-3 h-3 rounded-full border border-white/20 flex-shrink-0"
          style={{ background: current.previewGradient }}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full right-0 mt-2 z-50 min-w-[200px]"
          >
            <div className="glass-strong rounded-xl border border-white/10 shadow-2xl overflow-hidden p-1.5">
              <p className="text-[10px] font-medium text-slate-500 px-2 py-1 uppercase tracking-wider">
                Themes
              </p>
              {THEME_LIST.map((theme) => (
                <button
                  key={theme.id}
                  onClick={() => {
                    setThemeId(theme.id as ThemeId);
                    setIsOpen(false);
                  }}
                  className={cn(
                    'w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-150 text-left',
                    theme.id === themeId
                      ? 'bg-purple-500/20 text-white'
                      : 'hover:bg-white/5 text-slate-300'
                  )}
                >
                  {/* Preview swatch */}
                  <div
                    className="w-8 h-5 rounded flex-shrink-0 border border-white/10"
                    style={{ background: theme.previewGradient }}
                  />
                  <span className="text-sm font-medium">
                    {theme.emoji} {theme.name}
                  </span>
                  {theme.id === themeId && (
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

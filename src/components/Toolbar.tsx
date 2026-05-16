'use client';

import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useDeckStore } from '@/store/deck';
import { ThemeSelector } from './ThemeSelector';
import { TransitionSelector } from './TransitionSelector';
import { ExportMenu } from './ExportMenu';
import { PlayIcon, LayoutIcon } from './Icons';
import { estimateReadingTime } from '@/lib/utils';
import { cn } from '@/lib/utils';

export function Toolbar() {
  const {
    title,
    setTitle,
    markdown,
    slides,
    startPresenting,
    isThumbnailsOpen,
    toggleThumbnails,
    saveCurrentDeck,
  } = useDeckStore();

  const [saved, setSaved] = useState(false);

  const handleSave = useCallback(() => {
    saveCurrentDeck();
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  }, [saveCurrentDeck]);

  const readingTime = estimateReadingTime(markdown);

  return (
    <header
      className="flex items-center gap-3 px-4 h-12 border-b border-white/5 flex-shrink-0"
      style={{ background: 'var(--toolbar-bg)' }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center shadow-lg">
          <span className="text-white text-xs font-black">M</span>
        </div>
        <span className="font-bold text-sm gradient-text hidden md:inline">Markdown Deck</span>
      </div>

      {/* Title input */}
      <div className="flex-1 flex justify-center">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={cn(
            'bg-transparent text-center text-sm font-medium text-slate-200',
            'border-none outline-none focus:outline-none',
            'placeholder:text-slate-600 w-full max-w-xs',
            'hover:bg-white/5 focus:bg-white/5 rounded-lg px-3 py-1 transition-colors'
          )}
          placeholder="Untitled Presentation"
          aria-label="Presentation title"
        />
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-2 flex-shrink-0">
        {/* Reading time */}
        <span className="text-xs text-slate-600 hidden lg:block" title="Estimated presentation time">
          ~{readingTime}m
        </span>

        {/* Slide count */}
        <span className="text-xs text-slate-600 hidden md:block">
          {slides.length} slide{slides.length !== 1 ? 's' : ''}
        </span>

        {/* Thumbnails toggle */}
        <button
          onClick={toggleThumbnails}
          className={cn(
            'p-1.5 rounded-lg text-slate-400 transition-all hover:text-slate-200',
            isThumbnailsOpen ? 'bg-white/10 text-slate-200' : 'hover:bg-white/5'
          )}
          title="Toggle slide panel"
          aria-label="Toggle slide thumbnails"
        >
          <LayoutIcon size={15} />
        </button>

        {/* Save button */}
        <motion.button
          onClick={handleSave}
          whileTap={{ scale: 0.95 }}
          className={cn(
            'px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200',
            saved
              ? 'bg-green-500/20 text-green-400 border border-green-500/30'
              : 'glass border border-white/10 hover:border-purple-500/30 text-slate-300'
          )}
          aria-label="Save presentation"
        >
          {saved ? '✓ Saved' : 'Save'}
        </motion.button>

        <TransitionSelector />
        <ThemeSelector />
        <ExportMenu />

        {/* Present button */}
        <motion.button
          onClick={startPresenting}
          disabled={slides.length === 0}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          className={cn(
            'flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-sm font-semibold',
            'bg-gradient-to-r from-purple-600 to-blue-600 text-white',
            'shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40',
            'transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed',
            'relative overflow-hidden shimmer'
          )}
          aria-label="Start presenting"
        >
          <PlayIcon size={13} />
          <span className="hidden sm:inline">Present</span>
        </motion.button>
      </div>
    </header>
  );
}

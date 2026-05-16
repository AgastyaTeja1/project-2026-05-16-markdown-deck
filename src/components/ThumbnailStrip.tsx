'use client';

import { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDeckStore } from '@/store/deck';
import { SlideRenderer } from './SlideRenderer';
import { cn } from '@/lib/utils';
import { ChevronDown } from './Icons';

export function ThumbnailStrip() {
  const { slides, currentIndex, themeId, isThumbnailsOpen, toggleThumbnails, goToSlide } =
    useDeckStore();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!scrollRef.current || !isThumbnailsOpen) return;
    const thumb = scrollRef.current.children[currentIndex] as HTMLElement;
    if (thumb) {
      thumb.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }, [currentIndex, isThumbnailsOpen]);

  return (
    <div
      className="border-t border-white/5 flex-shrink-0"
      style={{ background: 'rgba(10,10,18,0.95)' }}
    >
      {/* Toggle bar */}
      <button
        onClick={toggleThumbnails}
        className="w-full flex items-center justify-between px-4 py-1.5 text-xs text-slate-500 hover:text-slate-300 transition-colors"
        aria-label={isThumbnailsOpen ? 'Collapse slides panel' : 'Expand slides panel'}
      >
        <span className="font-medium">
          {slides.length} slide{slides.length !== 1 ? 's' : ''}
        </span>
        <motion.div
          animate={{ rotate: isThumbnailsOpen ? 0 : 180 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown size={14} />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isThumbnailsOpen && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div
              ref={scrollRef}
              className="flex gap-2 overflow-x-auto px-4 pb-3 pt-1"
              style={{ scrollbarWidth: 'thin' }}
            >
              {slides.map((slide, i) => (
                <motion.button
                  key={slide.id}
                  onClick={() => goToSlide(i)}
                  className={cn(
                    'flex-shrink-0 rounded-md overflow-hidden border-2 transition-all duration-150 focus-ring',
                    'hover:scale-105 active:scale-100',
                    i === currentIndex
                      ? 'border-purple-400 shadow-lg shadow-purple-500/20'
                      : 'border-white/10 hover:border-white/25'
                  )}
                  style={{ width: 112, height: 63 }}
                  whileHover={{ y: -2 }}
                  aria-label={`Go to slide ${i + 1}: ${slide.title}`}
                  aria-current={i === currentIndex ? 'true' : undefined}
                >
                  <div className="w-full h-full relative">
                    <SlideRenderer slide={slide} themeId={themeId} isThumbnail />
                    {/* Slide number badge */}
                    <div
                      className={cn(
                        'absolute bottom-1 right-1 text-[9px] px-1 rounded font-mono',
                        i === currentIndex
                          ? 'bg-purple-500 text-white'
                          : 'bg-black/50 text-white/60'
                      )}
                    >
                      {i + 1}
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

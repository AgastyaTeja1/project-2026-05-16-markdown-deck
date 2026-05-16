'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useDeckStore } from '@/store/deck';
import { SlideRenderer } from './SlideRenderer';
import { getFramerVariants } from '@/lib/transitions';
import { cn } from '@/lib/utils';
import { ChevronLeft, ChevronRight } from './Icons';

export function SlideCarousel() {
  const { slides, currentIndex, themeId, transitionType, direction, nextSlide, prevSlide } =
    useDeckStore();

  const slide = slides[currentIndex];
  const variants = getFramerVariants(transitionType, direction);
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === slides.length - 1;

  if (!slide) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-slate-500 text-sm">No slides to display</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 gap-4 min-h-0">
      {/* Slide frame */}
      <div className="w-full flex-1 flex items-center justify-center min-h-0">
        <div
          className="relative w-full shadow-2xl"
          style={{
            aspectRatio: '16/9',
            maxWidth: 'min(100%, calc((100vh - 220px) * 16/9))',
            borderRadius: '12px',
            overflow: 'hidden',
          }}
        >
          {/* Subtle glow border */}
          <div
            className="absolute inset-0 rounded-xl pointer-events-none z-10"
            style={{ boxShadow: 'inset 0 0 0 1px rgba(139,92,246,0.15)' }}
          />

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${slide.id}-${currentIndex}`}
              className="absolute inset-0"
              initial={variants.initial}
              animate={variants.animate}
              exit={variants.exit}
              transition={variants.transition}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <SlideRenderer slide={slide} themeId={themeId} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation controls */}
      <div className="flex items-center gap-4">
        <button
          onClick={prevSlide}
          disabled={isFirst}
          className={cn(
            'flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
            'glass border border-white/10 active:scale-95',
            isFirst
              ? 'opacity-30 cursor-not-allowed'
              : 'hover:bg-white/10 hover:border-purple-500/30 text-slate-300'
          )}
          aria-label="Previous slide"
        >
          <ChevronLeft size={16} />
          Prev
        </button>

        {/* Dot indicators */}
        <div className="flex items-center gap-1.5">
          {slides.slice(0, Math.min(slides.length, 20)).map((_, i) => (
            <button
              key={i}
              onClick={() => useDeckStore.getState().goToSlide(i)}
              className={cn(
                'rounded-full transition-all duration-200',
                i === currentIndex
                  ? 'w-6 h-2 bg-purple-400'
                  : 'w-2 h-2 bg-slate-600 hover:bg-slate-400'
              )}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
          {slides.length > 20 && (
            <span className="text-xs text-slate-500 ml-1">+{slides.length - 20}</span>
          )}
        </div>

        <button
          onClick={nextSlide}
          disabled={isLast}
          className={cn(
            'flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
            'glass border border-white/10 active:scale-95',
            isLast
              ? 'opacity-30 cursor-not-allowed'
              : 'hover:bg-white/10 hover:border-purple-500/30 text-slate-300'
          )}
          aria-label="Next slide"
        >
          Next
          <ChevronRight size={16} />
        </button>

        <span className="text-xs text-slate-500 tabular-nums ml-2">
          {currentIndex + 1} / {slides.length}
        </span>
      </div>
    </div>
  );
}

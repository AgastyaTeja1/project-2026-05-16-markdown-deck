'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useDeckStore } from '@/store/deck';
import { SlideRenderer } from './SlideRenderer';
import { formatTime } from '@/lib/utils';
import { ClockIcon, XIcon, ChevronLeft, ChevronRight } from './Icons';
import { cn } from '@/lib/utils';

export function PresenterMode() {
  const {
    slides,
    presenterCurrentIndex,
    themeId,
    stopPresenting,
    nextPresenterSlide,
    prevPresenterSlide,
  } = useDeckStore();

  const [elapsed, setElapsed] = useState(0);
  const [isRunning, setIsRunning] = useState(true);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const currentSlide = slides[presenterCurrentIndex];
  const nextSlide = slides[presenterCurrentIndex + 1];

  const startTimer = useCallback(() => {
    if (intervalRef.current) return;
    intervalRef.current = setInterval(() => setElapsed((s) => s + 1), 1000);
  }, []);

  const stopTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    startTimer();
    return () => stopTimer();
  }, [startTimer, stopTimer]);

  useEffect(() => {
    isRunning ? startTimer() : stopTimer();
  }, [isRunning, startTimer, stopTimer]);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      switch (e.code) {
        case 'ArrowRight':
        case 'ArrowDown':
        case 'Space':
        case 'PageDown':
          e.preventDefault();
          nextPresenterSlide();
          break;
        case 'ArrowLeft':
        case 'ArrowUp':
        case 'PageUp':
          e.preventDefault();
          prevPresenterSlide();
          break;
        case 'Escape':
          stopPresenting();
          break;
        case 'KeyT':
          setIsRunning((r) => !r);
          break;
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [nextPresenterSlide, prevPresenterSlide, stopPresenting]);

  if (!currentSlide) return null;

  const progress = ((presenterCurrentIndex + 1) / slides.length) * 100;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex flex-col bg-black"
    >
      {/* Progress bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-white/10 z-10">
        <motion.div
          className="h-full bg-purple-500"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Main content grid */}
      <div className="flex-1 grid grid-cols-[1fr_340px] min-h-0">
        {/* Current slide — large */}
        <div className="flex flex-col items-center justify-center p-8 bg-slate-950">
          <div
            className="w-full shadow-2xl rounded-xl overflow-hidden"
            style={{
              aspectRatio: '16/9',
              maxWidth: 'calc((100vh - 120px) * 16/9)',
            }}
          >
            <SlideRenderer slide={currentSlide} themeId={themeId} />
          </div>
        </div>

        {/* Right panel */}
        <div className="flex flex-col bg-slate-900 border-l border-white/5">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <ClockIcon size={14} />
              <button
                onClick={() => setIsRunning((r) => !r)}
                className={cn(
                  'font-mono font-bold text-base',
                  isRunning ? 'text-green-400' : 'text-yellow-400'
                )}
                title="Click to pause/resume timer (T)"
              >
                {formatTime(elapsed)}
              </button>
            </div>
            <span className="text-xs text-slate-500">
              {presenterCurrentIndex + 1} / {slides.length}
            </span>
            <button
              onClick={stopPresenting}
              className="p-1 rounded hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
              title="Exit presenter mode (Esc)"
              aria-label="Exit presenter mode"
            >
              <XIcon size={16} />
            </button>
          </div>

          {/* Speaker notes */}
          <div className="flex-1 overflow-y-auto p-4">
            <p className="text-[10px] font-medium text-slate-500 uppercase tracking-wider mb-2">
              Speaker Notes
            </p>
            {currentSlide.notes ? (
              <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">
                {currentSlide.notes}
              </p>
            ) : (
              <p className="text-sm text-slate-600 italic">
                No notes for this slide.
                <br />
                <span className="text-[11px] not-italic text-slate-700">
                  Add with: &lt;!-- notes: your text --&gt;
                </span>
              </p>
            )}
          </div>

          {/* Next slide preview */}
          {nextSlide && (
            <div className="border-t border-white/5 p-4">
              <p className="text-[10px] font-medium text-slate-500 uppercase tracking-wider mb-2">
                Up Next
              </p>
              <div
                className="w-full rounded-lg overflow-hidden border border-white/10"
                style={{ aspectRatio: '16/9' }}
              >
                <SlideRenderer slide={nextSlide} themeId={themeId} isThumbnail />
              </div>
              <p className="text-xs text-slate-500 mt-1 truncate">{nextSlide.title}</p>
            </div>
          )}

          {/* Controls */}
          <div className="border-t border-white/5 p-3 flex items-center justify-between gap-2">
            <button
              onClick={prevPresenterSlide}
              disabled={presenterCurrentIndex === 0}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm text-slate-300 glass border border-white/10 hover:border-white/20 disabled:opacity-30 transition-all active:scale-95"
            >
              <ChevronLeft size={14} /> Prev
            </button>

            <button
              onClick={() => { setElapsed(0); setIsRunning(true); }}
              className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
              title="Reset timer"
            >
              Reset
            </button>

            <button
              onClick={nextPresenterSlide}
              disabled={presenterCurrentIndex === slides.length - 1}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm text-slate-300 glass border border-white/10 hover:border-white/20 disabled:opacity-30 transition-all active:scale-95"
            >
              Next <ChevronRight size={14} />
            </button>
          </div>

          {/* Keyboard hint */}
          <div className="px-3 pb-3 text-center">
            <p className="text-[9px] text-slate-700">
              ← → navigate · Esc exit · T pause timer
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

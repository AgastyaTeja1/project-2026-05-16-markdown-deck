'use client';

import { useEffect, useCallback, useState, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useDeckStore } from '@/store/deck';
import { parseMarkdown } from '@/lib/parseMarkdown';
import { Toolbar } from '@/components/Toolbar';
import { Editor } from '@/components/Editor';
import { SlideCarousel } from '@/components/SlideCarousel';
import { ThumbnailStrip } from '@/components/ThumbnailStrip';
import { PresenterMode } from '@/components/PresenterMode';
import { HelpModal } from '@/components/HelpModal';
import { decodeShareUrl } from '@/lib/utils';

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debouncedValue;
}

export default function HomePage() {
  const {
    markdown,
    setSlides,
    isPresenterMode,
    nextSlide,
    prevSlide,
    startPresenting,
    isEditorFocused,
    setMarkdown,
    setThemeId,
    setTitle,
  } = useDeckStore();

  const [showHelp, setShowHelp] = useState(false);
  const debouncedMarkdown = useDebounce(markdown, 300);
  const parsedOnce = useRef(false);

  // Load share URL on mount
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const shared = decodeShareUrl(window.location.hash);
    if (shared) {
      setMarkdown(shared.markdown);
      setThemeId(shared.themeId as Parameters<typeof setThemeId>[0]);
      setTitle(shared.title);
      window.location.hash = '';
    }
  }, [setMarkdown, setThemeId, setTitle]);

  // Parse markdown into slides whenever it changes
  useEffect(() => {
    let cancelled = false;
    parseMarkdown(debouncedMarkdown).then((slides) => {
      if (!cancelled) {
        setSlides(slides);
        parsedOnce.current = true;
      }
    });
    return () => {
      cancelled = true;
    };
  }, [debouncedMarkdown, setSlides]);

  // Global keyboard handler
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (isPresenterMode || isEditorFocused) return;
      switch (e.code) {
        case 'ArrowRight':
        case 'Space':
          if (!isEditorFocused) {
            e.preventDefault();
            nextSlide();
          }
          break;
        case 'ArrowLeft':
          if (!isEditorFocused) {
            e.preventDefault();
            prevSlide();
          }
          break;
        case 'KeyP':
          startPresenting();
          break;
        case 'Slash':
          if (e.shiftKey) {
            e.preventDefault();
            setShowHelp((h) => !h);
          }
          break;
      }
    },
    [isPresenterMode, isEditorFocused, nextSlide, prevSlide, startPresenting]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <>
      <div className="flex flex-col h-screen bg-[#0a0a12] overflow-hidden">
        <Toolbar />

        {/* Main split pane */}
        <div className="flex-1 flex min-h-0 overflow-hidden">
          {/* Editor pane */}
          <div
            className="w-[42%] flex-shrink-0 border-r border-white/5 flex flex-col min-h-0"
            style={{ background: 'var(--editor-bg)' }}
          >
            <Editor className="flex-1 min-h-0" />
          </div>

          {/* Preview pane */}
          <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
            <SlideCarousel />
            <ThumbnailStrip />
          </div>
        </div>

        {/* Status bar */}
        <div
          className="flex items-center justify-between px-4 py-1 border-t border-white/5 flex-shrink-0 text-[11px] text-slate-600"
          style={{ background: 'rgba(8,8,15,0.8)' }}
        >
          <div className="flex items-center gap-4">
            <span>Markdown Deck</span>
            <span>Press ? for help</span>
          </div>
          <div className="flex items-center gap-4">
            <span>← → navigate slides</span>
            <span>P to present</span>
          </div>
        </div>
      </div>

      {/* Presenter Mode overlay */}
      <AnimatePresence>
        {isPresenterMode && <PresenterMode />}
      </AnimatePresence>

      {/* Help modal */}
      <HelpModal isOpen={showHelp} onClose={() => setShowHelp(false)} />
    </>
  );
}

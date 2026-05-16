'use client';

import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import type { ParsedSlide, ThemeId, TransitionType } from '@/types';
import { DEFAULT_MARKDOWN } from '@/lib/defaultContent';
import { generateDeckId, saveDeck } from '@/lib/storage';

interface DeckStore {
  deckId: string;
  title: string;
  markdown: string;
  slides: ParsedSlide[];
  currentIndex: number;
  themeId: ThemeId;
  transitionType: TransitionType;
  isPresenterMode: boolean;
  presenterCurrentIndex: number;
  isThumbnailsOpen: boolean;
  isEditorFocused: boolean;
  direction: 'forward' | 'backward';

  setTitle: (title: string) => void;
  setMarkdown: (markdown: string) => void;
  setSlides: (slides: ParsedSlide[]) => void;
  setCurrentIndex: (index: number) => void;
  setThemeId: (themeId: ThemeId) => void;
  setTransitionType: (type: TransitionType) => void;
  nextSlide: () => void;
  prevSlide: () => void;
  goToSlide: (index: number) => void;
  startPresenting: () => void;
  stopPresenting: () => void;
  nextPresenterSlide: () => void;
  prevPresenterSlide: () => void;
  toggleThumbnails: () => void;
  setEditorFocused: (focused: boolean) => void;
  saveCurrentDeck: () => void;
  newDeck: () => void;
}

export const useDeckStore = create<DeckStore>()(
  subscribeWithSelector((set, get) => ({
    deckId: generateDeckId(),
    title: 'My Presentation',
    markdown: DEFAULT_MARKDOWN,
    slides: [],
    currentIndex: 0,
    themeId: 'midnight',
    transitionType: 'fade',
    isPresenterMode: false,
    presenterCurrentIndex: 0,
    isThumbnailsOpen: true,
    isEditorFocused: false,
    direction: 'forward',

    setTitle: (title) => set({ title }),

    setMarkdown: (markdown) => set({ markdown }),

    setSlides: (slides) => set({ slides }),

    setCurrentIndex: (index) => {
      const { currentIndex, slides } = get();
      if (index < 0 || index >= slides.length) return;
      const direction = index > currentIndex ? 'forward' : 'backward';
      set({ currentIndex: index, presenterCurrentIndex: index, direction });
    },

    setThemeId: (themeId) => set({ themeId }),

    setTransitionType: (transitionType) => set({ transitionType }),

    nextSlide: () => {
      const { currentIndex, slides } = get();
      if (currentIndex < slides.length - 1) {
        set({ currentIndex: currentIndex + 1, direction: 'forward' });
      }
    },

    prevSlide: () => {
      const { currentIndex } = get();
      if (currentIndex > 0) {
        set({ currentIndex: currentIndex - 1, direction: 'backward' });
      }
    },

    goToSlide: (index) => {
      const { slides } = get();
      if (index >= 0 && index < slides.length) {
        get().setCurrentIndex(index);
      }
    },

    startPresenting: () => {
      const { currentIndex } = get();
      set({ isPresenterMode: true, presenterCurrentIndex: currentIndex });
    },

    stopPresenting: () => set({ isPresenterMode: false }),

    nextPresenterSlide: () => {
      const { presenterCurrentIndex, slides } = get();
      if (presenterCurrentIndex < slides.length - 1) {
        set({
          presenterCurrentIndex: presenterCurrentIndex + 1,
          currentIndex: presenterCurrentIndex + 1,
          direction: 'forward',
        });
      }
    },

    prevPresenterSlide: () => {
      const { presenterCurrentIndex } = get();
      if (presenterCurrentIndex > 0) {
        set({
          presenterCurrentIndex: presenterCurrentIndex - 1,
          currentIndex: presenterCurrentIndex - 1,
          direction: 'backward',
        });
      }
    },

    toggleThumbnails: () => set((s) => ({ isThumbnailsOpen: !s.isThumbnailsOpen })),

    setEditorFocused: (isEditorFocused) => set({ isEditorFocused }),

    saveCurrentDeck: () => {
      const { deckId, title, markdown, themeId, transitionType } = get();
      saveDeck({
        id: deckId,
        title,
        markdown,
        themeId,
        transitionType,
        savedAt: new Date().toISOString(),
      });
    },

    newDeck: () => {
      set({
        deckId: generateDeckId(),
        title: 'My Presentation',
        markdown: DEFAULT_MARKDOWN,
        slides: [],
        currentIndex: 0,
        themeId: 'midnight',
        transitionType: 'fade',
      });
    },
  }))
);

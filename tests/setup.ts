/// <reference types="vitest/globals" />
import '@testing-library/jest-dom';

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] ?? null,
    setItem: (key: string, value: string) => { store[key] = value; },
    removeItem: (key: string) => { delete store[key]; },
    clear: () => { store = {}; },
    get length() { return Object.keys(store).length; },
    key: (n: number) => Object.keys(store)[n] ?? null,
  };
})();

Object.defineProperty(window, 'localStorage', { value: localStorageMock });

// Mock highlight.js for tests (avoid full import)
vi.mock('highlight.js', () => ({
  default: {
    getLanguage: () => true,
    highlight: (_code: string, _opts: object) => ({ value: '<span>code</span>' }),
    highlightAuto: (_code: string) => ({ value: '<span>code</span>' }),
  },
}));

// Mock marked-highlight
vi.mock('marked-highlight', () => ({
  markedHighlight: () => ({}),
}));

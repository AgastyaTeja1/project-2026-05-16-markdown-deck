export type ThemeId = 'midnight' | 'sunrise' | 'ocean' | 'forest' | 'neon' | 'minimal';
export type TransitionType = 'fade' | 'slide' | 'zoom' | 'flip';
export type LayoutType = 'title' | 'code' | 'quote' | 'default';

export interface ParsedSlide {
  id: string;
  index: number;
  raw: string;
  html: string;
  title: string;
  notes: string;
  layout: LayoutType;
}

export interface ThemeVars {
  '--slide-bg': string;
  '--slide-bg2': string;
  '--slide-text': string;
  '--slide-subtext': string;
  '--slide-heading': string;
  '--slide-accent': string;
  '--slide-accent2': string;
  '--slide-card': string;
  '--slide-border': string;
  '--slide-code-bg': string;
  '--slide-code-text': string;
  '--slide-quote-border': string;
  '--slide-link': string;
}

export interface Theme {
  id: ThemeId;
  name: string;
  emoji: string;
  previewGradient: string;
  vars: ThemeVars;
  slideClass: string;
  bodyFont: string;
}

export interface TransitionConfig {
  id: TransitionType;
  name: string;
  emoji: string;
}

export interface SavedDeck {
  id: string;
  title: string;
  markdown: string;
  themeId: ThemeId;
  transitionType: TransitionType;
  savedAt: string;
}

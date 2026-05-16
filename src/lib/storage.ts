import { z } from 'zod';
import type { SavedDeck } from '@/types';

const STORAGE_KEY = 'markdown-deck-sessions';
const MAX_SAVED = 20;

const SavedDeckSchema = z.object({
  id: z.string(),
  title: z.string(),
  markdown: z.string(),
  themeId: z.string(),
  transitionType: z.string(),
  savedAt: z.string(),
});

export function saveDeck(deck: SavedDeck): void {
  if (typeof window === 'undefined') return;
  const existing = loadAllDecks();
  const filtered = existing.filter((d) => d.id !== deck.id);
  const updated = [deck, ...filtered].slice(0, MAX_SAVED);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    const trimmed = updated.slice(0, Math.floor(updated.length / 2));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
  }
}

export function loadAllDecks(): SavedDeck[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((item: unknown) => {
        const result = SavedDeckSchema.safeParse(item);
        return result.success ? (result.data as SavedDeck) : null;
      })
      .filter((d): d is SavedDeck => d !== null);
  } catch {
    return [];
  }
}

export function loadDeck(id: string): SavedDeck | null {
  return loadAllDecks().find((d) => d.id === id) ?? null;
}

export function deleteDeck(id: string): void {
  if (typeof window === 'undefined') return;
  const filtered = loadAllDecks().filter((d) => d.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
}

export function generateDeckId(): string {
  return `deck-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

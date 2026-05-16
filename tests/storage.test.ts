import { describe, it, expect, beforeEach } from 'vitest';
import { saveDeck, loadAllDecks, loadDeck, deleteDeck, generateDeckId } from '../src/lib/storage';
import type { SavedDeck } from '../src/types';

function makeDeck(id: string, title: string = 'Test Deck'): SavedDeck {
  return {
    id,
    title,
    markdown: `# ${title}\n\nContent`,
    themeId: 'midnight',
    transitionType: 'fade',
    savedAt: new Date().toISOString(),
  };
}

describe('generateDeckId', () => {
  it('generates unique IDs', () => {
    const ids = new Set(Array.from({ length: 100 }, () => generateDeckId()));
    expect(ids.size).toBe(100);
  });

  it('starts with deck-', () => {
    expect(generateDeckId()).toMatch(/^deck-\d+-/);
  });
});

describe('saveDeck and loadAllDecks', () => {
  beforeEach(() => localStorage.clear());

  it('saves and loads a deck', () => {
    const deck = makeDeck('d1', 'My Presentation');
    saveDeck(deck);
    const all = loadAllDecks();
    expect(all).toHaveLength(1);
    expect(all[0].title).toBe('My Presentation');
  });

  it('most recent deck is first', () => {
    saveDeck(makeDeck('d1', 'First'));
    saveDeck(makeDeck('d2', 'Second'));
    const all = loadAllDecks();
    expect(all[0].id).toBe('d2');
  });

  it('replaces existing deck with same id', () => {
    saveDeck(makeDeck('d1', 'Original'));
    saveDeck({ ...makeDeck('d1'), title: 'Updated' });
    const all = loadAllDecks();
    expect(all).toHaveLength(1);
    expect(all[0].title).toBe('Updated');
  });

  it('returns empty array when storage is empty', () => {
    expect(loadAllDecks()).toEqual([]);
  });

  it('handles corrupted storage gracefully', () => {
    localStorage.setItem('markdown-deck-sessions', 'not valid json{{{');
    expect(loadAllDecks()).toEqual([]);
  });
});

describe('loadDeck', () => {
  beforeEach(() => localStorage.clear());

  it('loads a specific deck by id', () => {
    saveDeck(makeDeck('target', 'Target'));
    saveDeck(makeDeck('other', 'Other'));
    const deck = loadDeck('target');
    expect(deck?.title).toBe('Target');
  });

  it('returns null for missing id', () => {
    expect(loadDeck('nonexistent')).toBeNull();
  });
});

describe('deleteDeck', () => {
  beforeEach(() => localStorage.clear());

  it('deletes a deck by id', () => {
    saveDeck(makeDeck('d1'));
    saveDeck(makeDeck('d2'));
    deleteDeck('d1');
    expect(loadAllDecks()).toHaveLength(1);
    expect(loadAllDecks()[0].id).toBe('d2');
  });

  it('does nothing for non-existent id', () => {
    saveDeck(makeDeck('d1'));
    deleteDeck('nope');
    expect(loadAllDecks()).toHaveLength(1);
  });
});

import { describe, it, expect } from 'vitest';
import { cn, formatTime, countWords, estimateReadingTime, slugify } from '../src/lib/utils';

describe('cn', () => {
  it('merges class names', () => {
    expect(cn('foo', 'bar')).toBe('foo bar');
  });

  it('handles conditional classes', () => {
    expect(cn('base', false && 'hidden', 'visible')).toBe('base visible');
  });

  it('merges tailwind conflicts correctly', () => {
    expect(cn('px-4 px-6')).toBe('px-6');
  });

  it('handles undefined and null', () => {
    expect(cn('foo', undefined, null, 'bar')).toBe('foo bar');
  });
});

describe('formatTime', () => {
  it('formats seconds to MM:SS', () => {
    expect(formatTime(0)).toBe('00:00');
    expect(formatTime(61)).toBe('01:01');
    expect(formatTime(3599)).toBe('59:59');
    expect(formatTime(3600)).toBe('60:00');
  });

  it('pads minutes and seconds', () => {
    expect(formatTime(5)).toBe('00:05');
    expect(formatTime(65)).toBe('01:05');
  });
});

describe('countWords', () => {
  it('counts words in simple text', () => {
    expect(countWords('hello world')).toBe(2);
  });

  it('handles extra whitespace', () => {
    expect(countWords('  hello   world  ')).toBe(2);
  });

  it('handles empty string', () => {
    expect(countWords('')).toBe(0);
  });

  it('counts markdown-formatted text', () => {
    // '#', 'Hello', '**World**', 'is', 'great' = 5 tokens
    expect(countWords('# Hello\n\n**World** is great')).toBe(5);
  });
});

describe('estimateReadingTime', () => {
  it('returns at least 1 minute', () => {
    expect(estimateReadingTime('hi')).toBeGreaterThanOrEqual(1);
  });

  it('scales with word count', () => {
    const longText = Array(260).fill('word').join(' ');
    expect(estimateReadingTime(longText)).toBe(2);
  });

  it('handles empty string', () => {
    expect(estimateReadingTime('')).toBe(1);
  });
});

describe('slugify', () => {
  it('lowercases and replaces spaces with dashes', () => {
    expect(slugify('Hello World')).toBe('hello-world');
  });

  it('removes special characters', () => {
    expect(slugify('Hello, World!')).toBe('hello-world');
  });

  it('handles multiple dashes', () => {
    expect(slugify('hello -- world')).toBe('hello-world');
  });

  it('handles empty string', () => {
    expect(slugify('')).toBe('');
  });
});

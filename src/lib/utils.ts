import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { ClassValue } from 'clsx';

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function encodeShareUrl(markdown: string, themeId: string, title: string): string {
  if (typeof window === 'undefined') return '';
  const data = JSON.stringify({ markdown, themeId, title });
  const compressed = btoa(encodeURIComponent(data));
  const url = new URL(window.location.href);
  url.hash = `share=${compressed}`;
  return url.toString();
}

export function decodeShareUrl(hash: string): {
  markdown: string;
  themeId: string;
  title: string;
} | null {
  try {
    const match = hash.match(/share=(.+)/);
    if (!match) return null;
    const data = JSON.parse(decodeURIComponent(atob(match[1])));
    if (typeof data.markdown !== 'string') return null;
    return {
      markdown: data.markdown,
      themeId: typeof data.themeId === 'string' ? data.themeId : 'midnight',
      title: typeof data.title === 'string' ? data.title : 'Untitled',
    };
  } catch {
    return null;
  }
}

export function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60)
    .toString()
    .padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

export function countWords(text: string): number {
  return text
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0).length;
}

export function estimateReadingTime(markdown: string): number {
  const words = countWords(markdown);
  const wordsPerMinute = 130;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}

export function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

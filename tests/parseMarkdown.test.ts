import { describe, it, expect } from 'vitest';
import { detectLayout, extractNotes, extractTitle } from '../src/lib/parseMarkdown';

describe('extractTitle', () => {
  it('extracts first heading', () => {
    expect(extractTitle('# Hello World\n\nSome content')).toBe('Hello World');
  });

  it('extracts h2 as title', () => {
    expect(extractTitle('## Sub Heading\n\nContent')).toBe('Sub Heading');
  });

  it('returns "Untitled Slide" when no heading', () => {
    expect(extractTitle('Just some text\nNo heading')).toBe('Untitled Slide');
  });

  it('strips markdown bold from title', () => {
    expect(extractTitle('# **Bold Title**')).toBe('Bold Title');
  });

  it('handles empty string', () => {
    expect(extractTitle('')).toBe('Untitled Slide');
  });
});

describe('extractNotes', () => {
  it('extracts notes from HTML comment', () => {
    const raw = '# Slide\n\nContent here\n\n<!-- notes: Speaker note text -->';
    const { content, notes } = extractNotes(raw);
    expect(notes).toBe('Speaker note text');
    expect(content).not.toContain('<!-- notes:');
  });

  it('returns empty notes when no comment', () => {
    const { notes } = extractNotes('# Slide\n\nJust content');
    expect(notes).toBe('');
  });

  it('extracts multiline notes', () => {
    const raw = '# Slide\n<!-- notes: Line one\nLine two -->';
    const { notes } = extractNotes(raw);
    expect(notes).toContain('Line one');
  });

  it('removes notes comment from content', () => {
    const raw = '# Slide\n\n<!-- notes: secret -->\n\nVisible text';
    const { content } = extractNotes(raw);
    expect(content).not.toContain('secret');
    expect(content).toContain('Visible text');
  });

  it('handles multiple notes comments', () => {
    const raw = '<!-- notes: first --> content <!-- notes: second -->';
    const { notes, content } = extractNotes(raw);
    expect(notes).toContain('first');
    expect(notes).toContain('second');
    expect(content).not.toContain('notes:');
  });
});

describe('detectLayout', () => {
  it('detects title layout for heading-only slide', () => {
    expect(detectLayout('# Big Title\n\nA subtitle')).toBe('title');
  });

  it('detects code layout when code block present', () => {
    const code = '## Code Slide\n\n```javascript\nconst x = 1;\n```';
    expect(detectLayout(code)).toBe('code');
  });

  it('detects quote layout for blockquote-heavy slides', () => {
    const quote = '> "This is a famous quote"\n>\n> — Someone';
    expect(detectLayout(quote)).toBe('quote');
  });

  it('defaults to "default" for standard content', () => {
    const standard = '## Features\n\n- Item one\n- Item two\n- Item three\n- Item four\n- Item five';
    expect(detectLayout(standard)).toBe('default');
  });

  it('prefers code over other layouts', () => {
    const mixed = '> A quote\n\n```js\ncode();\n```';
    expect(detectLayout(mixed)).toBe('code');
  });
});

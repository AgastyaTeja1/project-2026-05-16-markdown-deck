import { describe, it, expect } from 'vitest';
import { TRANSITIONS, TRANSITION_LIST, getFramerVariants } from '../src/lib/transitions';
import type { TransitionType } from '../src/types';

describe('TRANSITIONS', () => {
  it('has all 4 transition types', () => {
    const types: TransitionType[] = ['fade', 'slide', 'zoom', 'flip'];
    types.forEach((type) => {
      expect(TRANSITIONS[type]).toBeDefined();
    });
  });

  it('each transition has id, name, and emoji', () => {
    TRANSITION_LIST.forEach((t) => {
      expect(t.id).toBeTruthy();
      expect(t.name).toBeTruthy();
      expect(t.emoji).toBeTruthy();
    });
  });
});

describe('getFramerVariants', () => {
  it('returns variants with initial, animate, exit, transition for fade', () => {
    const v = getFramerVariants('fade');
    expect(v.initial).toBeDefined();
    expect(v.animate).toBeDefined();
    expect(v.exit).toBeDefined();
    expect(v.transition).toBeDefined();
  });

  it('returns opacity variants for fade transition', () => {
    const v = getFramerVariants('fade');
    expect(v.initial).toHaveProperty('opacity', 0);
    expect(v.animate).toHaveProperty('opacity', 1);
    expect(v.exit).toHaveProperty('opacity', 0);
  });

  it('returns x-axis variants for slide transition (forward)', () => {
    const v = getFramerVariants('slide', 'forward');
    expect(v.initial).toHaveProperty('x', '100%');
    expect(v.exit).toHaveProperty('x', '-100%');
  });

  it('reverses direction for backward slide', () => {
    const fwd = getFramerVariants('slide', 'forward');
    const bwd = getFramerVariants('slide', 'backward');
    expect((fwd.initial as { x: string }).x).toBe('100%');
    expect((bwd.initial as { x: string }).x).toBe('-100%');
  });

  it('returns scale variants for zoom transition', () => {
    const v = getFramerVariants('zoom', 'forward');
    expect((v.initial as { scale: number }).scale).toBeLessThan(1);
    expect((v.animate as { scale: number }).scale).toBe(1);
  });

  it('returns rotate variants for flip transition', () => {
    const v = getFramerVariants('flip', 'forward');
    expect((v.initial as { rotateY: number }).rotateY).toBe(90);
    expect((v.animate as { rotateY: number }).rotateY).toBe(0);
  });

  it('falls back to fade for unknown transition', () => {
    const v = getFramerVariants('unknown' as TransitionType);
    expect(v.initial).toHaveProperty('opacity', 0);
  });
});

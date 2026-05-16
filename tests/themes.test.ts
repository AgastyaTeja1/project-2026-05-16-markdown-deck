import { describe, it, expect } from 'vitest';
import { THEMES, THEME_LIST, getTheme, getThemeCssVars } from '../src/lib/themes';
import type { ThemeId } from '../src/types';

describe('THEMES', () => {
  it('has all 6 expected themes', () => {
    const ids: ThemeId[] = ['midnight', 'sunrise', 'ocean', 'forest', 'neon', 'minimal'];
    ids.forEach((id) => {
      expect(THEMES[id]).toBeDefined();
    });
  });

  it('each theme has required properties', () => {
    THEME_LIST.forEach((theme) => {
      expect(theme.id).toBeTruthy();
      expect(theme.name).toBeTruthy();
      expect(theme.emoji).toBeTruthy();
      expect(theme.previewGradient).toBeTruthy();
      expect(theme.vars).toBeDefined();
      expect(theme.bodyFont).toBeTruthy();
    });
  });

  it('each theme has all required CSS vars', () => {
    const requiredVars = [
      '--slide-bg',
      '--slide-text',
      '--slide-heading',
      '--slide-accent',
      '--slide-code-bg',
    ];
    THEME_LIST.forEach((theme) => {
      requiredVars.forEach((varName) => {
        expect(theme.vars).toHaveProperty(varName);
        expect((theme.vars as unknown as Record<string, string>)[varName]).toBeTruthy();
      });
    });
  });
});

describe('getTheme', () => {
  it('returns correct theme by id', () => {
    const theme = getTheme('ocean');
    expect(theme.id).toBe('ocean');
    expect(theme.name).toBe('Ocean');
  });

  it('falls back to midnight for unknown id', () => {
    const theme = getTheme('unknown' as ThemeId);
    expect(theme.id).toBe('midnight');
  });
});

describe('THEME_LIST', () => {
  it('has 6 themes', () => {
    expect(THEME_LIST).toHaveLength(6);
  });

  it('contains all themes from THEMES object', () => {
    const ids = THEME_LIST.map((t) => t.id);
    expect(ids).toContain('midnight');
    expect(ids).toContain('neon');
    expect(ids).toContain('minimal');
  });
});

describe('getThemeCssVars', () => {
  it('returns theme vars as CSS properties object', () => {
    const theme = getTheme('midnight');
    const vars = getThemeCssVars(theme);
    expect(vars).toBeDefined();
    expect(typeof vars).toBe('object');
  });
});

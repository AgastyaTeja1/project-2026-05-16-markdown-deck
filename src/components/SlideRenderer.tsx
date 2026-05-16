'use client';

import { cn } from '@/lib/utils';
import { getTheme, getThemeCssVars } from '@/lib/themes';
import type { ParsedSlide, ThemeId } from '@/types';

interface Props {
  slide: ParsedSlide;
  themeId: ThemeId;
  className?: string;
  style?: React.CSSProperties;
  isThumbnail?: boolean;
}

export function SlideRenderer({ slide, themeId, className, style, isThumbnail }: Props) {
  const theme = getTheme(themeId);
  const cssVars = getThemeCssVars(theme);

  const layoutClass = {
    title: 'layout-title',
    quote: 'layout-quote',
    code: 'layout-code',
    default: '',
  }[slide.layout];

  if (isThumbnail) {
    return (
      <div
        className={cn('w-full h-full flex flex-col justify-center overflow-hidden', className)}
        style={{ ...cssVars, background: `var(--slide-bg)`, ...style }}
      >
        <div
          className={cn(
            'px-3 py-2 flex flex-col gap-1',
            slide.layout === 'title' && 'items-center text-center'
          )}
        >
          <div
            className="text-xs font-bold truncate leading-tight"
            style={{ color: 'var(--slide-heading)' }}
          >
            {slide.title}
          </div>
          <div
            className="text-[9px] leading-tight opacity-60 line-clamp-2"
            style={{ color: 'var(--slide-text)' }}
          >
            {slide.raw.replace(/^#+\s+.*/m, '').replace(/```[\s\S]*?```/g, '[code]').trim().slice(0, 80)}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn('w-full h-full', className)}
      style={{
        ...cssVars,
        background: `linear-gradient(135deg, var(--slide-bg) 0%, var(--slide-bg2) 100%)`,
        fontFamily: theme.bodyFont,
        ...style,
      }}
    >
      <div className={cn('slide-content px-[8%] py-[6%]', layoutClass)}>
        <div dangerouslySetInnerHTML={{ __html: slide.html }} />
      </div>
    </div>
  );
}

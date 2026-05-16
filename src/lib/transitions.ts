import type { TransitionConfig, TransitionType } from '@/types';

export const TRANSITIONS: Record<TransitionType, TransitionConfig> = {
  fade: { id: 'fade', name: 'Fade', emoji: '✨' },
  slide: { id: 'slide', name: 'Slide', emoji: '➡️' },
  zoom: { id: 'zoom', name: 'Zoom', emoji: '🔍' },
  flip: { id: 'flip', name: 'Flip', emoji: '🔄' },
};

export const TRANSITION_LIST = Object.values(TRANSITIONS);

export type Direction = 'forward' | 'backward';

export function getFramerVariants(type: TransitionType, direction: Direction = 'forward') {
  const dir = direction === 'forward' ? 1 : -1;

  switch (type) {
    case 'slide':
      return {
        initial: { x: `${100 * dir}%`, opacity: 0 },
        animate: { x: 0, opacity: 1 },
        exit: { x: `${-100 * dir}%`, opacity: 0 },
        transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] },
      };
    case 'zoom':
      return {
        initial: { scale: direction === 'forward' ? 0.85 : 1.15, opacity: 0 },
        animate: { scale: 1, opacity: 1 },
        exit: { scale: direction === 'forward' ? 1.15 : 0.85, opacity: 0 },
        transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] },
      };
    case 'flip':
      return {
        initial: { rotateY: direction === 'forward' ? 90 : -90, opacity: 0 },
        animate: { rotateY: 0, opacity: 1 },
        exit: { rotateY: direction === 'forward' ? -90 : 90, opacity: 0 },
        transition: { duration: 0.5, ease: 'easeInOut' },
      };
    case 'fade':
    default:
      return {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.3 },
      };
  }
}

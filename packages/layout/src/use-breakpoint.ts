'use client';
// `@salmonui/layout/use-breakpoint`: the viewport breakpoint in JavaScript.
// Prefer CSS and the responsive Grid props for layout: they are right in the
// server HTML, while this hook only knows the viewport after hydration.

import { useSyncExternalStore } from 'react';
import { BREAKPOINTS, type Breakpoint } from './internal/breakpoints.js';

export type { Breakpoint } from './internal/breakpoints.js';

export interface BreakpointState {
  /** The widest breakpoint the viewport reaches; `'base'` below `sm` and in the server render. */
  readonly current: Breakpoint;
  /** Per breakpoint, whether the viewport is at least that wide. */
  readonly sm: boolean;
  readonly md: boolean;
  readonly lg: boolean;
  readonly xl: boolean;
  readonly '2xl': boolean;
}

const queries = (): MediaQueryList[] => BREAKPOINTS.map(([, width]) => window.matchMedia(`(min-width: ${width})`));

const subscribe = (notify: () => void): (() => void) => {
  const lists = queries();
  for (const list of lists) list.addEventListener('change', notify);
  return () => {
    for (const list of lists) list.removeEventListener('change', notify);
  };
};

/** How many breakpoints match: a number, so the store snapshot is stable by value. */
const read = (): number => queries().filter((list) => list.matches).length;
const readServer = (): number => 0;

/**
 * The viewport breakpoint (sm 40rem, md 48rem, lg 64rem, xl 80rem, 2xl
 * 96rem, as in Tailwind CSS). The component renders again only when the
 * breakpoint changes. The server render and hydration see `'base'`.
 */
export function useBreakpoint(): BreakpointState {
  const count = useSyncExternalStore(subscribe, read, readServer);
  return {
    current: BREAKPOINTS[count - 1]?.[0] ?? 'base',
    sm: count > 0,
    md: count > 1,
    lg: count > 2,
    xl: count > 3,
    '2xl': count > 4,
  };
}

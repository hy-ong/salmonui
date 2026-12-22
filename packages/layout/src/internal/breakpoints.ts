// Viewport breakpoints of the layout families, the Tailwind CSS ones. Plain
// data without React or the DOM, shared by the server-safe Grid and the
// `useBreakpoint` hook. The stylesheets repeat the widths in their @media
// rules (a custom property does not work there).

export type Breakpoint = 'base' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

/** The breakpoints above `base` with their minimum viewport widths, narrowest first. */
export const BREAKPOINTS = [
  ['sm', '40rem'],
  ['md', '48rem'],
  ['lg', '64rem'],
  ['xl', '80rem'],
  ['2xl', '96rem'],
] as const;

/** One value, or a value per viewport breakpoint; a breakpoint without an entry keeps the next smaller one's. */
export type Responsive<T> = T | { readonly [B in Breakpoint]?: T | undefined };

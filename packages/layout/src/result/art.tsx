// The built-in status graphics: filled glyphs for the four outcomes and line
// illustrations for the three error pages. No hooks; colors come from the
// classes in `result.css`.

import type { ReactElement } from 'react';

const glyph = (d: string): ReactElement => (
  <svg className="salmon-result-symbol" viewBox="0 0 64 64" focusable="false">
    <circle cx="32" cy="32" r="30" fill="currentColor" />
    <path className="salmon-result-glyph" d={d} />
  </svg>
);

const art = (children: ReactElement): ReactElement => (
  <svg className="salmon-result-art" viewBox="0 0 200 120" focusable="false">
    {children}
  </svg>
);

/** @internal */
export const RESULT_GRAPHICS: Readonly<Record<'success' | 'error' | 'info' | 'warning' | '404' | '403' | '500', ReactElement>> = {
  success: glyph('M19 33l9 9 17-19'),
  error: glyph('M23 23l18 18M41 23L23 41'),
  info: glyph('M32 29v18M32 18v1'),
  warning: glyph('M32 17v19M32 45v1'),
  // A page under a magnifying glass.
  '404': art(
    <>
      <path className="salmon-result-art-shape" d="M50 10h52l22 22v78H50z" />
      <path className="salmon-result-art-line" d="M102 10v22h22M64 46h30M64 60h20" />
      <path className="salmon-result-art-accent" d="M96 76a22 22 0 1 0 44 0a22 22 0 1 0-44 0M134 92l18 18" />
    </>,
  ),
  // A padlock.
  '403': art(
    <>
      <path className="salmon-result-art-line" d="M76 54V36a24 24 0 0 1 48 0v18" />
      <path className="salmon-result-art-shape" d="M62 54h76v56H62z" />
      <path className="salmon-result-art-accent" d="M92 76a8 8 0 1 0 16 0a8 8 0 1 0-16 0M100 84v12" />
    </>,
  ),
  // A server stack with its cable cut.
  '500': art(
    <>
      <path className="salmon-result-art-shape" d="M54 10h92v30H54zM54 46h92v30H54z" />
      <path className="salmon-result-art-line" d="M68 25h1M68 61h1M108 25h24M108 61h24M100 76v10M100 108v4M62 112h76" />
      <path className="salmon-result-art-accent" d="M93 90l14 14M107 90l-14 14" />
    </>,
  ),
};

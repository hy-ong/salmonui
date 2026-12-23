'use client';

import { useEffect, useSyncExternalStore, type ReactNode } from 'react';
import type { SalmonColorScheme } from '@salmonui/core/theme';

/** localStorage key of an explicit scheme choice. */
export const SCHEME_STORAGE_KEY = 'salmonui-site-scheme';

// The scheme lives in a module store, not a context: a context value change
// would reach every demo boundary still waiting to hydrate (LazyDemo) and
// make React render it afresh instead of hydrating it.
let currentScheme: SalmonColorScheme = 'auto';
const listeners = new Set<() => void>();

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const getScheme = (): SalmonColorScheme => currentScheme;
const getServerScheme = (): SalmonColorScheme => 'auto';

function setScheme(scheme: SalmonColorScheme): void {
  currentScheme = scheme;
  for (const listener of listeners) listener();
}

const useScheme = (): SalmonColorScheme => useSyncExternalStore(subscribe, getScheme, getServerScheme);

function readStoredScheme(): SalmonColorScheme {
  try {
    const value = window.localStorage.getItem(SCHEME_STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : 'auto';
  } catch {
    return 'auto';
  }
}

function storeScheme(scheme: SalmonColorScheme): void {
  try {
    if (scheme === 'auto') window.localStorage.removeItem(SCHEME_STORAGE_KEY);
    else window.localStorage.setItem(SCHEME_STORAGE_KEY, scheme);
  } catch {
    // Storage unavailable (private mode, blocked): the choice lasts for this page only.
  }
}

/**
 * Site theme scope: the same `salmon-theme-scope` element `ThemeProvider`
 * renders (`data-salmon-theme` = the site theme's hash, from
 * `getThemeHash` on the server; `data-salmon-color-scheme` only for an
 * explicit light or dark), without shipping `ThemeProvider` and the theme
 * derivation to the browser: the CSS comes from `/theme.css`
 * (app/theme.css/route.ts), and nothing on the site reads the theme context.
 * The scheme starts at `auto` on the server and in the
 * first client render (no stored preference is read during render), so
 * hydration matches; a stored choice is applied in an effect after
 * hydration. There is no pre-hydration script, so a brief flash from `auto`
 * to the stored scheme on load is accepted. The layout puts the theme hash
 * on `<html>` and an explicit scheme is mirrored there, as the outermost
 * `ThemeProvider` does, so the page background (the core stylesheet paints
 * the body) and the canvas follow the chosen scheme.
 */
export function SiteTheme({ themeHash, children }: { themeHash: string; children: ReactNode }) {
  const scheme = useScheme();
  useEffect(() => {
    const stored = readStoredScheme();
    if (stored !== 'auto') setScheme(stored);
  }, []);
  useEffect(() => {
    if (scheme === 'auto') return;
    const root = document.documentElement;
    root.setAttribute('data-salmon-color-scheme', scheme);
    return () => root.removeAttribute('data-salmon-color-scheme');
  }, [scheme]);
  return (
    <div className="salmon-theme-scope site" data-salmon-theme={themeHash} data-salmon-color-scheme={scheme === 'auto' ? undefined : scheme}>
      {children}
    </div>
  );
}

export function SchemeSelect() {
  const scheme = useScheme();
  return (
    <label className="site-scheme">
      <span>Color scheme</span>
      <select
        value={scheme}
        onChange={(event) => {
          const next = event.target.value as SalmonColorScheme;
          setScheme(next);
          storeScheme(next);
        }}
      >
        <option value="auto">Auto</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </label>
  );
}

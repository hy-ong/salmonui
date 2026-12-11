'use client';

import { createContext, use, useCallback, useEffect, useLayoutEffect, useRef, type CSSProperties, type ReactNode, type Ref } from 'react';
import { DEV, warnOnce } from '../dev.js';
import { CompactDensityContext } from './density.js';
import type { SalmonThemeInput } from './derive.js';
import { resolveScope, type ScopeTheme } from './scope.js';

// `null` outside every provider: a provider without one above it may be the page's outermost scope.
const ThemeContext = createContext<ScopeTheme | null>(null);
const DEFAULT_SCOPE = resolveScope();

const SCOPE = '.salmon-theme-scope';
/** Dispatched on the document when a top-level scope mounts or unmounts. */
const ROOTS_CHANGED = 'salmonthemeroots';

/** The scopes with no scope around them (`ThemeProvider`s and hand-written scope elements). */
const topScopes = (doc: Document): Element[] => Array.from(doc.querySelectorAll(SCOPE)).filter((el) => !el.parentElement?.closest(SCOPE));

/**
 * Puts the theme hash and an explicit scheme on the document root, so the
 * root's variables and `color-scheme` (the canvas, native scrollbars) are the
 * page theme's and the core stylesheet paints the body with them. Returns the
 * undo: each attribute goes back to its previous value (a server-rendered one
 * stays), unless something else has changed it since.
 */
function themeRoot(root: HTMLElement, hash: string, scheme: 'light' | 'dark' | undefined): () => void {
  const undo: (() => void)[] = [];
  const set = (name: string, value: string) => {
    const previous = root.getAttribute(name);
    root.setAttribute(name, value);
    undo.push(() => {
      if (root.getAttribute(name) !== value) return;
      if (previous === null) root.removeAttribute(name);
      else root.setAttribute(name, previous);
    });
  };
  set('data-salmon-theme', hash);
  if (scheme) set('data-salmon-color-scheme', scheme);
  return () => {
    for (const fn of undo.reverse()) fn();
  };
}

export interface ThemeProviderProps {
  theme?: SalmonThemeInput;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  ref?: Ref<HTMLDivElement>;
}

/**
 * Theme scope root: `<div class="salmon-theme-scope" data-salmon-theme="<hash>">`.
 * Renders no styles itself; the CSS comes from `ThemeStyle` or from the
 * precompiled default stylesheet. No browser APIs during render. A theme
 * that sets `density` also provides it to components with JavaScript
 * metrics (the Data Grid row height); unset inherits the enclosing scope's.
 * The outermost provider (none above it, in React or in the DOM) also puts
 * the hash and an explicit `light` / `dark` scheme on `<html>` after it
 * mounts, while it is the only top-level scope in the document, so the page
 * background and text follow its theme; a nested one themes only its own
 * subtree.
 */
export function ThemeProvider({ theme, children, className, style, ref }: ThemeProviderProps) {
  const resolved = resolveScope(theme);
  const scheme = resolved.colorScheme === 'light' || resolved.colorScheme === 'dark' ? resolved.colorScheme : undefined;
  const nested = use(ThemeContext) !== null;
  const node = useRef<HTMLDivElement | null>(null);
  const scopeRef = useCallback(
    (el: HTMLDivElement) => {
      node.current = el;
      let cleanup: unknown;
      if (typeof ref === 'function') cleanup = ref(el);
      else if (ref) ref.current = el;
      return () => {
        node.current = null;
        if (typeof cleanup === 'function') cleanup();
        else if (typeof ref === 'function') ref(null);
        else if (ref) ref.current = null;
      };
    },
    [ref],
  );
  // The page theme: only while this is the one top-level scope in the document. Side-by-side top-level scopes
  // leave `<html>` alone, or one's settings (density, scheme) would reach the others through it.
  useLayoutEffect(() => {
    const el = node.current;
    if (nested || !el || el.parentElement?.closest(SCOPE)) return;
    const doc = el.ownerDocument;
    let undo: (() => void) | undefined;
    const update = () => {
      const only = topScopes(doc).every((scope) => scope === el);
      if (only && !undo) undo = themeRoot(doc.documentElement, resolved.hash, scheme);
      else if (!only && undo) undo = void undo();
    };
    doc.addEventListener(ROOTS_CHANGED, update);
    // Runs `update` here and in the other top-level providers, which let go of the page if this one joins them.
    doc.dispatchEvent(new Event(ROOTS_CHANGED));
    return () => {
      doc.removeEventListener(ROOTS_CHANGED, update);
      undo?.();
      // After the commit has removed this scope, so a remaining top-level scope can take the page.
      queueMicrotask(() => doc.dispatchEvent(new Event(ROOTS_CHANGED)));
    };
  }, [nested, resolved.hash, scheme]);
  useEffect(() => {
    if (DEV && resolved.invalid.length) {
      warnOnce(
        `theme-seed:${resolved.invalid.join(',')}`,
        `ThemeProvider: invalid theme value(s) ${resolved.invalid.join(', ')}; color seeds must be opaque #rgb or #rrggbb (surfaces also 'primary'), fontFamily a font-family list. The default is used.`,
      );
    }
  }, [resolved]);
  const scope = (
    <div
      ref={scopeRef}
      className={className ? `salmon-theme-scope ${className}` : 'salmon-theme-scope'}
      style={style}
      data-salmon-theme={resolved.hash}
      data-salmon-color-scheme={scheme}
    >
      {children}
    </div>
  );
  return (
    <ThemeContext value={resolved}>
      {resolved.density ? <CompactDensityContext value={resolved.density === 'compact'}>{scope}</CompactDensityContext> : scope}
    </ThemeContext>
  );
}

/** The resolved theme of the nearest `ThemeProvider` (the default theme outside one). */
export function useTheme(): ScopeTheme {
  return use(ThemeContext) ?? DEFAULT_SCOPE;
}

// Theme changes for the canvas layers, which hold resolved `--salmon-*` colors. No `#viz` import: the
// Sparkline canvas entry uses this module too.

const THEME = ['data-salmon-theme', 'data-salmon-color-scheme', 'data-salmon-surface', 'data-theme', 'data-color-scheme'];

/**
 * Calls `redraw` when the theme around `el` may have changed: the system color scheme, a class, style or
 * theme attribute on the root, or a theme attribute on any ancestor (a nested `ThemeProvider`). Returns
 * the cleanup.
 */
export function onThemeChange(el: Element, redraw: () => void): () => void {
  if (typeof MutationObserver === 'undefined') return () => {};
  const media = globalThis.matchMedia?.('(prefers-color-scheme: dark)');
  media?.addEventListener('change', redraw);
  const observer = new MutationObserver(redraw);
  const root = el.ownerDocument.documentElement;
  // Not the class and style of the ancestors: a scrolling grid writes those per frame.
  observer.observe(root, { attributes: true, attributeFilter: ['class', 'style', ...THEME] });
  for (let n = el.parentElement; n && n !== root; n = n.parentElement) observer.observe(n, { attributes: true, attributeFilter: THEME });
  return () => {
    media?.removeEventListener('change', redraw);
    observer.disconnect();
  };
}

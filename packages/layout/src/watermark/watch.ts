// What changes the drawn tile from outside the props: a font that finishes
// loading, another device pixel ratio (zoom, a second screen) and the theme,
// whose colors are baked into a tile with colored text (client only).

const THEME = ['data-salmon-theme', 'data-salmon-color-scheme', 'data-salmon-surface', 'data-theme', 'data-color-scheme'];

/** Calls `redraw` after each such change around `host`; returns the cleanup. */
export function watchEnvironment(host: Element, redraw: () => void): () => void {
  const doc = host.ownerDocument;
  const view = doc.defaultView!;
  const abort = new AbortController();
  const { signal } = abort;

  // Drawing with a web font requests it, so the event also follows the first paint of an unused one.
  doc.fonts?.addEventListener('loadingdone', redraw, { signal });

  const watchDensity = (): void =>
    view.matchMedia?.(`(resolution: ${view.devicePixelRatio}dppx)`).addEventListener(
      'change',
      () => {
        redraw();
        watchDensity();
      },
      { once: true, signal },
    );
  watchDensity();

  view.matchMedia?.('(prefers-color-scheme: dark)').addEventListener('change', redraw, { signal });
  const observer = new MutationObserver(redraw);
  const root = doc.documentElement;
  // Class and style only on the root: an ancestor may write its own on every frame.
  observer.observe(root, { attributes: true, attributeFilter: ['class', 'style', ...THEME] });
  for (let el: Element | null = host; el && el !== root; el = el.parentElement) observer.observe(el, { attributes: true, attributeFilter: THEME });

  return () => {
    abort.abort();
    observer.disconnect();
  };
}

// In-page predicates for `page.waitForFunction`. Embedded demos hydrate on
// demand (components/LazyDemo.tsx: near the viewport or on interaction), so
// a suite that drives demos first opens every demo gate with the
// `salmon-demos:load` window event, then waits until each demo has
// hydrated its server markup (`data-demo-pending` gone). A demo React had
// to render afresh instead of hydrating logs a console error, which the
// suites' console checks fail on.

declare global {
  interface Window {
    __hydrated?: boolean;
  }
}

/** The page and every demo on it hydrated. Polled: it re-sends the load event until the page listens. */
export function demosHydrated(): boolean {
  if (window.__hydrated !== true) return false;
  window.dispatchEvent(new Event('salmon-demos:load'));
  return document.querySelector('[data-demo-pending]') === null;
}

/** `demosHydrated`, and no data request of a grid pending (`data-salmon-pending`). */
export function demosSettled(): boolean {
  if (window.__hydrated !== true) return false;
  window.dispatchEvent(new Event('salmon-demos:load'));
  return document.querySelector('[data-demo-pending], [data-salmon-pending]') === null;
}

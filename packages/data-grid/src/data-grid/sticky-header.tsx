'use client';

// `stickyHeader`: the header follows the page (or a scroll container) while the
// grid scrolls through it, and a second horizontal scrollbar stays at its bottom
// edge while the grid's own is below it. The offset is one custom property on
// the root, written once per frame from the scroll events; no React state. A
// lazy chunk, loaded after mount by sticky-slot.tsx.

import { useLayoutEffect, useRef, useState } from 'react';
import type { DataGridInstance } from './instance.js';
import type { DataGridStickyHeader } from './types.js';

const VAR = '--salmon-data-grid-stick';

export function DataGridStickyLayer({ instance, settings }: { readonly instance: DataGridInstance<unknown>; readonly settings: DataGridStickyHeader }) {
  const barRef = useRef<HTMLDivElement | null>(null);
  const { offset = 0, offsetScrollbar = 0 } = settings;
  const { container } = settings;
  // The element, not the prop: an inline function must not attach the listeners again on every render.
  const [scroller, setScroller] = useState<HTMLElement | null>(null);
  useLayoutEffect(() => {
    setScroller((typeof container === 'function' ? container() : container) ?? null);
  });
  useLayoutEffect(() => {
    const root = instance.root;
    const viewport = instance.getViewport();
    const bar = barRef.current;
    const win = root?.ownerDocument.defaultView;
    if (!root || !viewport || !bar || !win) return;
    let frame = 0;
    let stick = -1;
    const update = (): void => {
      frame = 0;
      const box = viewport.getBoundingClientRect();
      const edge = scroller?.getBoundingClientRect();
      const top = (scroller && edge ? edge.top + scroller.clientTop : 0) + offset;
      const bottom = (scroller && edge ? edge.top + scroller.clientTop + scroller.clientHeight : win.innerHeight) - offsetScrollbar;
      const header = viewport.querySelector<HTMLElement>('.salmon-data-grid-header');
      const next = Math.round(Math.max(0, Math.min(top - box.top, box.height - (header?.offsetHeight ?? 0))));
      const shown = viewport.scrollWidth > viewport.clientWidth + 1 && box.bottom > bottom && box.top < bottom;
      const width = viewport.scrollWidth;
      const rootBox = root.getBoundingClientRect();
      if (next !== stick) {
        stick = next;
        root.style.setProperty(VAR, `${next}px`);
      }
      bar.hidden = !shown;
      if (!shown) return;
      bar.style.insetBlockEnd = `${Math.round(rootBox.bottom - bottom)}px`;
      (bar.firstElementChild as HTMLElement).style.width = `${width}px`;
      if (bar.scrollLeft !== viewport.scrollLeft) bar.scrollLeft = viewport.scrollLeft;
    };
    const schedule = (): void => {
      if (!frame) frame = win.requestAnimationFrame(update);
    };
    const onBar = (): void => {
      if (!bar.hidden && viewport.scrollLeft !== bar.scrollLeft) viewport.scrollLeft = bar.scrollLeft;
    };
    // Capture: scrolling any ancestor moves the grid; `scroll` does not bubble.
    win.addEventListener('scroll', schedule, { capture: true, passive: true });
    win.addEventListener('resize', schedule);
    bar.addEventListener('scroll', onBar, { passive: true });
    const observer = new ResizeObserver(schedule);
    observer.observe(viewport);
    if (scroller) observer.observe(scroller);
    // The columns' total width changes without resizing the viewport.
    const off = instance.layout.subscribe(schedule);
    update();
    return () => {
      win.cancelAnimationFrame(frame);
      win.removeEventListener('scroll', schedule, { capture: true });
      win.removeEventListener('resize', schedule);
      bar.removeEventListener('scroll', onBar);
      observer.disconnect();
      off();
      root.style.removeProperty(VAR);
    };
  }, [instance, scroller, offset, offsetScrollbar]);
  // Pointer users only: the keyboard scrolls the grid itself.
  return (
    <div ref={barRef} className="salmon-data-grid-sticky-scrollbar" aria-hidden="true" tabIndex={-1} hidden>
      <div />
    </div>
  );
}

/** Chunking hub: keeps the static graph in one chunk. Never called. */
export { DataGrid as hub } from './DataGrid.js';

'use client';

// How many tags of `DatePicker selectionMode="multiple"` fit on one line
// (`maxVisibleValues="responsive"`).

import { useLayoutEffect, useRef, useState, type RefObject } from 'react';

interface Fit {
  readonly key: string;
  readonly count: number;
  /** Inline size of every tag and the field on one line, in px; undefined while they all fit. */
  readonly size: number | undefined;
}

/**
 * A new `key` (dates, texts, size) renders every tag (`[data-fit]`) and the
 * "+N" text (`[data-fit-more]`) once, measured before paint; a resize only
 * recomputes from those widths. The server renders every tag.
 *
 * While tags are left out, the element takes `size` as its preferred size,
 * limited by its container: shrunk to the tags shown, it would not see the
 * container grow.
 */
export function useFitCount(ref: RefObject<HTMLElement | null>, total: number, key: string, enabled: boolean): { readonly count: number; readonly measuring: boolean; readonly size: number | undefined } {
  const [state, setState] = useState<Fit | null>(null);
  const widths = useRef<{ readonly key: string; readonly tags: readonly number[]; readonly more: number } | null>(null);
  const measured = state?.key === key;
  useLayoutEffect(() => {
    const el = ref.current;
    if (!enabled || !el) return;
    const fit = (): void => {
      // Hidden (no box): measured when it shows.
      if (!el.clientWidth) return;
      const gap = Number.parseFloat(getComputedStyle(el).columnGap) || 0;
      const sizeOf = (node: Element): number => node.getBoundingClientRect().width + gap;
      if (widths.current?.key !== key) {
        const more = el.querySelector('[data-fit-more]');
        widths.current = { key, tags: Array.from(el.querySelectorAll('[data-fit]'), sizeOf), more: more ? sizeOf(more) : 0 };
      }
      const { tags, more } = widths.current;
      const field = el.querySelector('.salmon-picker__field');
      const typed = field ? sizeOf(field) : 0;
      const room = el.clientWidth + gap - typed;
      let count = 0;
      let used = 0;
      while (count < tags.length) {
        used += tags[count] as number;
        if (used + (count + 1 < total ? more : 0) > room + 0.5) break;
        count++;
      }
      const size = count < total ? Math.ceil(tags.reduce((sum, width) => sum + width, typed) - gap) : undefined;
      setState((prev) => (prev?.key === key && prev.count === count && prev.size === size ? prev : { key, count, size }));
    };
    fit();
    const RO = el.ownerDocument.defaultView?.ResizeObserver;
    if (!RO) return;
    const observer = new RO(fit);
    observer.observe(el);
    // The typed date changes the width of the field.
    const field = el.querySelector('.salmon-picker__field');
    if (field) observer.observe(field);
    return () => observer.disconnect();
  }, [ref, enabled, key, total]);
  const fit = enabled && measured ? state : null;
  return { count: fit ? fit.count : total, measuring: enabled && !fit, size: fit?.size };
}

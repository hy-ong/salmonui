'use client';

// How many tags of `DatePicker selectionMode="multiple"` fit on one line
// (`maxVisibleValues="responsive"`).

import { useLayoutEffect, useRef, useState, type RefObject } from 'react';

interface Fit {
  readonly key: string;
  readonly count: number;
}

/**
 * A new `key` (dates, texts, size) renders every tag (`[data-fit]`) and the
 * "+N" text (`[data-fit-more]`) once, measured before paint; a resize only
 * recomputes from those widths. The server renders every tag.
 */
export function useFitCount(ref: RefObject<HTMLElement | null>, total: number, key: string, enabled: boolean): { readonly count: number; readonly measuring: boolean } {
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
      const room = el.clientWidth + gap - (field ? sizeOf(field) : 0);
      let count = 0;
      let used = 0;
      while (count < tags.length) {
        used += tags[count] as number;
        if (used + (count + 1 < total ? more : 0) > room + 0.5) break;
        count++;
      }
      setState((prev) => (prev?.key === key && prev.count === count ? prev : { key, count }));
    };
    fit();
    const RO = el.ownerDocument.defaultView?.ResizeObserver;
    if (!RO) return;
    const observer = new RO(fit);
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, enabled, key, total]);
  return { count: enabled && measured ? (state as Fit).count : total, measuring: enabled && !measured };
}

'use client';

// The slot of `stickyHeader`: its code (sticky-header.tsx) is a lazy chunk
// loaded after mount, so the server and hydration render nothing.

import { loadOnce } from '@salmonui/core/internal/load-once';
import { useEffect, useState } from 'react';
import type { DataGridInstance } from './instance.js';
import type { DataGridStickyHeader } from './types.js';

type StickyChunk = typeof import('./sticky-header.js');
const load = loadOnce(() => import('./sticky-header.js'));

export function DataGridStickySlot({ instance, sticky }: { readonly instance: DataGridInstance<unknown>; readonly sticky: true | DataGridStickyHeader }) {
  const [chunk, setChunk] = useState<StickyChunk | null>(null);
  useEffect(() => {
    let live = true;
    load().then(
      (c) => {
        if (live) setChunk(c);
      },
      () => undefined,
    );
    return () => {
      live = false;
    };
  }, []);
  return chunk ? <chunk.DataGridStickyLayer instance={instance} settings={sticky === true ? {} : sticky} /> : null;
}

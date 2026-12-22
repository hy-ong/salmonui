'use client';

// ImagePreviewGroup: the images below it (or `items`) share one preview.
// Each Image registers its item; the list is put in document order when the
// preview opens, so conditional and reordered images keep their place.

import { createContext, useLayoutEffect, useMemo, useRef, useState, type ReactElement, type ReactNode } from 'react';
import { useControllableState } from '@salmonui/core/internal/controllable';
import { PreviewHost } from './host.js';
import type { ImageLocaleText } from './text.js';
import type { ImagePreviewGroupOptions, ImagePreviewItem } from './types.js';

interface Entry {
  readonly item: ImagePreviewItem;
  readonly el: Element;
}

/** @internal What an `Image` needs from the group around it. */
export interface ImageGroupValue {
  readonly enabled: boolean;
  readonly fallbackSrc: string | undefined;
  /** Adds a previewable image; returns its removal. */
  readonly register: (id: string, entry: Entry) => () => void;
  readonly open: (id: string) => void;
}

/** @internal */
export const ImageGroupContext = createContext<ImageGroupValue | null>(null);

export interface ImagePreviewGroupProps {
  readonly children?: ReactNode;
  /** The images of the preview (URLs or items) instead of the `Image` children: one thumbnail can open an album. */
  readonly items?: readonly (string | ImagePreviewItem)[] | undefined;
  /** Index of the image shown. */
  readonly current?: number | undefined;
  readonly defaultCurrent?: number | undefined;
  readonly onCurrentChange?: ((current: number) => void) | undefined;
  /** Options of the preview; `false` turns it off for every image of the group. */
  readonly preview?: boolean | ImagePreviewGroupOptions | undefined;
  /** Default `fallbackSrc` of the images. */
  readonly fallbackSrc?: string | undefined;
  readonly localeText?: Partial<ImageLocaleText> | undefined;
}

/** Images that share one preview with previous and next buttons and a counter. Renders no element of its own. */
export function ImagePreviewGroup(props: ImagePreviewGroupProps): ReactElement {
  const { children, items, preview = true, fallbackSrc, localeText } = props;
  const enabled = preview !== false;
  const options: ImagePreviewGroupOptions = typeof preview === 'object' ? preview : {};
  const [current, setCurrent] = useControllableState(props.current, props.defaultCurrent ?? 0, props.onCurrentChange, 'ImagePreviewGroup current');
  const [open, setOpen] = useControllableState<boolean, [{ readonly current: number }]>(options.open, options.defaultOpen ?? false, options.onOpenChange, 'ImagePreviewGroup preview open');

  const entries = useRef(new Map<string, Entry>());
  const [version, setVersion] = useState(0);
  const [registered, setRegistered] = useState<readonly ImagePreviewItem[]>([]);
  const inOrder = (): [string, Entry][] => [...entries.current].sort(([, a], [, b]) => (a.el.compareDocumentPosition(b.el) & 4 /* FOLLOWING */ ? -1 : 1));
  useLayoutEffect(() => {
    if (open && !items) setRegistered(inOrder().map(([, entry]) => entry.item));
  }, [open, items, version]);
  const list = items ? items.map((item) => (typeof item === 'string' ? { src: item } : item)) : registered;

  const show = (id: string): void => {
    const at = items ? list.findIndex((item) => item.src === entries.current.get(id)?.item.src) : inOrder().findIndex(([key]) => key === id);
    const index = Math.max(0, at);
    setCurrent(index);
    setOpen(true, { current: index });
  };
  const latest = useRef(show);
  useLayoutEffect(() => {
    latest.current = show;
  });
  const value = useMemo<ImageGroupValue>(
    () => ({
      enabled,
      fallbackSrc,
      register: (id, entry) => {
        entries.current.set(id, entry);
        setVersion((n) => n + 1);
        return () => {
          entries.current.delete(id);
          setVersion((n) => n + 1);
        };
      },
      open: (id) => latest.current(id),
    }),
    [enabled, fallbackSrc],
  );
  const index = Math.min(Math.max(0, current), list.length - 1);
  return (
    <ImageGroupContext value={value}>
      {children}
      {enabled && open && list.length ? (
        <PreviewHost items={list} current={index} onCurrentChange={setCurrent} onClose={() => setOpen(false, { current: index })} options={options} renderCount={options.renderCount} fallbackSrc={fallbackSrc} localeText={localeText} />
      ) : null}
    </ImageGroupContext>
  );
}

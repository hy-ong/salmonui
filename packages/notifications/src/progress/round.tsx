'use client';

// The parts of a round Progress without its own `size` that depend on the
// diameter: they read the size of `ConfigProvider`, on the server too.

import { use, type HTMLAttributes, type ReactElement, type Ref, type SVGProps } from 'react';
import { ConfigContext } from '@salmonui/core/internal/config';
import { COMPACT, ringOf, SIZES } from './sizes.js';

const useRoundSize = () => use(ConfigContext)?.size ?? 'md';

/** The root element, with `data-size` and `data-compact`. */
export function RoundRoot(props: HTMLAttributes<HTMLDivElement> & { readonly ref?: Ref<HTMLDivElement> | undefined }): ReactElement {
  const size = useRoundSize();
  return <div {...props} data-size={size} data-compact={SIZES[size] <= COMPACT ? '' : undefined} />;
}

/** A circle with a stroke of `thickness` pixels. */
export function RoundCircle({ thickness, ...props }: SVGProps<SVGCircleElement> & { readonly thickness: number }): ReactElement {
  return <circle {...props} {...ringOf(SIZES[useRoundSize()], thickness)} />;
}

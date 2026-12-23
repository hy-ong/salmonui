'use client';

// The root element of a server-renderable component with a `size`: the one client
// module such a component needs to read the size of `ConfigProvider`, so its
// body stays free of context. `data-size` keeps its place among the attributes.

import { createElement, use, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import { ConfigContext } from './config.js';

export interface SizedProps extends HTMLAttributes<HTMLElement> {
  readonly as: 'div' | 'dl' | 'ol' | 'span' | 'table' | 'ul';
  /** The component's own size. `undefined` takes the provider's, then `fallback`; `null` writes no attribute. */
  readonly 'data-size': string | null | undefined;
  readonly fallback?: string | undefined;
  readonly ref?: Ref<unknown> | undefined;
}

export function Sized({ as, fallback, ...rest }: SizedProps): ReactElement {
  const own = rest['data-size'];
  return createElement(as as string, { ...rest, 'data-size': own === undefined ? (use(ConfigContext)?.size ?? fallback) : own });
}

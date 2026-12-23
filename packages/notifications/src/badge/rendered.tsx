'use client';

// The element of a Badge `render` function, with the size of `ConfigProvider`:
// the function runs where the Badge renders, which may be the server.

import { cloneElement, isValidElement, use, type ReactElement, type ReactNode } from 'react';
import { ConfigContext } from '@salmonui/core/internal/config';

export function RenderedBadge({ children }: { readonly children: ReactNode }): ReactNode {
  const size = use(ConfigContext)?.size;
  return size && isValidElement(children) ? cloneElement(children as ReactElement<{ 'data-size'?: string }>, { 'data-size': size }) : children;
}

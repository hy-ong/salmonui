// The custom content of a visualization without data.

import { use, type ReactNode } from 'react';
import { ConfigContext } from '@salmonui/core/internal/config';

/** The component's own `renderEmpty`, else the one of `ConfigProvider`; `undefined` shows the no-data text. Call while rendering. */
export function emptyContent(component: string, own: (() => ReactNode) | undefined): ReactNode {
  if (own) return own() ?? null;
  const content = use(ConfigContext)?.renderEmpty?.(component);
  return content === null || content === false ? undefined : content;
}

'use client';

// The empty state of `ConfigProvider` for a List without its own `empty`: a
// client island, so the list body stays server-renderable. Renders nothing
// without a provider that sets one.

import { use, type ReactElement } from 'react';
import { ConfigContext } from '@salmonui/core/internal/config';

/** @internal `framed`: the list has no frame of its own. */
export function ConfigEmpty({ framed }: { readonly framed?: boolean }): ReactElement | null {
  const content = use(ConfigContext)?.renderEmpty?.('List');
  if (content == null || content === false) return null;
  const band = <div className="salmon-list-empty">{content}</div>;
  return framed ? <div className="salmon-list-frame">{band}</div> : band;
}

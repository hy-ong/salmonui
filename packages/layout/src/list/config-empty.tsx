'use client';

// The empty state of a List without its own `empty`: the one of
// `ConfigProvider`, else an `EmptyState`. A client island, so the list body
// stays server-renderable.

import { use, type ReactElement } from 'react';
import { ConfigContext } from '@salmonui/core/internal/config';
import { EmptyState } from '../empty-state/EmptyState.js';

/** @internal */
export function ConfigEmpty(): ReactElement {
  const content = use(ConfigContext)?.renderEmpty?.('List');
  return <div className="salmon-list-empty">{content == null || content === false ? <EmptyState /> : content}</div>;
}

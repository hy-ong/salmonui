// Search over paths (framework-agnostic): a result is a node, shown as its
// path from the first column.

import { HAS_CHILDREN, type TreeStore } from '@salmonui/core/internal/tree-store';
import { foldText } from '../internal/collection/fold.js';
import type { CascaderEntry } from './use-cascader.js';

export interface CascaderSearchOptions<Item> {
  readonly operator?: 'contains' | 'startsWith' | 'endsWith' | ((path: readonly Item[], text: string) => boolean) | undefined;
  readonly sort?: ((a: readonly Item[], b: readonly Item[], text: string) => number) | undefined;
  readonly matchCase?: boolean | undefined;
  readonly ignoreAccents?: boolean | undefined;
  /** Every level is a result, not only leaves. */
  readonly allLevels: boolean;
  readonly maxResults: number;
}

/** The nodes of the path to `node`, first column first. */
export function pathNodes<Item>(store: TreeStore<CascaderEntry<Item>>, node: number): number[] {
  const out: number[] = [];
  for (let n = node; n >= 0; n = store.model.parent[n] as number) out.unshift(n);
  return out;
}

/** The nodes whose path matches `text`, at most `maxResults`, in data order unless `sort` is set. */
export function searchPaths<Item>(store: TreeStore<CascaderEntry<Item>>, text: string, options: CascaderSearchOptions<Item>): number[] {
  const { operator = 'contains', sort, matchCase, ignoreAccents, allLevels, maxResults } = options;
  const { count, parent, flags, items } = store.model;
  const itemsOf = (node: number): Item[] => pathNodes(store, node).map((n) => (items[n] as CascaderEntry<Item>).item);
  const needle = typeof operator === 'function' ? '' : foldText(text, ignoreAccents === true, matchCase);
  // Named operators match when any label of the path does; pre-order lets a node inherit its parent's result.
  const hit = new Uint8Array(count);
  const out: number[] = [];
  for (let i = 0; i < count; i++) {
    const p = parent[i] as number;
    let match: boolean;
    if (typeof operator === 'function') match = false;
    else {
      match = p >= 0 && hit[p] === 1;
      if (!match) {
        const label = foldText(store.label(i), ignoreAccents === true, matchCase);
        match = operator === 'startsWith' ? label.startsWith(needle) : operator === 'endsWith' ? label.endsWith(needle) : label.includes(needle);
      }
      if (match) hit[i] = 1;
    }
    if (!allLevels && (flags[i] as number) & HAS_CHILDREN) continue;
    if (typeof operator === 'function' ? operator(itemsOf(i), text) : match) out.push(i);
    if (!sort && out.length >= maxResults) break;
  }
  if (sort) {
    const keyed = out.map((node) => ({ node, items: itemsOf(node) }));
    keyed.sort((a, b) => sort(a.items, b.items, text));
    return keyed.slice(0, maxResults).map((k) => k.node);
  }
  return out;
}

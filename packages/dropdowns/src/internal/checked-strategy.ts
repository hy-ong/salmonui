// Which checked nodes a tri-state tree reports as its value (TreeSelect and
// Cascader with checkboxes). Framework-agnostic.
import type { TreeKey, TreeStore } from '@salmonui/core/internal/tree-store';

/** `'child'`: checked nodes without children; `'parent'`: a fully checked branch as its topmost node; `'all'`: every checked node. */
export type CheckedStrategy = 'child' | 'parent' | 'all';

/** Internal: the checked ids of `store` under `strategy`, in tree order. */
export function checkedByStrategy<T>(store: TreeStore<T>, strategy: CheckedStrategy): TreeKey[] {
  const ids = store.checkedIds();
  // Independent checks do not summarize each other.
  if (strategy === 'all' || store.options.checkPropagation === 'none') return ids;
  const { index, parent, childCount } = store.model;
  if (strategy === 'child') return ids.filter((id) => childCount[index.get(id) as number] === 0);
  const checked = new Set(ids);
  return ids.filter((id) => {
    const p = parent[index.get(id) as number] as number;
    return p < 0 || !checked.has(store.model.ids[p] as TreeKey);
  });
}

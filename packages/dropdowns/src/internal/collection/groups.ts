// Groups written in the data (`{ label, options }`) of Select and Combobox,
// flattened into one item list plus a group accessor. Framework-agnostic.

/** Internal. */
export interface ItemGroup<T> {
  readonly label: string;
  readonly options: readonly T[];
}

/** An object with only a `label` and an `options` array: an item that happens to carry `options` has more fields. */
function isItemGroup(item: unknown): item is ItemGroup<unknown> {
  if (typeof item !== 'object' || item === null || !Array.isArray((item as { options?: unknown }).options) || typeof (item as { label?: unknown }).label !== 'string') return false;
  return Object.keys(item).every((key) => key === 'label' || key === 'options' || key === 'key');
}

/** The items of `data`, ungrouped ones first; `groupOf` only when it holds groups. */
export function flattenGroups<T>(data: readonly (T | ItemGroup<T>)[]): { readonly items: readonly T[]; readonly groupOf?: (item: T) => string | undefined } {
  if (!data.some(isItemGroup)) return { items: data as readonly T[] };
  const items = data.filter((item) => !isItemGroup(item)) as T[];
  const groups = new Map<T, string>();
  for (const group of data) {
    if (!isItemGroup(group)) continue;
    for (const item of group.options as readonly T[]) {
      items.push(item);
      groups.set(item, group.label);
    }
  }
  return { items, groupOf: (item) => groups.get(item) };
}

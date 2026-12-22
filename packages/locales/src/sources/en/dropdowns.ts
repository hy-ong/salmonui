// English text of the @salmonui/dropdowns families: the built-in text of the
// components, kept equal to it by `npm run locales:english`.

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'No results found',
  noData: 'No options',
  loading: 'Loading…',
  loadError: 'Request failed',
  retry: 'Retry',
  selectAll: 'Select all',
  deselectAll: 'Deselect all',
  clear: 'Clear',
  removeValue: (label: string): string => `Remove ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `${count} ${plural === 'one' ? 'item' : 'items'} selected`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'No results' : `${count} ${plural === 'one' ? 'result' : 'results'}`),
  limitReached: (max: number): string => `Selection limit of ${max} reached`,
  search: 'Search',
  close: 'Close',
  toggle: 'Show options',
  selectedValues: 'Selected values',
  create: (text: string): string => `Add “${text}”`,
});

export const select = dropdown;

export const combobox = dropdown;

export const treeSelect = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Loading…',
});

export const cascader = treeSelect;

export const listbox = /* @__PURE__ */ Object.freeze({
  noData: 'No items',
  noResults: 'No matches found',
  loading: 'Loading…',
  loadError: 'Failed to load items',
  retry: 'Retry',
  searchLabel: 'Search',
  selectAll: 'Select all',
  resultCount: { zero: 'No results', one: '1 result', other: '{count} results' },
  selectionLimit: { other: 'Selection limit of {max} reached' },
  moved: { other: '{label} moved to position {position} of {count}' },
});

export const mention = /* @__PURE__ */ Object.freeze({
  listLabel: 'Suggestions',
  noResults: 'No results',
  loading: 'Loading…',
  loadError: 'Could not load suggestions',
});

export const transfer = /* @__PURE__ */ Object.freeze({
  sourceList: 'Available',
  targetList: 'Selected',
  moveToTarget: 'Move to selected',
  moveToSource: 'Move to available',
  remove: 'Remove {label}',
  selectAll: 'Select all',
  searchLabel: 'Search',
  noData: 'No items',
  noResults: 'No matches found',
  previousPage: 'Previous page',
  nextPage: 'Next page',
});

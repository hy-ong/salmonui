// Kangri text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'किछ नीं मिलेया',
  noData: 'कोई विकल्प नीं',
  loading: 'लोड होआ दा…',
  loadError: 'मंग पूरी नीं होई सकी',
  retry: 'फिरी कोसत करा',
  selectAll: 'सारे चुणा',
  deselectAll: 'सारेयां दा चुणाव हटा',
  clear: 'साफ करा',
  removeValue: (label: string): string => `हटा: ${label}`,
  selectedCount: (count: number): string => `चुणेयो: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'कोई नतीजा नीं' : `नतीजे: ${count}`),
  limitReached: (max: number): string => `चुणने दी हद पूरी होई गेई: ${max}`,
  search: 'टोळा',
  close: 'बंद करा',
  toggle: 'विकल्प दखा',
  selectedValues: 'चुणेयो मुल्ल',
  create: (text: string): string => `जोड़ा: “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'लोड होआ दा…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'कोई चीज़ नीं',
  noResults: 'किछ मेल नीं खाया',
  loading: 'लोड होआ दा…',
  loadError: 'चीज़ां लोड नीं होई सकियां',
  retry: 'फिरी कोसत करा',
  searchLabel: 'टोळा',
  selectAll: 'सारे चुणा',
  resultCount: { zero: 'कोई नतीजा नीं', other: 'नतीजे: {count}' },
  selectionLimit: { other: 'चुणने दी हद पूरी होई गेई: {max}' },
  moved: { other: '{label}: नौईं जगह {position} / {count}' },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'सुझा',
  noResults: 'कोई नतीजा नीं',
  loading: 'लोड होआ दा…',
  loadError: 'सुझा लोड नीं होई सके',
});

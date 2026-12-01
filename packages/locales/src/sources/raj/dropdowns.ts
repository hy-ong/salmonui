// Rajasthani text of the @salmonui/dropdowns families (Devanagari, Marwari-based
// standard). Rajasthani has no plural forms in CLDR; the functions pick the
// singular noun for exactly 1.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'कोई नतीजो कोनी मिल्यो',
  noData: 'कोई विकल्प कोनी',
  loading: 'लोड हो रह्यो है…',
  loadError: 'अरज पूरी कोनी हुई',
  retry: 'फेरूं कोसिस करो',
  selectAll: 'सगळा चुणो',
  deselectAll: 'सगळां रो चुणाव हटावो',
  clear: 'साफ करो',
  removeValue: (label: string): string => `हटावो: ${label}`,
  selectedCount: (count: number): string => `${count} आइटम ${count === 1 ? 'चुण्योड़ो' : 'चुण्योड़ा'}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'कोई नतीजो कोनी' : `${count} ${count === 1 ? 'नतीजो' : 'नतीजा'}`),
  limitReached: (max: number): string => `चुणाव री हद ${max} पूरी हुई`,
  search: 'हेरो',
  close: 'बंद करो',
  toggle: 'विकल्प दिखावो',
  selectedValues: 'चुण्योड़ा मान',
  create: (text: string): string => `“${text}” जोड़ो`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'लोड हो रह्यो है…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'कोई आइटम कोनी',
  noResults: 'कोई मेळ कोनी मिल्यो',
  loading: 'लोड हो रह्यो है…',
  loadError: 'आइटम लोड कोनी हो सक्या',
  retry: 'फेरूं कोसिस करो',
  searchLabel: 'हेरो',
  selectAll: 'सगळा चुणो',
  resultCount: { zero: 'कोई नतीजो कोनी', other: 'नतीजा: {count}' },
  selectionLimit: { other: 'चुणाव री हद {max} पूरी हुई' },
  moved: { other: '{label} नै {count} मांय सूं जगां {position} पर सरकायो' },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'सुझाव',
  noResults: 'कोई नतीजो कोनी',
  loading: 'लोड हो रह्यो है…',
  loadError: 'सुझाव लोड कोनी हो सक्या',
});

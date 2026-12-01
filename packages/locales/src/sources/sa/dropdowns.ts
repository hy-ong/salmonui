// Sanskrit text of the @salmonui/dropdowns families. The functions choose
// singular, dual or plural by the number itself; the plural texts read as
// "-संख्या: N", which fits every number.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'परिणामा न प्राप्ताः',
  noData: 'विकल्पा न सन्ति',
  loading: 'आनीयते…',
  loadError: 'अनुरोधो विफलः',
  retry: 'पुनः प्रयत्नः',
  selectAll: 'सर्वचयनम्',
  deselectAll: 'सर्वचयननिरसनम्',
  clear: 'मार्जनम्',
  removeValue: (label: string): string => `अपसारणम्: ${label}`,
  selectedCount: (count: number): string => (count === 1 ? 'एकं वस्तु चितम्' : count === 2 ? 'द्वे वस्तुनी चिते' : `${count} वस्तूनि चितानि`),
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'परिणामा न सन्ति' : count === 1 ? 'एकः परिणामः' : count === 2 ? 'द्वौ परिणामौ' : `${count} परिणामाः`),
  limitReached: (max: number): string => `चयनसीमा प्राप्ता: ${max}`,
  search: 'अन्वेषणम्',
  close: 'पिधानम्',
  toggle: 'विकल्पप्रदर्शनम्',
  selectedValues: 'चितमूल्यानि',
  create: (text: string): string => `योजनम्: “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'आनीयते…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'वस्तूनि न सन्ति',
  noResults: 'सदृशं किमपि न प्राप्तम्',
  loading: 'आनीयते…',
  loadError: 'वस्तूनि नानीतानि',
  retry: 'पुनः प्रयत्नः',
  searchLabel: 'अन्वेषणम्',
  selectAll: 'सर्वचयनम्',
  resultCount: { zero: 'परिणामा न सन्ति', other: 'परिणामसंख्या: {count}' },
  selectionLimit: { other: 'चयनसीमा प्राप्ता: {max}' },
  moved: { other: 'स्थानान्तरितम्: {label}; स्थानम् {position} / {count}' },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'प्रस्तावाः',
  noResults: 'परिणामा न सन्ति',
  loading: 'आनीयते…',
  loadError: 'प्रस्तावा नानीताः',
});

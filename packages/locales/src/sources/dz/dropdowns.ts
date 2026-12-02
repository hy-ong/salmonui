// Dzongkha (Tibetan script) text of the @salmonui/dropdowns families.
// Dzongkha has only the plural category other; counted nouns do not change.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'གྲུབ་འབྲས་ མ་ཐོབ',
  noData: 'གདམ་ཁ་ མེད',
  loading: 'ལེན་དོ…',
  loadError: 'ཞུ་བ་ འཐུས་ཤོར་ཞུགས་ཡི',
  retry: 'ལོག་རྩོལ་བསྐྱེད',
  selectAll: 'ཆ་མཉམ་ སེལ་འཐུ',
  deselectAll: 'ཆ་མཉམ་ སེལ་འཐུ་ བཏོན',
  clear: 'བསལ',
  removeValue: (label: string): string => `${label} བཏོན`,
  selectedCount: (count: number): string => `རྣམ་གྲངས་ ${count} སེལ་འཐུ་འབད་ཡི`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'གྲུབ་འབྲས་ མེད' : `གྲུབ་འབྲས་ ${count}`),
  limitReached: (max: number): string => `སེལ་འཐུ་གི་ ཚད་ ${max} ལྷོད་ཡི`,
  search: 'འཚོལ་ཞིབ',
  close: 'ཁ་བསྡམས',
  toggle: 'གདམ་ཁ་ སྟོན',
  selectedValues: 'སེལ་འཐུ་འབད་ཡོད་པའི་ གནས་གོང་ཚུ',
  create: (text: string): string => `“${text}” ཁ་སྐོང`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'ལེན་དོ…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'རྣམ་གྲངས་ མེད',
  noResults: 'མཐུན་མི་ མ་ཐོབ',
  loading: 'ལེན་དོ…',
  loadError: 'རྣམ་གྲངས་ཚུ་ ལེན་མ་ཚུགས',
  retry: 'ལོག་རྩོལ་བསྐྱེད',
  searchLabel: 'འཚོལ་ཞིབ',
  selectAll: 'ཆ་མཉམ་ སེལ་འཐུ',
  resultCount: { zero: 'གྲུབ་འབྲས་ མེད', other: 'གྲུབ་འབྲས་ {count}' },
  selectionLimit: { other: 'སེལ་འཐུ་གི་ ཚད་ {max} ལྷོད་ཡི' },
  moved: { other: '{label} གནས་ས་ {count} ལས་ {position} ལུ་ སྤོ་ཡི' },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'བསམ་འཆར་ཚུ',
  noResults: 'གྲུབ་འབྲས་ མེད',
  loading: 'ལེན་དོ…',
  loadError: 'བསམ་འཆར་ཚུ་ ལེན་མ་ཚུགས',
});

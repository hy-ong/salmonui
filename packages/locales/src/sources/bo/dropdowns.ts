// Standard Tibetan text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'འབྲས་བུ་མ་རྙེད',
  noData: 'འདེམས་ཚན་མེད',
  loading: 'ཕབ་ལེན་བྱེད་བཞིན་པ…',
  loadError: 'རེ་ཞུ་མ་ཐུབ',
  retry: 'ཡང་བསྐྱར་ཚོད་ལྟ',
  selectAll: 'ཡོངས་འདེམས',
  deselectAll: 'ཡོངས་འདེམས་ཕྱིར་འཐེན',
  clear: 'གཙང་སེལ',
  removeValue: (label: string): string => `བསུབ: ${label}`,
  selectedCount: (count: number, _plural: Intl.LDMLPluralRule): string => `རྣམ་གྲངས་${count} བདམས་ཟིན`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, _plural: Intl.LDMLPluralRule): string => (count === 0 ? 'འབྲས་བུ་མེད' : `འབྲས་བུ་${count}`),
  limitReached: (max: number): string => `འདེམས་ཚད་མཐོ་ཤོས་ ${max} ལ་སླེབས་ཟིན`,
  search: 'འཚོལ',
  close: 'ཁ་རྒྱག',
  toggle: 'འདེམས་ཚན་སྟོན',
  selectedValues: 'བདམས་ཟིན་པའི་ཐང་ཚད',
  create: (text: string): string => `ཁ་སྣོན: “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'ཕབ་ལེན་བྱེད་བཞིན་པ…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'རྣམ་གྲངས་མེད',
  noResults: 'མཐུན་པ་མ་རྙེད',
  loading: 'ཕབ་ལེན་བྱེད་བཞིན་པ…',
  loadError: 'རྣམ་གྲངས་ཕབ་ལེན་བྱེད་མ་ཐུབ',
  retry: 'ཡང་བསྐྱར་ཚོད་ལྟ',
  searchLabel: 'འཚོལ',
  selectAll: 'ཡོངས་འདེམས',
  resultCount: { zero: 'འབྲས་བུ་མེད', other: 'འབྲས་བུ་{count}' },
  selectionLimit: { other: 'འདེམས་ཚད་མཐོ་ཤོས་ {max} ལ་སླེབས་ཟིན' },
  moved: { other: 'སྤོས་ཟིན: {label}། གནས་ས་{position} / {count}' },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'བསམ་འཆར',
  noResults: 'འབྲས་བུ་མེད',
  loading: 'ཕབ་ལེན་བྱེད་བཞིན་པ…',
  loadError: 'བསམ་འཆར་ཕབ་ལེན་བྱེད་མ་ཐུབ',
});

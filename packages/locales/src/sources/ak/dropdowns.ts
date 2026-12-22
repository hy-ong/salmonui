// Akan (Twi) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Wɔanhunu hwee',
  noData: 'Biribiara nni hɔ a wobɛpaw',
  loading: 'Ɛreba…',
  loadError: 'Abisadeɛ no anyɛ yie',
  retry: 'Sɔ hwɛ bio',
  selectAll: 'Paw ne nyinaa',
  deselectAll: 'Gyae ne nyinaa paw',
  clear: 'Yi firi mu',
  removeValue: (label: string): string => `Yi ${label} firi hɔ`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `Wɔapaw ${plural === 'one' ? 'adeɛ' : 'nneɛma'} ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Wɔanhunu hwee' : `Wɔahunu ${plural === 'one' ? 'adeɛ' : 'nneɛma'} ${count}`),
  limitReached: (max: number): string => `Woadu dodoɔ a wobɛtumi apaw no ano: ${max}`,
  search: 'Hwehwɛ',
  close: 'To mu',
  toggle: 'Kyerɛ deɛ wobɛtumi apaw',
  selectedValues: 'Deɛ wɔapaw',
  create: (text: string): string => `Fa “${text}” ka ho`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Ɛreba…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Adeɛ biara nni hɔ',
  noResults: 'Hwee nhyia',
  loading: 'Ɛreba…',
  loadError: 'Nneɛma no antumi amma',
  retry: 'Sɔ hwɛ bio',
  searchLabel: 'Hwehwɛ',
  selectAll: 'Paw ne nyinaa',
  resultCount: { zero: 'Wɔanhunu hwee', one: 'Wɔahunu adeɛ {count}', other: 'Wɔahunu nneɛma {count}' },
  selectionLimit: 'Woadu dodoɔ a wobɛtumi apaw no ano: {max}',
  moved: 'Wɔde {label} akɔ gyinabea {position} wɔ {count} mu',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Nsusuiɛ',
  noResults: 'Wɔanhunu hwee',
  loading: 'Ɛreba…',
  loadError: 'Nsusuiɛ no antumi amma',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Deɛ ɛwɔ hɔ',
  targetList: 'Deɛ wɔapaw',
  moveToTarget: 'Fa kɔ deɛ wɔapaw mu',
  moveToSource: 'Fa san kɔ deɛ ɛwɔ hɔ mu',
  remove: 'Yi {label} firi hɔ',
  selectAll: 'Paw ne nyinaa',
  searchLabel: 'Hwehwɛ',
  noData: 'Adeɛ biara nni hɔ',
  noResults: 'Hwee nhyia',
  previousPage: 'Krataafa a atwam',
  nextPage: 'Krataafa a ɛdi hɔ',
});

// Kabyle text of the @salmonui/dropdowns families. Kabyle uses "one" for 0
// and 1; the noun after a number takes the construct state with "n"
// (1 n ugmuḍ, 5 n yigmaḍ).

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Ulac igmaḍ yettwafen',
  noData: 'Ulac tixtiṛiyin',
  loading: 'Asali…',
  loadError: 'Asuter yecceḍ',
  retry: 'Ɛreḍ tikkelt-nniḍen',
  selectAll: 'Fren akk',
  deselectAll: 'Kkes akk afran',
  clear: 'Sfeḍ',
  removeValue: (label: string): string => `Kkes ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => (plural === 'one' ? `${count} n uferdis yettwafren` : `${count} n yiferdisen yettwafernen`),
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Ulac igmaḍ' : plural === 'one' ? `${count} n ugmuḍ` : `${count} n yigmaḍ`),
  limitReached: (max: number): string => `Tewwḍeḍ ɣer tlisa n ufran: ${max}`,
  search: 'Nadi',
  close: 'Mdel',
  toggle: 'Sken tixtiṛiyin',
  selectedValues: 'Azalen yettwafernen',
  create: (text: string): string => `Rnu “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Asali…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Ulac iferdisen',
  noResults: 'Ulac igmaḍ yettwafen',
  loading: 'Asali…',
  loadError: 'Asali n yiferdisen ur yeddi ara',
  retry: 'Ɛreḍ tikkelt-nniḍen',
  searchLabel: 'Nadi',
  selectAll: 'Fren akk',
  resultCount: { zero: 'Ulac igmaḍ', one: '{count} n ugmuḍ', other: '{count} n yigmaḍ' },
  selectionLimit: { one: 'Tewwḍeḍ ɣer tlisa n ufran: {max}', other: 'Tewwḍeḍ ɣer tlisa n ufran: {max}' },
  moved: { one: 'Asmutti: {label}, adeg {position} seg {count}', other: 'Asmutti: {label}, adeg {position} seg {count}' },
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Isumar',
  noResults: 'Ulac igmaḍ',
  loading: 'Asali…',
  loadError: 'Isumar ur d-alin ara',
});

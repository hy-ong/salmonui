// Maltese text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Maltese takes the plural noun for 0 and 2 to 10 (`two`, `few`) and the
// singular for 1 and from 11 on (`one`, `many`, `other`).
const pluralNoun = (plural: Intl.LDMLPluralRule): boolean => plural === 'two' || plural === 'few';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'Ma nstab ebda riżultat',
  noData: 'Ebda għażla',
  loading: 'Qed jitgħabba…',
  loadError: 'It-talba falliet',
  retry: 'Erġa’ pprova',
  selectAll: 'Agħżel kollox',
  deselectAll: 'Neħħi l-għażla kollha',
  clear: 'Battal',
  removeValue: (label: string): string => `Neħħi: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `${count} ${pluralNoun(plural) ? 'elementi' : 'element'} magħżul${pluralNoun(plural) ? 'a' : ''}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'Ebda riżultat' : `${count} ${pluralNoun(plural) ? 'riżultati' : 'riżultat'}`),
  limitReached: (max: number): string => `Intlaħaq il-limitu tal-għażla (${max})`,
  search: 'Fittex',
  close: 'Agħlaq',
  toggle: 'Uri l-għażliet',
  selectedValues: 'Valuri magħżula',
  create: (text: string): string => `Żid “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Qed jitgħabba…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Ebda element',
  noResults: 'Ma nstab xejn',
  loading: 'Qed jitgħabba…',
  loadError: 'L-elementi ma setgħux jitgħabbew',
  retry: 'Erġa’ pprova',
  searchLabel: 'Fittex',
  selectAll: 'Agħżel kollox',
  resultCount: {
    zero: 'Ebda riżultat',
    one: '{count} riżultat',
    two: '{count} riżultati',
    few: '{count} riżultati',
    many: '{count} riżultat',
    other: '{count} riżultat',
  },
  selectionLimit: 'Intlaħaq il-limitu tal-għażla ({max})',
  moved: '{label}: pożizzjoni {position} minn {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Suġġerimenti',
  noResults: 'Ebda riżultat',
  loading: 'Qed jitgħabba…',
  loadError: 'Is-suġġerimenti ma setgħux jitgħabbew',
});

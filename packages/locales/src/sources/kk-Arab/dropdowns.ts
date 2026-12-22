// Kazakh (Arabic script, as written in China) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'ناتيجە تابىلمادى',
  noData: 'وپتسيالار جوق',
  loading: 'جۇكتەلۋدە…',
  loadError: 'سۇراۋ ورىندالمادى',
  retry: 'قايتالاپ كورۋ',
  selectAll: 'بارلىعىن تاڭداۋ',
  deselectAll: 'بارلىعىن تاڭداۋدان الۋ',
  clear: 'تازالاۋ',
  removeValue: (label: string): string => `الىپ تاستاۋ: ${label}`,
  selectedCount: (count: number, _plural: Intl.LDMLPluralRule): string => `${count} ەلەمەنت تاڭدالدى`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, _plural: Intl.LDMLPluralRule): string => (count === 0 ? 'ناتيجە جوق' : `${count} ناتيجە`),
  limitReached: (max: number): string => `تاڭداۋ شەگىنە جەتتى: ${max}`,
  search: 'ىزدەۋ',
  close: 'جابۋ',
  toggle: 'وپتسيالاردى كورسەتۋ',
  selectedValues: 'تاڭدالعان ماندەر',
  create: (text: string): string => `قوسۋ: «${text}»`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'جۇكتەلۋدە…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'ەلەمەنتتەر جوق',
  noResults: 'سايكەستىك تابىلمادى',
  loading: 'جۇكتەلۋدە…',
  loadError: 'ەلەمەنتتەردى جۇكتەۋ مۇمكىن بولمادى',
  retry: 'قايتالاپ كورۋ',
  searchLabel: 'ىزدەۋ',
  selectAll: 'بارلىعىن تاڭداۋ',
  resultCount: '{count} ناتيجە',
  selectionLimit: 'تاڭداۋ شەگىنە جەتتى: {max}',
  moved: '{label} جىلجىتىلدى، جاڭا ورنى: {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'ۇسىنىستار',
  noResults: 'ناتيجە جوق',
  loading: 'جۇكتەلۋدە…',
  loadError: 'ۇسىنىستاردى جۇكتەۋ مۇمكىن بولمادى',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'قولجەتىمدى',
  targetList: 'تاڭدالعان',
  moveToTarget: 'تاڭدالعاندارعا جىلجىتۋ',
  moveToSource: 'قولجەتىمدىلەرگە قايتارۋ',
  remove: 'الىپ تاستاۋ: {label}',
  selectAll: 'بارلىعىن تاڭداۋ',
  searchLabel: 'ىزدەۋ',
  noData: 'ەلەمەنتتەر جوق',
  noResults: 'سايكەستىك تابىلمادى',
  previousPage: 'الدىڭعى بەت',
  nextPage: 'كەلەسى بەت',
});

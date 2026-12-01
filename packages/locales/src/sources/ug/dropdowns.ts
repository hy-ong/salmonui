// Uyghur (Arabic script) text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown = /* @__PURE__ */ Object.freeze({
  noResults: 'ھېچنېمە تېپىلمىدى',
  noData: 'تاللانما يوق',
  loading: 'يۈكلىنىۋاتىدۇ…',
  loadError: 'ئىلتىماس مەغلۇپ بولدى',
  retry: 'قايتا سىناش',
  selectAll: 'ھەممىنى تاللاش',
  deselectAll: 'ھەممىنى تاللىماسلىق',
  clear: 'تازىلاش',
  removeValue: (label: string): string => `چىقىرىۋېتىش: ${label}`,
  selectedCount: (count: number): string => `${count} تۈر تاللاندى`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'نەتىجە يوق' : `${count} نەتىجە`),
  limitReached: (max: number): string => `تاللاش چېكىگە يەتتى: ${max}`,
  search: 'ئىزدەش',
  close: 'تاقاش',
  toggle: 'تاللانمىلارنى كۆرسىتىش',
  selectedValues: 'تاللانغان قىممەتلەر',
  create: (text: string): string => `قوشۇش: «${text}»`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'يۈكلىنىۋاتىدۇ…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'تۈر يوق',
  noResults: 'ماس تۈر تېپىلمىدى',
  loading: 'يۈكلىنىۋاتىدۇ…',
  loadError: 'تۈرلەرنى يۈكلىگىلى بولمىدى',
  retry: 'قايتا سىناش',
  searchLabel: 'ئىزدەش',
  selectAll: 'ھەممىنى تاللاش',
  resultCount: { zero: 'نەتىجە يوق', one: '{count} نەتىجە', other: '{count} نەتىجە' },
  selectionLimit: 'تاللاش چېكىگە يەتتى: {max}',
  moved: '{label}: يېڭى ئورنى {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'تەۋسىيەلەر',
  noResults: 'نەتىجە يوق',
  loading: 'يۈكلىنىۋاتىدۇ…',
  loadError: 'تەۋسىيەلەرنى يۈكلىگىلى بولمىدى',
});

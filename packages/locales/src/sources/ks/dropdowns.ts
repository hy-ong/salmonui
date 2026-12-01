// Kashmiri (Perso-Arabic) text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'کانٛہہ نَتیجہٕ میوٗل نہٕ',
  noData: 'کانٛہہ اِختِیار نہٕ',
  loading: 'لوڈ گژھان…',
  loadError: 'درخواست ناکام',
  retry: 'دوبارٕ کوشش کٔرِو',
  selectAll: 'سٲری ژارِو',
  deselectAll: 'سٲری اِنتِخاب کَڈِو',
  clear: 'صاف کٔرِو',
  removeValue: (label: string): string => `کَڈِو: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => (plural === 'one' ? `ژارنہٕ آو: ${count} چیٖز` : `ژارنہٕ آیہِ: ${count} چیٖزٕ`),
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'کانٛہہ نَتیجہٕ نہٕ' : `${count} نَتیجہٕ`),
  limitReached: (max: number): string => `اِنتِخابٕچ حَد (${max}) پوٗرٕ گٔیہِ`,
  search: 'ژھانٛڈِو',
  close: 'بَنٛد کٔرِو',
  toggle: 'اِختِیار ہاوِو',
  selectedValues: 'ژارنہٕ آمٕژٕ قیٖمتہٕ',
  create: (text: string): string => `“${text}” شٲمِل کٔرِو`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'لوڈ گژھان…',
});

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'کانٛہہ چیٖز نہٕ',
  noResults: 'کانٛہہ مِلان چیٖز میوٗل نہٕ',
  loading: 'لوڈ گژھان…',
  loadError: 'چیٖزٕ ہیٚکہِ نہٕ لوڈ گٔژھِتھ',
  retry: 'دوبارٕ کوشش کٔرِو',
  searchLabel: 'ژھانٛڈِو',
  selectAll: 'سٲری ژارِو',
  resultCount: { zero: 'کانٛہہ نَتیجہٕ نہٕ', one: '{count} نَتیجہٕ', other: '{count} نَتیجہٕ' },
  selectionLimit: 'اِنتِخابٕچ حَد ({max}) پوٗرٕ گٔیہِ',
  moved: '{label}: نٔو جاے {position}، کُل {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'تجویٖزٕ',
  noResults: 'کانٛہہ نَتیجہٕ نہٕ',
  loading: 'لوڈ گژھان…',
  loadError: 'تجویٖزٕ ہیٚکہِ نہٕ لوڈ گٔژھِتھ',
});

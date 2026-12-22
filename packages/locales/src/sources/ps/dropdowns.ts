// Pashto text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'هېڅ پایله ونه موندل شوه',
  noData: 'هېڅ غوراوی نشته',
  loading: 'بارېږي…',
  loadError: 'غوښتنه ناکامه شوه',
  retry: 'بیا هڅه کول',
  selectAll: 'ټول ټاکل',
  deselectAll: 'د ټولو ټاکنه لرې کول',
  clear: 'پاکول',
  removeValue: (label: string): string => `لرې کول: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => (plural === 'one' ? `${count} توکی ټاکل شوی` : `${count} توکي ټاکل شوي`),
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'هېڅ پایله نشته' : `${count} ${plural === 'one' ? 'پایله' : 'پایلې'}`),
  limitReached: (max: number): string => `د ټاکلو وروستی حد ${max} دی او پوره شوی دی`,
  search: 'لټون',
  close: 'بندول',
  toggle: 'غوراوي ښودل',
  selectedValues: 'ټاکل شوي ارزښتونه',
  create: (text: string): string => `زیاتول: «${text}»`,
});

export const select = dropdown;

export const combobox = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'بارېږي…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'هېڅ توکی نشته',
  noResults: 'هېڅ پایله ونه موندل شوه',
  loading: 'بارېږي…',
  loadError: 'د توکو بارول ناکام شول',
  retry: 'بیا هڅه کول',
  searchLabel: 'لټون',
  selectAll: 'ټول ټاکل',
  resultCount: { zero: 'هېڅ پایله نشته', one: '{count} پایله', other: '{count} پایلې' },
  selectionLimit: 'د ټاکلو وروستی حد {max} دی او پوره شوی دی',
  moved: '{label}: نوی ځای {position} له {count} څخه',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'وړاندیزونه',
  noResults: 'هېڅ پایله نشته',
  loading: 'بارېږي…',
  loadError: 'وړاندیزونه ونه شول بارېدلی',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'شته',
  targetList: 'ټاکل شوي',
  moveToTarget: 'ټاکل شویو ته لېږدول',
  moveToSource: 'شته توکو ته بېرته لېږدول',
  remove: 'لرې کول: {label}',
  selectAll: 'ټول ټاکل',
  searchLabel: 'لټون',
  noData: 'هېڅ توکی نشته',
  noResults: 'هېڅ پایله ونه موندل شوه',
  previousPage: 'مخکینی مخ',
  nextPage: 'بل مخ',
});

// Burmese text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'ရလဒ် ရှာမတွေ့ပါ',
  noData: 'ရွေးစရာ မရှိပါ',
  loading: 'ဖွင့်နေသည်…',
  loadError: 'တောင်းဆိုမှု မအောင်မြင်ပါ',
  retry: 'ထပ်စမ်းရန်',
  selectAll: 'အားလုံး ရွေးရန်',
  deselectAll: 'အားလုံး မရွေးတော့ရန်',
  clear: 'ရှင်းရန်',
  removeValue: (label: string): string => `ဖယ်ရှားရန်: ${label}`,
  selectedCount: (count: number): string => `${count} ခု ရွေးထားသည်`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'ရလဒ် မရှိပါ' : `ရလဒ် ${count} ခု`),
  limitReached: (max: number): string => `ရွေးချယ်နိုင်သည့် ကန့်သတ်ချက် ${max} ခု ပြည့်ပါပြီ`,
  search: 'ရှာရန်',
  close: 'ပိတ်ရန်',
  toggle: 'ရွေးစရာများ ပြရန်',
  selectedValues: 'ရွေးထားသော တန်ဖိုးများ',
  create: (text: string): string => `“${text}” ကို ထည့်ရန်`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'ဖွင့်နေသည်…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'မည်သည့်အရာမျှ မရှိပါ',
  noResults: 'ကိုက်ညီမှု ရှာမတွေ့ပါ',
  loading: 'ဖွင့်နေသည်…',
  loadError: 'စာရင်းကို ဖွင့်၍မရပါ',
  retry: 'ထပ်စမ်းရန်',
  searchLabel: 'ရှာရန်',
  selectAll: 'အားလုံး ရွေးရန်',
  resultCount: { zero: 'ရလဒ် မရှိပါ', other: 'ရလဒ် {count} ခု' },
  selectionLimit: 'ရွေးချယ်နိုင်သည့် ကန့်သတ်ချက် {max} ခု ပြည့်ပါပြီ',
  moved: '{label} ကို {count} ခုအနက် နေရာ {position} သို့ ရွှေ့ပြီးပါပြီ',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'အကြံပြုချက်များ',
  noResults: 'ရလဒ် မရှိပါ',
  loading: 'ဖွင့်နေသည်…',
  loadError: 'အကြံပြုချက်များကို ဖွင့်၍မရပါ',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'ရနိုင်သော',
  targetList: 'ရွေးထားသော',
  moveToTarget: 'ရွေးထားသည့်စာရင်းသို့ ရွှေ့ရန်',
  moveToSource: 'ရနိုင်သည့်စာရင်းသို့ ပြန်ရွှေ့ရန်',
  remove: 'ဖယ်ရှားရန်: {label}',
  selectAll: 'အားလုံး ရွေးရန်',
  searchLabel: 'ရှာရန်',
  noData: 'မည်သည့်အရာမျှ မရှိပါ',
  noResults: 'ကိုက်ညီမှု ရှာမတွေ့ပါ',
  previousPage: 'ယခင်စာမျက်နှာ',
  nextPage: 'နောက်စာမျက်နှာ',
});

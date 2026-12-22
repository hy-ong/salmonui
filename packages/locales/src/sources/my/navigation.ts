// Burmese text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'စာမျက်နှာ လမ်းညွှန်',
  firstPage: 'ပထမစာမျက်နှာ',
  previousPage: 'ယခင်စာမျက်နှာ',
  nextPage: 'နောက်စာမျက်နှာ',
  lastPage: 'နောက်ဆုံးစာမျက်နှာ',
  previousPages: 'ယခင်စာမျက်နှာများ',
  nextPages: 'နောက်စာမျက်နှာများ',
  pageButton: 'စာမျက်နှာ {page}',
  pageLabel: '',
  pagerInfo: 'စာမျက်နှာ {pageCount} မျက်နှာအနက် {page}',
  pagerInfoUnknown: 'စာမျက်နှာ {page}',
  pagerItems: '({count} ခု)',
  pageSize: 'တစ်မျက်နှာလျှင် ပြသမည့် အရေအတွက်',
  allItems: 'အားလုံး',
  goToPage: 'စာမျက်နှာသို့ သွားရန်',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'လမ်းကြောင်းပြ',
  ellipsis: 'ဝှက်ထားသော လမ်းကြောင်းများ ပြရန်',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'ဆလိုက်ပြကွက်',
  slide: 'ဆလိုက်',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}၊ ${total} ခုအနက် ${index}` : `${total} ခုအနက် ${index}`),
  previous: 'ယခင်ဆလိုက်',
  next: 'နောက်ဆလိုက်',
  play: 'အလိုအလျောက် ဆလိုက်ပြသမှု စတင်ရန်',
  pause: 'အလိုအလျောက် ဆလိုက်ပြသမှု ရပ်ရန်',
  indicators: 'ပြသမည့် ဆလိုက် ရွေးရန်',
  indicator: (index: number, _total: number, label?: string): string => (label ? `ဆလိုက် ${index}: ${label}` : `ဆလိုက် ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'ဘေးဘား',
  toggle: 'ဘေးဘား ပြရန် သို့မဟုတ် ဝှက်ရန်',
  collapse: 'ဘေးဘား ခေါက်ရန်',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'မဖြည့်လည်းရသည်',
  invalid: 'အမှား',
  completed: 'ပြီးပါပြီ',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'တဘ်များကို နောက်သို့ လှိမ့်ရန်',
  scrollForward: 'တဘ်များကို ရှေ့သို့ လှိမ့်ရန်',
  moreTabs: 'နောက်ထပ် တဘ်များ',
  close: 'ပိတ်ရန်',
  addTab: 'တဘ် ထည့်ရန်',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'နောက်ထပ်',
  scrollBack: 'နောက်သို့ လှိမ့်ရန်',
  scrollForward: 'ရှေ့သို့ လှိမ့်ရန်',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'ဖွင့်နေသည်…',
  loadError: 'ဖွင့်၍မရပါ',
  retry: 'ထပ်စမ်းရန်',
  rename: 'အမည်ပြောင်းရန်: {label}',
  moved: { '=1': '{label} ကို ရွှေ့ပြီးပါပြီ', other: '{count} ခုကို ရွှေ့ပြီးပါပြီ' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'ပင်မ',
});

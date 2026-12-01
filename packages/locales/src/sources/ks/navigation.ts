// Kashmiri (Perso-Arabic) text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'صَفہٕ',
  firstPage: 'گۄڈنیُک صَفہٕ',
  previousPage: 'پٔتِم صَفہٕ',
  nextPage: 'یِنہٕ وول صَفہٕ',
  lastPage: 'آخری صَفہٕ',
  previousPages: 'پٔتِمۍ صَفہٕ',
  nextPages: 'یِنہٕ والۍ صَفہٕ',
  pageButton: 'صَفہٕ {page}',
  pageLabel: '',
  pagerInfo: 'صَفہٕ {page}، کُل {pageCount}',
  pagerInfoUnknown: 'صَفہٕ {page}',
  pagerItems: { one: '({count} چیٖز)', other: '({count} چیٖزٕ)' },
  pageSize: 'فی صَفہٕ چیٖزٕ',
  allItems: 'سٲری',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'صَفٕچ وَتھ',
  ellipsis: 'ژھُپمٕتۍ حِصہٕ ہاوِو',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'کیروسیل',
  slide: 'سلایڈ',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}، ${index} / ${total}` : `${index} / ${total}`),
  previous: 'پٔتِم سلایڈ',
  next: 'یِنہٕ وول سلایڈ',
  play: 'خودکار سلایڈ شو شروٗع کٔرِو',
  pause: 'خودکار سلایڈ شو رُکٲوِو',
  indicators: 'ہاونہٕ خٲطرٕ سلایڈ ژارِو',
  indicator: (index: number, _total: number, label?: string): string => (label ? `سلایڈ ${index}: ${label}` : `سلایڈ ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'سایڈ بار',
  toggle: 'سایڈ بار ہاوِو یا ژھُپٲوِو',
  collapse: 'سایڈ بار سَمیٹِو',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'اِختِیٲری',
  invalid: 'غَلطی',
  completed: 'مُکمَل',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'ٹیبہٕ پَتہٕ کُن سکرول کٔرِو',
  scrollForward: 'ٹیبہٕ برۄنٛہہ کُن سکرول کٔرِو',
  moreTabs: 'بیٚیہِ ٹیبہٕ',
  close: 'بَنٛد کٔرِو',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'بیٚیہِ',
  scrollBack: 'پَتہٕ کُن سکرول کٔرِو',
  scrollForward: 'برۄنٛہہ کُن سکرول کٔرِو',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'لوڈ گژھان…',
  loadError: 'لوڈ گَو نہٕ',
  retry: 'دوبارٕ کوشش کٔرِو',
  rename: 'ناو بَدلٲوِو: {label}',
  moved: { '=1': 'ہِلاونہٕ آو: {label}', one: '{count} چیٖز ہِلاونہٕ آو', other: '{count} چیٖزٕ ہِلاونہٕ آیہِ' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'خاص',
});

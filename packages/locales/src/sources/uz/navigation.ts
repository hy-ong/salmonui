// Uzbek (Latin) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Sahifalash',
  firstPage: 'Birinchi sahifa',
  previousPage: 'Oldingi sahifa',
  nextPage: 'Keyingi sahifa',
  lastPage: 'Oxirgi sahifa',
  previousPages: 'Oldingi sahifalar',
  nextPages: 'Keyingi sahifalar',
  pageButton: 'Sahifa {page}',
  pageLabel: '',
  pagerInfo: 'Sahifa {page} / {pageCount}',
  pagerInfoUnknown: 'Sahifa {page}',
  pagerItems: '({count} ta element)',
  pageSize: 'Sahifadagi elementlar',
  allItems: 'Hammasi',
  goToPage: 'Sahifaga oʻtish',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Navigatsiya yoʻli',
  ellipsis: 'Yashirin boʻlimlarni koʻrsatish',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'karusel',
  slide: 'slayd',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'Oldingi slayd',
  next: 'Keyingi slayd',
  play: 'Avtomatik namoyishni boshlash',
  pause: 'Avtomatik namoyishni toʻxtatish',
  indicators: 'Koʻrsatiladigan slaydni tanlang',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Slayd ${index}: ${label}` : `Slayd ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Yon panel',
  toggle: 'Yon panelni ochish yoki yopish',
  collapse: 'Yon panelni yigʻish',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Ixtiyoriy',
  invalid: 'Xato',
  completed: 'Bajarildi',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Varaqlarni orqaga aylantirish',
  scrollForward: 'Varaqlarni oldinga aylantirish',
  moreTabs: 'Boshqa varaqlar',
  close: 'Yopish',
  addTab: 'Varaq qoʻshish',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Yana',
  scrollBack: 'Orqaga aylantirish',
  scrollForward: 'Oldinga aylantirish',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Yuklanmoqda…',
  loadError: 'Yuklab boʻlmadi',
  retry: 'Qayta urinish',
  rename: 'Nomini oʻzgartirish: {label}',
  moved: { '=1': 'Koʻchirildi: {label}', one: '{count} ta element koʻchirildi', other: '{count} ta element koʻchirildi' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Asosiy',
});

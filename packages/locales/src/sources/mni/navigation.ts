// Manipuri (Meitei, Bengali script) text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'লমায়শিং',
  firstPage: 'অহানবা লমায়',
  previousPage: 'মমাংগী লমায়',
  nextPage: 'মথংগী লমায়',
  lastPage: 'অরোইবা লমায়',
  previousPages: 'মমাংগী লমায়শিং',
  nextPages: 'মথংগী লমায়শিং',
  pageButton: 'লমায় {page}',
  pageLabel: '',
  pagerInfo: 'লমায় {page}/{pageCount}',
  pagerInfoUnknown: 'লমায় {page}',
  pagerItems: '(পোৎ {count})',
  pageSize: 'লমায় অমদা পোৎ',
  allItems: 'পুম্নমক',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'ব্রেডক্রাম্ব',
  ellipsis: 'লোৎলবা ব্রেডক্রাম্বশিং উৎপা',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'কেরোসেল',
  slide: 'স্লাইড',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index}/${total}` : `${index}/${total}`),
  previous: 'মমাংগী স্লাইড',
  next: 'মথংগী স্লাইড',
  play: 'মশা মথন্তা স্লাইড উৎপা হৌবা',
  pause: 'মশা মথন্তা স্লাইড উৎপা লেপহনবা',
  indicators: 'উৎনবা স্লাইড খনবা',
  indicator: (index: number, _total: number, label?: string): string => (label ? `স্লাইড ${index}: ${label}` : `স্লাইড ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'সাইডবার',
  toggle: 'সাইডবার উৎপা নত্রগা লোৎপা',
  collapse: 'সাইডবার খুমজিনবা',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'মথৌ তাদবা',
  invalid: 'অশোয়বা',
  completed: 'লোইখ্রে',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'টেবশিং মমাংগী শরুক্তা স্ক্রোল তৌবা',
  scrollForward: 'টেবশিং মথংগী শরুক্তা স্ক্রোল তৌবা',
  moreTabs: 'অহেনবা টেব',
  close: 'থিংজিনবা',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'অহেনবা',
  scrollBack: 'মমাংগী শরুক্তা স্ক্রোল তৌবা',
  scrollForward: 'মথংগী শরুক্তা স্ক্রোল তৌবা',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'লোড তৌরি…',
  loadError: 'লোড তৌবা ঙম্লমদে',
  retry: 'অমুক হন্না হোৎনবা',
  rename: 'মমিং হোংদোকপা: {label}',
  moved: { '=1': '{label} লেংখ্রে', other: 'লেংখ্রবা পোৎ: {label}' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'মরু ওইবা',
});

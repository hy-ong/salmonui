// Punjabi (Gurmukhi) text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'ਸਫ਼ਾਬੰਦੀ',
  firstPage: 'ਪਹਿਲਾ ਸਫ਼ਾ',
  previousPage: 'ਪਿਛਲਾ ਸਫ਼ਾ',
  nextPage: 'ਅਗਲਾ ਸਫ਼ਾ',
  lastPage: 'ਆਖਰੀ ਸਫ਼ਾ',
  previousPages: 'ਪਿਛਲੇ ਸਫ਼ੇ',
  nextPages: 'ਅਗਲੇ ਸਫ਼ੇ',
  pageButton: 'ਸਫ਼ਾ {page}',
  pageLabel: '',
  pagerInfo: 'ਸਫ਼ਾ: {pageCount} ਵਿੱਚੋਂ {page}',
  pagerInfoUnknown: 'ਸਫ਼ਾ {page}',
  pagerItems: { one: '({count} ਆਈਟਮ)', other: '({count} ਆਈਟਮਾਂ)' },
  pageSize: 'ਪ੍ਰਤੀ ਸਫ਼ਾ ਆਈਟਮਾਂ',
  allItems: 'ਸਭ',
  goToPage: 'ਸਫ਼ੇ ’ਤੇ ਜਾਓ',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'ਨੈਵੀਗੇਸ਼ਨ ਮਾਰਗ',
  ellipsis: 'ਮਾਰਗ ਦੇ ਲੁਕੇ ਹੋਏ ਹਿੱਸੇ ਦਿਖਾਓ',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'ਕੈਰੋਸਲ',
  slide: 'ਸਲਾਈਡ',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${total} ਵਿੱਚੋਂ ${index}` : `${total} ਵਿੱਚੋਂ ${index}`),
  previous: 'ਪਿਛਲੀ ਸਲਾਈਡ',
  next: 'ਅਗਲੀ ਸਲਾਈਡ',
  play: 'ਆਟੋਮੈਟਿਕ ਸਲਾਈਡ ਸ਼ੋਅ ਸ਼ੁਰੂ ਕਰੋ',
  pause: 'ਆਟੋਮੈਟਿਕ ਸਲਾਈਡ ਸ਼ੋਅ ਰੋਕੋ',
  indicators: 'ਦਿਖਾਉਣ ਲਈ ਸਲਾਈਡ ਚੁਣੋ',
  indicator: (index: number, _total: number, label?: string): string => (label ? `ਸਲਾਈਡ ${index}: ${label}` : `ਸਲਾਈਡ ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'ਸਾਈਡਬਾਰ',
  toggle: 'ਸਾਈਡਬਾਰ ਦਿਖਾਓ ਜਾਂ ਲੁਕਾਓ',
  collapse: 'ਸਾਈਡਬਾਰ ਸਮੇਟੋ',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'ਵਿਕਲਪਿਕ',
  invalid: 'ਗਲਤੀ',
  completed: 'ਪੂਰਾ ਹੋਇਆ',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'ਟੈਬਾਂ ਨੂੰ ਪਿੱਛੇ ਸਕ੍ਰੋਲ ਕਰੋ',
  scrollForward: 'ਟੈਬਾਂ ਨੂੰ ਅੱਗੇ ਸਕ੍ਰੋਲ ਕਰੋ',
  moreTabs: 'ਹੋਰ ਟੈਬਾਂ',
  close: 'ਬੰਦ ਕਰੋ',
  addTab: 'ਟੈਬ ਸ਼ਾਮਲ ਕਰੋ',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'ਹੋਰ',
  scrollBack: 'ਪਿੱਛੇ ਸਕ੍ਰੋਲ ਕਰੋ',
  scrollForward: 'ਅੱਗੇ ਸਕ੍ਰੋਲ ਕਰੋ',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ…',
  loadError: 'ਲੋਡ ਨਹੀਂ ਹੋ ਸਕਿਆ',
  retry: 'ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ',
  rename: 'ਨਾਂ ਬਦਲੋ: {label}',
  moved: { '=1': 'ਹਿਲਾਇਆ ਗਿਆ: {label}', one: '{count} ਆਈਟਮ ਹਿਲਾਈ ਗਈ', other: '{count} ਆਈਟਮਾਂ ਹਿਲਾਈਆਂ ਗਈਆਂ' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'ਮੁੱਖ ਮੀਨੂ',
});

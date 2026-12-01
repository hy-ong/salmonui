// Cebuano text of the @salmonui/navigation families. The pager has its own
// plural formatter (no "=1").
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Pagpanid',
  firstPage: 'Unang panid',
  previousPage: 'Miaging panid',
  nextPage: 'Sunod nga panid',
  lastPage: 'Kataposang panid',
  previousPages: 'Miaging mga panid',
  nextPages: 'Sunod nga mga panid',
  pageButton: 'Panid {page}',
  pageLabel: '',
  pagerInfo: '{page} sa {pageCount} ka panid',
  pagerInfoUnknown: 'Panid {page}',
  pagerItems: '({count} ka butang)',
  pageSize: 'Butang kada panid',
  allItems: 'Tanan',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Agianan sa nabigasyon',
  ellipsis: 'Ipakita ang natago nga mga bahin sa agianan',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'carousel',
  slide: 'slide',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} sa ${total}` : `${index} sa ${total}`),
  previous: 'Miaging slide',
  next: 'Sunod nga slide',
  play: 'Sugdi ang awtomatikong pagpakita sa mga slide',
  pause: 'Hunonga ang awtomatikong pagpakita sa mga slide',
  indicators: 'Pilia ang slide nga ipakita',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Slide ${index}: ${label}` : `Slide ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Kilid nga panel',
  toggle: 'Ipakita o itago ang kilid nga panel',
  collapse: 'Itiklop ang kilid nga panel',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Opsyonal',
  invalid: 'Sayop',
  completed: 'Nahuman',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'I-scroll pabalik ang mga tab',
  scrollForward: 'I-scroll paabante ang mga tab',
  moreTabs: 'Dugang nga mga tab',
  close: 'Isira',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Dugang pa',
  scrollBack: 'I-scroll pabalik',
  scrollForward: 'I-scroll paabante',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Nagkarga…',
  loadError: 'Napakyas ang pag-load',
  retry: 'Sulayi pag-usab',
  rename: 'Ilisi ang ngalan sa {label}',
  moved: { '=1': 'Gibalhin ang {label}', one: 'Gibalhin ang {count} ka butang', other: 'Gibalhin ang {count} ka butang' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Panguna',
});

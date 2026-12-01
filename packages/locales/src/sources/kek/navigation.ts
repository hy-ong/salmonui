// Q'eqchi' text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Perel',
  firstPage: "Xb'een perel",
  previousPage: "Perel xnume'",
  nextPage: 'Jun chik perel',
  lastPage: 'Xraqik perel',
  previousPages: "Perel xnume'eb'",
  nextPages: 'Jalan chik perel',
  pageButton: 'Perel {page}',
  pageLabel: '',
  pagerInfo: '{page} / {pageCount} perel',
  pagerInfoUnknown: 'Perel {page}',
  pagerItems: "({count} k'aru)",
  pageSize: "K'aru sa' jun perel",
  allItems: 'Chixjunil',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: "B'e",
  ellipsis: "K'utb'esi li muqmu b'e",
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'sutsut jalam u',
  slide: 'jalam u',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: "Jalam u xnume'",
  next: 'Jun chik jalam u',
  play: "Tikib' xk'utb'esinkil xjunes",
  pause: "Xaqab' xk'utb'esinkil xjunes",
  indicators: "Sik' ru li jalam u",
  indicator: (index: number, _total: number, label?: string): string => (label ? `Jalam u ${index}: ${label}` : `Jalam u ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: "Tasal chixk'atq",
  toggle: "K'utb'esi malaj muq li tasal chixk'atq",
  collapse: "Tz'apb' li tasal chixk'atq",
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: "Ink'a' tento",
  invalid: "Ink'a' us",
  completed: "Xraqe'",
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Eeksi li tasal chi rix',
  scrollForward: 'Eeksi li tasal chi ru',
  moreTabs: "K'iila chik tasal",
  close: "Tz'apb'",
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: "K'iila chik",
  scrollBack: 'Eeksi chi rix',
  scrollForward: 'Eeksi chi ru',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: "Yook xk'amb'al…",
  loadError: "Ink'a' xk'ame'",
  retry: "Yal wi' chik",
  rename: "Jal xk'ab'a' {label}",
  moved: { '=1': 'Xeek {label}', other: "Xeek {count} k'aru" },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Nimla menu',
});

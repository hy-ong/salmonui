// Kinyarwanda text of the @salmonui/navigation families. Kinyarwanda has
// only the plural form "other"; the pager has its own formatter (no "=1"), so
// its counts read "label: number".

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Impapuro',
  firstPage: 'Urupapuro rwa mbere',
  previousPage: 'Urupapuro rubanza',
  nextPage: 'Urupapuro rukurikira',
  lastPage: 'Urupapuro rwa nyuma',
  previousPages: 'Impapuro zibanza',
  nextPages: 'Impapuro zikurikira',
  pageButton: 'Urupapuro {page}',
  pageLabel: '',
  pagerInfo: 'Urupapuro {page} kuri {pageCount}',
  pagerInfoUnknown: 'Urupapuro {page}',
  pagerItems: { other: '(ibintu: {count})' },
  pageSize: 'Ibintu kuri buri rupapuro',
  allItems: 'Byose',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Inzira',
  ellipsis: "Erekana ibice by'inzira bihishe",
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'amashusho asimburana',
  slide: 'ishusho',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} kuri ${total}` : `${index} kuri ${total}`),
  previous: 'Ishusho ibanza',
  next: 'Ishusho ikurikira',
  play: 'Tangira kwerekana amashusho mu buryo bwikora',
  pause: 'Hagarika kwerekana amashusho mu buryo bwikora',
  indicators: 'Hitamo ishusho yo kwerekana',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Ishusho ${index}: ${label}` : `Ishusho ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Uruhande',
  toggle: 'Erekana cyangwa uhishe uruhande',
  collapse: 'Hina uruhande',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Si ngombwa',
  invalid: 'Ikosa',
  completed: 'Byarangiye',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Jya inyuma mu bice',
  scrollForward: 'Jya imbere mu bice',
  moreTabs: 'Ibindi bice',
  close: 'Funga',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Ibindi',
  scrollBack: 'Jya inyuma',
  scrollForward: 'Jya imbere',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Birimo gupakirwa…',
  loadError: 'Gupakira byanze',
  retry: 'Ongera ugerageze',
  rename: 'Hindura izina rya {label}',
  moved: { '=1': 'Byimuwe: {label}', other: 'Ibintu byimuwe: {count}' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Urutonde nyamukuru',
});

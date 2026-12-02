// Greenlandic (Kalaallisut) text of the @salmonui/navigation families. Counts
// follow the noun ("allattukkat 5"), so no suffix follows a placeholder.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Quppernerit',
  firstPage: 'Qupperneq siulleq',
  previousPage: 'Qupperneq siuliani',
  nextPage: 'Qupperneq tulleq',
  lastPage: 'Qupperneq kingulleq',
  previousPages: 'Quppernerit siuliani',
  nextPages: 'Quppernerit tulliit',
  pageButton: 'Qupperneq {page}',
  pageLabel: '',
  pagerInfo: 'Qupperneq {page} / {pageCount}',
  pagerInfoUnknown: 'Qupperneq {page}',
  pagerItems: { one: '(allattugaq {count})', other: '(allattukkat {count})' },
  pageSize: 'Allattukkat quppernermut ataatsimut',
  allItems: 'Tamarmik',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Sumiiffik',
  ellipsis: 'Aqqutip ilai isertorsimasut takutikkit',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'kaaviaartitsivik',
  slide: 'assiliaq',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'Assiliaq siuliani',
  next: 'Assiliaq tulleq',
  play: 'Nammineerluni takutitsineq aallartiguk',
  pause: 'Nammineerluni takutitsineq unitsiguk',
  indicators: 'Assiliaq takutitassaq toqqaruk',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Assiliaq ${index}: ${label}` : `Assiliaq ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Saniatigut immikkoortoq',
  toggle: 'Saniatigut immikkoortoq takutiguk/isertoruk',
  collapse: 'Saniatigut immikkoortoq matuguk',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Pisariaqanngilaq',
  invalid: 'Kukkuneq',
  completed: 'Naammassivoq',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Qupperneraat utimut nuukkit',
  scrollForward: 'Qupperneraat siumut nuukkit',
  moreTabs: 'Qupperneraat allat',
  close: 'Matuguk',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Allat',
  scrollBack: 'Utimut nuuguk',
  scrollForward: 'Siumut nuuguk',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Aaneqarpoq…',
  loadError: 'Aaneqarsinnaanngilaq',
  retry: 'Misileqqiguk',
  rename: 'Ateq allanngortiguk: {label}',
  moved: { one: 'Nuunneqarpoq: {label}', other: 'Nuunneqarput: {label}' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Pingaarneq',
});

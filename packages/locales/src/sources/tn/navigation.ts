// Tswana text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Go tsamaya mo ditsebeng',
  firstPage: 'Tsebe ya ntlha',
  previousPage: 'Tsebe e e fetileng',
  nextPage: 'Tsebe e e latelang',
  lastPage: 'Tsebe ya bofelo',
  previousPages: 'Ditsebe tse di fetileng',
  nextPages: 'Ditsebe tse di latelang',
  pageButton: 'Tsebe {page}',
  pageLabel: '',
  pagerInfo: '{page} mo ditsebeng di le {pageCount}',
  pagerInfoUnknown: 'Tsebe {page}',
  pagerItems: { one: '(selo se le 1)', other: '(dilo di le {count})' },
  pageSize: 'Dilo mo tsebeng nngwe le nngwe',
  allItems: 'Tsotlhe',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Tsela ya ditsebe',
  ellipsis: 'Bontsha dikarolo tse di fitlhilweng tsa tsela',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'pontsho ya ditshwantsho',
  slide: 'setshwantsho',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} mo go ${total}` : `${index} mo go ${total}`),
  previous: 'Setshwantsho se se fetileng',
  next: 'Setshwantsho se se latelang',
  play: 'Simolola pontsho ya ditshwantsho e e itsamaisang',
  pause: 'Emisa pontsho ya ditshwantsho e e itsamaisang',
  indicators: 'Tlhopha setshwantsho se se tla bontshiwang',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Setshwantsho ${index}: ${label}` : `Setshwantsho ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Phanele ya fa thoko',
  toggle: 'Bontsha kgotsa fitlha phanele ya fa thoko',
  collapse: 'Phutha phanele ya fa thoko',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Ka boikgethelo',
  invalid: 'Phoso',
  completed: 'E weditswe',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Phutholola dithebe go ya morago',
  scrollForward: 'Phutholola dithebe go ya pele',
  moreTabs: 'Dithebe tse dingwe',
  close: 'Tswala',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Tse dingwe',
  scrollBack: 'Phutholola go ya morago',
  scrollForward: 'Phutholola go ya pele',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Go a laisiwa…',
  loadError: 'Go laisa go paletswe',
  retry: 'Leka gape',
  rename: 'Fetola leina: {label}',
  moved: { one: 'E sutisitswe: {label}', other: 'Dilo di le {count} di sutisitswe' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Lenaane le legolo',
});

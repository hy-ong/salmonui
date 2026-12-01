// Southern Sotho (South African orthography) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Ho tsamaya maqepheng',
  firstPage: 'Leqephe la pele',
  previousPage: 'Leqephe le fetileng',
  nextPage: 'Leqephe le latelang',
  lastPage: 'Leqephe la ho qetela',
  previousPages: 'Maqephe a fetileng',
  nextPages: 'Maqephe a latelang',
  pageButton: 'Leqephe {page}',
  pageLabel: '',
  pagerInfo: '{page} ho maqephe a {pageCount}',
  pagerInfoUnknown: 'Leqephe {page}',
  pagerItems: { one: '(ntho e le 1)', other: '(dintho tse {count})' },
  pageSize: 'Dintho leqepheng ka leng',
  allItems: 'Tsohle',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Tsela ya maqephe',
  ellipsis: 'Bontsha dikarolo tse patilweng tsa tsela',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'pontsho ya ditshwantsho',
  slide: 'setshwantsho',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} ho ${total}` : `${index} ho ${total}`),
  previous: 'Setshwantsho se fetileng',
  next: 'Setshwantsho se latelang',
  play: 'Qala pontsho ya ditshwantsho e itsamaisang',
  pause: 'Emisa pontsho ya ditshwantsho e itsamaisang',
  indicators: 'Kgetha setshwantsho se tla bontshwa',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Setshwantsho ${index}: ${label}` : `Setshwantsho ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Phanele ya lehlakore',
  toggle: 'Bontsha kapa pata phanele ya lehlakore',
  collapse: 'Phutha phanele ya lehlakore',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Ka boikgethelo',
  invalid: 'Phoso',
  completed: 'E phethilwe',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Phuthulla dithebe ho ya morao',
  scrollForward: 'Phuthulla dithebe ho ya pele',
  moreTabs: 'Dithebe tse ding',
  close: 'Kwala',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Tse ding',
  scrollBack: 'Phuthulla ho ya morao',
  scrollForward: 'Phuthulla ho ya pele',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'E ntse e lata…',
  loadError: 'Ho lata ho hlolehile',
  retry: 'Leka hape',
  rename: 'Fetola lebitso: {label}',
  moved: { one: 'E sutisitswe: {label}', other: 'Dintho tse {count} di sutisitswe' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Menyu e ka sehloohong',
});

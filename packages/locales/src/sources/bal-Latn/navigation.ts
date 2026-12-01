// Balochi (Latin script) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Ták bandi',
  firstPage: 'Awali ták',
  previousPage: 'Gwastagén ták',
  nextPage: 'Démay ták',
  lastPage: 'Áheri ták',
  previousPages: 'Gwastagén ták',
  nextPages: 'Démay ták',
  pageButton: 'Ták {page}',
  pageLabel: '',
  pagerInfo: '{page} ach {pageCount} ták',
  pagerInfoUnknown: 'Ták {page}',
  pagerItems: '({count} chiz)',
  pageSize: 'Har tákay chiz',
  allItems: 'Sajjahén',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Ráhay neshán',
  ellipsis: 'Chérén ráhay neshánán pésh dár',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'sláid pésh dárók',
  slide: 'sláid',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} ach ${total}` : `${index} ach ${total}`),
  previous: 'Gwastagén sláid',
  next: 'Démay sláid',
  play: 'Wati wáhá sláid pésh dáragá bongéj kan',
  pause: 'Wati wáhá sláid pésh dáragá óshtár',
  indicators: 'Pésh dáragay hátirá sláidé gechén kan',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Sláid ${index}: ${label}` : `Sláid ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Kashay pénal',
  toggle: 'Kashay pénalá pésh dár yá chér kan',
  collapse: 'Kashay pénalá bandh kan',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Wati wáhag',
  invalid: 'Radi',
  completed: 'Halás',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Tabán padá ber',
  scrollForward: 'Tabán démá ber',
  moreTabs: 'Gésh tab',
  close: 'Bandh kanag',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Gésh',
  scrollBack: 'Padá jágá ber',
  scrollForward: 'Démá jágá ber',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Bár bayagá ent…',
  loadError: 'Bár nabut',
  retry: 'Padá kosh kanag',
  rename: 'Námá badal kanag: {label}',
  moved: { one: 'Jág badal but: {label}', other: '{count} chizay jág badal but' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Mazanén',
});

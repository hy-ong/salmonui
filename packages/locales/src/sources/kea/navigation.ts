// Kabuverdianu (ALUPEC) text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Paginason',
  firstPage: 'Purmeru pájina',
  previousPage: 'Pájina anterior',
  nextPage: 'Prósimu pájina',
  lastPage: 'Últimu pájina',
  previousPages: 'Pájinas anterior',
  nextPages: 'Prósimu pájinas',
  pageButton: 'Pájina {page}',
  pageLabel: '',
  pagerInfo: 'Pájina {page} di {pageCount}',
  pagerInfoUnknown: 'Pájina {page}',
  pagerItems: '({count} elementu)',
  pageSize: 'Elementu pa pájina',
  allItems: 'Tudu',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Kaminhu di navegason',
  ellipsis: 'Mostra nível skondidu',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'karosel',
  slide: 'diapozitivu',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} di ${total}` : `${index} di ${total}`),
  previous: 'Diapozitivu anterior',
  next: 'Prósimu diapozitivu',
  play: 'Kumesa aprezentason automátiku',
  pause: 'Para aprezentason automátiku',
  indicators: 'Skodji diapozitivu pa mostra',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Diapozitivu ${index}: ${label}` : `Diapozitivu ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Painel lateral',
  toggle: 'Mostra o skondi painel lateral',
  collapse: 'Fitxa painel lateral',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Opsional',
  invalid: 'Eru',
  completed: 'Kabadu',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Rola abas pa tras',
  scrollForward: 'Rola abas pa frenti',
  moreTabs: 'Más aba',
  close: 'Fitxa',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Más',
  scrollBack: 'Rola pa tras',
  scrollForward: 'Rola pa frenti',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Ta karga…',
  loadError: 'Ka da pa karga',
  retry: 'Torna tenta',
  rename: 'Muda nomi di {label}',
  moved: { '=1': '{label} mudadu', other: '{count} elementu mudadu' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Prinsipal',
});

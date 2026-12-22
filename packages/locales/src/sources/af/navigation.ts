// Afrikaans text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Paginering',
  firstPage: 'Eerste bladsy',
  previousPage: 'Vorige bladsy',
  nextPage: 'Volgende bladsy',
  lastPage: 'Laaste bladsy',
  previousPages: 'Vorige bladsye',
  nextPages: 'Volgende bladsye',
  pageButton: 'Bladsy {page}',
  pageLabel: '',
  pagerInfo: 'Bladsy {page} van {pageCount}',
  pagerInfoUnknown: 'Bladsy {page}',
  pagerItems: { one: '({count} item)', other: '({count} items)' },
  pageSize: 'Items per bladsy',
  allItems: 'Alles',
  goToPage: 'Gaan na bladsy',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Navigasiepad',
  ellipsis: 'Wys versteekte navigasieskakels',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'karrousel',
  slide: 'skyfie',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} van ${total}` : `${index} van ${total}`),
  previous: 'Vorige skyfie',
  next: 'Volgende skyfie',
  play: 'Begin outomatiese skyfievertoning',
  pause: 'Stop outomatiese skyfievertoning',
  indicators: 'Kies skyfie om te wys',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Skyfie ${index}: ${label}` : `Skyfie ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Sybalk',
  toggle: 'Wys of versteek sybalk',
  collapse: 'Vou sybalk in',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Opsioneel',
  invalid: 'Fout',
  completed: 'Voltooi',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Rol oortjies terug',
  scrollForward: 'Rol oortjies vorentoe',
  moreTabs: 'Meer oortjies',
  close: 'Maak toe',
  addTab: 'Voeg oortjie by',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Meer',
  scrollBack: 'Rol terug',
  scrollForward: 'Rol vorentoe',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Laai tans…',
  loadError: 'Kon nie laai nie',
  retry: 'Probeer weer',
  rename: 'Hernoem {label}',
  moved: { one: '{label} geskuif', other: '{count} items geskuif' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Hoofkieslys',
});

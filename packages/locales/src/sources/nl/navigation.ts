// nl text of the @salmonui/navigation families (see ../nl.ts).

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Paginering',
  firstPage: 'Eerste pagina',
  previousPage: 'Vorige pagina',
  nextPage: 'Volgende pagina',
  lastPage: 'Laatste pagina',
  previousPages: 'Vorige pagina’s',
  nextPages: 'Volgende pagina’s',
  pageButton: 'Pagina {page}',
  pageLabel: '',
  pagerInfo: 'Pagina {page} van {pageCount}',
  pagerInfoUnknown: 'Pagina {page}',
  pagerItems: { one: '({count} item)', other: '({count} items)' },
  pageSize: 'Items per pagina',
  allItems: 'Alle',
  goToPage: 'Naar pagina',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Kruimelpad',
  ellipsis: 'Verborgen onderdelen van kruimelpad weergeven',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'carrousel',
  slide: 'dia',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} van ${total}` : `${index} van ${total}`),
  previous: 'Vorige dia',
  next: 'Volgende dia',
  play: 'Automatische diavoorstelling starten',
  pause: 'Automatische diavoorstelling stoppen',
  indicators: 'Dia kiezen om weer te geven',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Dia ${index}: ${label}` : `Dia ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Zijbalk',
  toggle: 'Zijbalk in- of uitklappen',
  collapse: 'Zijbalk inklappen',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Optioneel',
  invalid: 'Fout',
  completed: 'Voltooid',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Tabbladen terugschuiven',
  scrollForward: 'Tabbladen vooruitschuiven',
  moreTabs: 'Meer tabbladen',
  close: 'Sluiten',
  addTab: 'Tabblad toevoegen',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Meer',
  scrollBack: 'Terugschuiven',
  scrollForward: 'Vooruitschuiven',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Laden…',
  loadError: 'Laden mislukt',
  retry: 'Opnieuw proberen',
  rename: 'Naam wijzigen: {label}',
  moved: { '=1': 'Verplaatst: {label}', one: '{count} item verplaatst', other: '{count} items verplaatst' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Hoofdmenu',
});

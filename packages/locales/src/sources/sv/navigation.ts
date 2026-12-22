// sv text of the @salmonui/navigation families (see ../sv.ts).

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Sidnumrering',
  firstPage: 'Första sidan',
  previousPage: 'Föregående sida',
  nextPage: 'Nästa sida',
  lastPage: 'Sista sidan',
  previousPages: 'Föregående sidor',
  nextPages: 'Nästa sidor',
  pageButton: 'Sida {page}',
  pageLabel: '',
  pagerInfo: 'Sida {page} av {pageCount}',
  pagerInfoUnknown: 'Sida {page}',
  pagerItems: '({count} objekt)',
  pageSize: 'Objekt per sida',
  allItems: 'Alla',
  goToPage: 'Gå till sida',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Synlig sökväg',
  ellipsis: 'Visa dolda delar av sökvägen',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'karusell',
  slide: 'bild',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} av ${total}` : `${index} av ${total}`),
  previous: 'Föregående bild',
  next: 'Nästa bild',
  play: 'Starta automatiskt bildspel',
  pause: 'Stoppa automatiskt bildspel',
  indicators: 'Välj bild att visa',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Bild ${index}: ${label}` : `Bild ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Sidofält',
  toggle: 'Visa eller dölj sidofältet',
  collapse: 'Fäll ihop sidofältet',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Valfritt',
  invalid: 'Fel',
  completed: 'Slutfört',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Rulla flikar bakåt',
  scrollForward: 'Rulla flikar framåt',
  moreTabs: 'Fler flikar',
  close: 'Stäng',
  addTab: 'Lägg till flik',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Mer',
  scrollBack: 'Rulla bakåt',
  scrollForward: 'Rulla framåt',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Läser in…',
  loadError: 'Det gick inte att läsa in',
  retry: 'Försök igen',
  rename: 'Byt namn på {label}',
  moved: { '=1': 'Objekt flyttat: {label}', one: '{count} objekt har flyttats', other: '{count} objekt har flyttats' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Huvudmeny',
});

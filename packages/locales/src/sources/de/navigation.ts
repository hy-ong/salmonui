// de text of the @salmonui/navigation families (see ../de.ts).

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Seitennavigation',
  firstPage: 'Erste Seite',
  previousPage: 'Vorherige Seite',
  nextPage: 'Nächste Seite',
  lastPage: 'Letzte Seite',
  previousPages: 'Vorherige Seiten',
  nextPages: 'Nächste Seiten',
  pageButton: 'Seite {page}',
  pageLabel: '',
  pagerInfo: 'Seite {page} von {pageCount}',
  pagerInfoUnknown: 'Seite {page}',
  pagerItems: { one: '({count} Element)', other: '({count} Elemente)' },
  pageSize: 'Elemente pro Seite',
  allItems: 'Alle',
  goToPage: 'Gehe zu Seite',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Navigationspfad',
  ellipsis: 'Ausgeblendete Pfadelemente anzeigen',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'Karussell',
  slide: 'Folie',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} von ${total}` : `${index} von ${total}`),
  previous: 'Vorherige Folie',
  next: 'Nächste Folie',
  play: 'Automatische Wiedergabe starten',
  pause: 'Automatische Wiedergabe anhalten',
  indicators: 'Anzuzeigende Folie auswählen',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Folie ${index}: ${label}` : `Folie ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Seitenleiste',
  toggle: 'Seitenleiste ein-/ausblenden',
  collapse: 'Seitenleiste einklappen',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Optional',
  invalid: 'Fehler',
  completed: 'Abgeschlossen',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Registerkarten zurückscrollen',
  scrollForward: 'Registerkarten weiterscrollen',
  moreTabs: 'Weitere Registerkarten',
  close: 'Schließen',
  addTab: 'Registerkarte hinzufügen',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Mehr',
  scrollBack: 'Zurückscrollen',
  scrollForward: 'Weiterscrollen',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Wird geladen…',
  loadError: 'Laden fehlgeschlagen',
  retry: 'Erneut versuchen',
  rename: '{label} umbenennen',
  moved: { one: 'Verschoben: {label}', other: '{count} Elemente verschoben' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Hauptmenü',
});

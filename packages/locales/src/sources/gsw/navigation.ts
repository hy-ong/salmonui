// Swiss German text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Siitenavigation',
  firstPage: 'Erschti Siite',
  previousPage: 'Vorigi Siite',
  nextPage: 'Nöchschti Siite',
  lastPage: 'Letschti Siite',
  previousPages: 'Früecheri Siite',
  nextPages: 'Spöteri Siite',
  pageButton: 'Siite {page}',
  pageLabel: '',
  pagerInfo: 'Siite {page} vo {pageCount}',
  pagerInfoUnknown: 'Siite {page}',
  pagerItems: { one: '(1 Iitrag)', other: '({count} Iiträg)' },
  pageSize: 'Iiträg pro Siite',
  allItems: 'Alli',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Navigationspfad',
  ellipsis: 'Versteckti Pfadteil aazeige',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'Karussell',
  slide: 'Folie',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} vo ${total}` : `${index} vo ${total}`),
  previous: 'Vorigi Folie',
  next: 'Nöchschti Folie',
  play: 'Automatischi Diashow starte',
  pause: 'Automatischi Diashow stoppe',
  indicators: 'Folie zum Aazeige uuswääle',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Folie ${index}: ${label}` : `Folie ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Siiteliischte',
  toggle: 'Siiteliischte ii- oder uusblände',
  collapse: 'Siiteliischte zueklappe',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Freiwillig',
  invalid: 'Fähler',
  completed: 'Abgschlosse',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Registercharte zrugg scrolle',
  scrollForward: 'Registercharte füre scrolle',
  moreTabs: 'Wiiteri Registercharte',
  close: 'Schliesse',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Meh',
  scrollBack: 'Zrugg scrolle',
  scrollForward: 'Füre scrolle',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Am Lade…',
  loadError: 'Lade fählgschlage',
  retry: 'Nomal probiere',
  rename: '{label} umbenänne',
  moved: { '=1': '{label} verschobe', one: '{count} Iitrag verschobe', other: '{count} Iiträg verschobe' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Hauptmenü',
});

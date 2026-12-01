// Low German text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Sieden',
  firstPage: 'Eerste Siet',
  previousPage: 'Vörige Siet',
  nextPage: 'Neegste Siet',
  lastPage: 'Leste Siet',
  previousPages: 'Vörige Sieden',
  nextPages: 'Neegste Sieden',
  pageButton: 'Siet {page}',
  pageLabel: '',
  pagerInfo: 'Siet {page} vun {pageCount}',
  pagerInfoUnknown: 'Siet {page}',
  pagerItems: '(Elementen: {count})',
  pageSize: 'Elementen per Siet',
  allItems: 'All',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Brotkrömels',
  ellipsis: 'Verborgen Stopen wiesen',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'Karussell',
  slide: 'Bild',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} vun ${total}` : `${index} vun ${total}`),
  previous: 'Vörig Bild',
  next: 'Neegst Bild',
  play: 'Bildershow automaatsch starten',
  pause: 'Bildershow anhollen',
  indicators: 'Bild to’n Wiesen utwählen',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Bild ${index}: ${label}` : `Bild ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Siedenliest',
  toggle: 'Siedenliest wiesen oder verbargen',
  collapse: 'Siedenliest inklappen',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Nich nödig',
  invalid: 'Fehler',
  completed: 'Fardig',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Reiters torüch rullen',
  scrollForward: 'Reiters vörut rullen',
  moreTabs: 'Mehr Reiters',
  close: 'Tomaken',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Mehr',
  scrollBack: 'Torüch rullen',
  scrollForward: 'Vörut rullen',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Warrt laadt…',
  loadError: 'Laden hett nich klappt',
  retry: 'Nochmaal versöken',
  rename: 'Ümnömen: {label}',
  // Without Low German plural rules every count uses `other`; `=1` names the one item.
  moved: { '=1': '{label}: verschoven', other: 'Verschoven Elementen: {count}' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Hööftmenü',
});

// Slovenian text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Oštevilčenje strani',
  firstPage: 'Prva stran',
  previousPage: 'Prejšnja stran',
  nextPage: 'Naslednja stran',
  lastPage: 'Zadnja stran',
  previousPages: 'Prejšnje strani',
  nextPages: 'Naslednje strani',
  pageButton: 'Stran {page}',
  pageLabel: '',
  pagerInfo: 'Stran {page} od {pageCount}',
  pagerInfoUnknown: 'Stran {page}',
  pagerItems: { one: '({count} element)', two: '({count} elementa)', few: '({count} elementi)', other: '({count} elementov)' },
  pageSize: 'Število elementov na stran',
  allItems: 'Vsi',
  goToPage: 'Skoči na stran',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Navigacijska pot',
  ellipsis: 'Pokaži skrite dele poti',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'vrtiljak',
  slide: 'diapozitiv',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} od ${total}` : `${index} od ${total}`),
  previous: 'Prejšnji diapozitiv',
  next: 'Naslednji diapozitiv',
  play: 'Začni samodejno predvajanje diapozitivov',
  pause: 'Ustavi samodejno predvajanje diapozitivov',
  indicators: 'Izbira diapozitiva za prikaz',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Diapozitiv ${index}: ${label}` : `Diapozitiv ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Stranska vrstica',
  toggle: 'Preklopi stransko vrstico',
  collapse: 'Strni stransko vrstico',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Neobvezno',
  invalid: 'Napaka',
  completed: 'Dokončano',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Pomakni zavihke nazaj',
  scrollForward: 'Pomakni zavihke naprej',
  moreTabs: 'Več zavihkov',
  close: 'Zapri',
  addTab: 'Dodaj zavihek',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Več',
  scrollBack: 'Pomakni nazaj',
  scrollForward: 'Pomakni naprej',
});

// `{label}` is the number of items when several move: `=1` names the item, the others count.
export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Nalaganje …',
  loadError: 'Nalaganje ni uspelo',
  retry: 'Poskusi znova',
  rename: 'Preimenuj: {label}',
  moved: {
    '=1': 'Premaknjeno: {label}',
    one: 'Premaknjen {count} element',
    two: 'Premaknjena {count} elementa',
    few: 'Premaknjeni {count} elementi',
    other: 'Premaknjenih {count} elementov',
  },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Glavni meni',
});

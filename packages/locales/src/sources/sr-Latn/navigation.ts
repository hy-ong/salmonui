// Serbian (Latin, Ekavian) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Kretanje kroz stranice',
  firstPage: 'Prva stranica',
  previousPage: 'Prethodna stranica',
  nextPage: 'Sledeća stranica',
  lastPage: 'Poslednja stranica',
  previousPages: 'Prethodne stranice',
  nextPages: 'Sledeće stranice',
  pageButton: 'Stranica {page}',
  pageLabel: '',
  pagerInfo: 'Stranica {page} od {pageCount}',
  pagerInfoUnknown: 'Stranica {page}',
  pagerItems: { one: '({count} stavka)', few: '({count} stavke)', other: '({count} stavki)' },
  pageSize: 'Stavki po stranici',
  allItems: 'Sve',
  goToPage: 'Pređi na stranicu',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Putanja',
  ellipsis: 'Prikaži skrivene delove putanje',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'karusel',
  slide: 'slajd',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} od ${total}` : `${index} od ${total}`),
  previous: 'Prethodni slajd',
  next: 'Sledeći slajd',
  play: 'Pokreni automatsko smenjivanje slajdova',
  pause: 'Zaustavi automatsko smenjivanje slajdova',
  indicators: 'Izbor slajda za prikaz',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Slajd ${index}: ${label}` : `Slajd ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Bočna traka',
  toggle: 'Prikaži ili sakrij bočnu traku',
  collapse: 'Skupi bočnu traku',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Opciono',
  invalid: 'Greška',
  completed: 'Završeno',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Pomeri kartice unazad',
  scrollForward: 'Pomeri kartice unapred',
  moreTabs: 'Još kartica',
  close: 'Zatvori',
  addTab: 'Dodaj karticu',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Još',
  scrollBack: 'Pomeri unazad',
  scrollForward: 'Pomeri unapred',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Učitavanje…',
  loadError: 'Učitavanje nije uspelo',
  retry: 'Pokušaj ponovo',
  rename: 'Preimenuj: {label}',
  moved: {
    '=1': 'Premešteno: {label}',
    one: 'Premeštena je {count} stavka',
    few: 'Premeštene su {count} stavke',
    other: 'Premešteno je {count} stavki',
  },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Glavni meni',
});

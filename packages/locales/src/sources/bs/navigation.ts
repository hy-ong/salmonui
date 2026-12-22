// Bosnian text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Navigacija po stranicama',
  firstPage: 'Prva stranica',
  previousPage: 'Prethodna stranica',
  nextPage: 'Sljedeća stranica',
  lastPage: 'Posljednja stranica',
  previousPages: 'Prethodne stranice',
  nextPages: 'Sljedeće stranice',
  pageButton: 'Stranica {page}',
  pageLabel: '',
  pagerInfo: 'Stranica {page} od {pageCount}',
  pagerInfoUnknown: 'Stranica {page}',
  pagerItems: { one: '({count} stavka)', few: '({count} stavke)', other: '({count} stavki)' },
  pageSize: 'Stavki po stranici',
  allItems: 'Sve',
  goToPage: 'Idi na stranicu',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Navigacijska putanja',
  ellipsis: 'Prikaži skrivene dijelove putanje',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'karusel',
  slide: 'slajd',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} od ${total}` : `${index} od ${total}`),
  previous: 'Prethodni slajd',
  next: 'Sljedeći slajd',
  play: 'Pokreni automatsku projekciju slajdova',
  pause: 'Zaustavi automatsku projekciju slajdova',
  indicators: 'Odaberi slajd za prikaz',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Slajd ${index}: ${label}` : `Slajd ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Bočna traka',
  toggle: 'Prikaži ili sakrij bočnu traku',
  collapse: 'Sažmi bočnu traku',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Opcionalno',
  invalid: 'Greška',
  completed: 'Završeno',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Pomjeri kartice unazad',
  scrollForward: 'Pomjeri kartice unaprijed',
  moreTabs: 'Više kartica',
  close: 'Zatvori',
  addTab: 'Dodaj karticu',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Više',
  scrollBack: 'Pomjeri unazad',
  scrollForward: 'Pomjeri unaprijed',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Učitavanje…',
  loadError: 'Učitavanje nije uspjelo',
  retry: 'Pokušaj ponovo',
  rename: 'Preimenuj: {label}',
  moved: {
    '=1': 'Pomjereno: {label}',
    one: 'Pomjerena je {count} stavka',
    few: 'Pomjerene su {count} stavke',
    other: 'Pomjereno je {count} stavki',
  },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Glavni meni',
});

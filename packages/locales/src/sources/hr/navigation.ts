// Croatian text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Numeriranje stranica',
  firstPage: 'Prva stranica',
  previousPage: 'Prethodna stranica',
  nextPage: 'Sljedeća stranica',
  lastPage: 'Posljednja stranica',
  previousPages: 'Prethodne stranice',
  nextPages: 'Sljedeće stranice',
  pageButton: '{page}. stranica',
  pageLabel: '',
  pagerInfo: 'Stranica {page} od {pageCount}',
  pagerInfoUnknown: '{page}. stranica',
  pagerItems: { one: '({count} stavka)', few: '({count} stavke)', other: '({count} stavki)' },
  pageSize: 'Broj stavki po stranici',
  allItems: 'Sve',
  goToPage: 'Idi na stranicu',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Navigacijski put',
  ellipsis: 'Prikaži skrivene razine navigacijskog puta',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'vrtuljak',
  slide: 'slajd',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} od ${total}` : `${index} od ${total}`),
  previous: 'Prethodni slajd',
  next: 'Sljedeći slajd',
  play: 'Pokreni automatsku izmjenu slajdova',
  pause: 'Zaustavi automatsku izmjenu slajdova',
  indicators: 'Odaberi slajd za prikaz',
  indicator: (index: number, _total: number, label?: string): string => (label ? `${index}. slajd: ${label}` : `${index}. slajd`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Bočna traka',
  toggle: 'Prikaži ili sakrij bočnu traku',
  collapse: 'Sažmi bočnu traku',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Neobavezno',
  invalid: 'Pogreška',
  completed: 'Dovršeno',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Pomakni kartice unatrag',
  scrollForward: 'Pomakni kartice unaprijed',
  moreTabs: 'Više kartica',
  close: 'Zatvori',
  addTab: 'Dodaj karticu',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Više',
  scrollBack: 'Pomakni unatrag',
  scrollForward: 'Pomakni unaprijed',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Učitavanje…',
  loadError: 'Učitavanje nije uspjelo',
  retry: 'Pokušaj ponovno',
  rename: 'Preimenuj: {label}',
  moved: { '=1': 'Premješteno: {label}', one: 'Premještena je {count} stavka', few: 'Premještene su {count} stavke', other: 'Premješteno je {count} stavki' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Glavni izbornik',
});

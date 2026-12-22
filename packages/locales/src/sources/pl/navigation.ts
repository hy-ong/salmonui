// pl text of the @salmonui/navigation families (see ../pl.ts).

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Nawigacja po stronach',
  firstPage: 'Pierwsza strona',
  previousPage: 'Poprzednia strona',
  nextPage: 'Następna strona',
  lastPage: 'Ostatnia strona',
  previousPages: 'Poprzednie strony',
  nextPages: 'Następne strony',
  pageButton: 'Strona {page}',
  pageLabel: '',
  pagerInfo: 'Strona {page} z {pageCount}',
  pagerInfoUnknown: 'Strona {page}',
  pagerItems: { one: '({count} element)', few: '({count} elementy)', many: '({count} elementów)', other: '({count} elementu)' },
  pageSize: 'Liczba elementów na stronie',
  allItems: 'Wszystkie',
  goToPage: 'Przejdź do strony',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Ścieżka nawigacji',
  ellipsis: 'Pokaż ukryte elementy ścieżki',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'karuzela',
  slide: 'slajd',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} z ${total}` : `${index} z ${total}`),
  previous: 'Poprzedni slajd',
  next: 'Następny slajd',
  play: 'Uruchom automatyczny pokaz slajdów',
  pause: 'Zatrzymaj automatyczny pokaz slajdów',
  indicators: 'Wybór slajdu',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Slajd ${index}: ${label}` : `Slajd ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Panel boczny',
  toggle: 'Pokaż lub ukryj panel boczny',
  collapse: 'Zwiń panel boczny',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Opcjonalnie',
  invalid: 'Błąd',
  completed: 'Ukończono',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Przewiń karty wstecz',
  scrollForward: 'Przewiń karty do przodu',
  moreTabs: 'Więcej kart',
  close: 'Zamknij',
  addTab: 'Dodaj kartę',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Więcej',
  scrollBack: 'Przewiń wstecz',
  scrollForward: 'Przewiń do przodu',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Ładowanie…',
  loadError: 'Nie udało się załadować',
  retry: 'Spróbuj ponownie',
  rename: 'Zmień nazwę: {label}',
  moved: { '=1': 'Przeniesiono: {label}', one: 'Przeniesiono {count} element', few: 'Przeniesiono {count} elementy', many: 'Przeniesiono {count} elementów', other: 'Przeniesiono {count} elementu' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Menu główne',
});

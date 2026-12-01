// Silesian text of the @salmonui/navigation families (Ślabikŏrz spelling).

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Strōnowanie',
  firstPage: 'Piyrszŏ strōna',
  previousPage: 'Piyrwyjszŏ strōna',
  nextPage: 'Nastympnŏ strōna',
  lastPage: 'Ôstatniŏ strōna',
  previousPages: 'Piyrwyjsze strōny',
  nextPages: 'Nastympne strōny',
  pageButton: 'Strōna {page}',
  pageLabel: '',
  pagerInfo: 'Strōna {page} z {pageCount}',
  pagerInfoUnknown: 'Strōna {page}',
  pagerItems: '(elymynty: {count})',
  pageSize: 'Elymyntōw na strōnie',
  allItems: 'Wszyjske',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Ściyżka nawigacyje',
  ellipsis: 'Pokŏż skryte elymynty ściyżki',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'karuzela',
  slide: 'slajd',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} z ${total}` : `${index} z ${total}`),
  previous: 'Piyrwyjszy slajd',
  next: 'Nastympny slajd',
  play: 'Zacznij autōmatyczny pokŏz slajdōw',
  pause: 'Zastŏw autōmatyczny pokŏz slajdōw',
  indicators: 'Wybier slajd do pokŏzanio',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Slajd ${index}: ${label}` : `Slajd ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Panel boczny',
  toggle: 'Pokŏż abo skryj panel boczny',
  collapse: 'Zwiń panel boczny',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Ôpcyjne',
  invalid: 'Błōnd',
  completed: 'Skōńczōne',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Przewiń karty nazŏd',
  scrollForward: 'Przewiń karty naprzōd',
  moreTabs: 'Wiyncyj kart',
  close: 'Zawrzij',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Wiyncyj',
  scrollBack: 'Przewiń nazŏd',
  scrollForward: 'Przewiń naprzōd',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Wczytowanie…',
  loadError: 'Niy idzie wczytać',
  retry: 'Sprōbuj zaś',
  rename: 'Zmiyń miano: {label}',
  moved: { '=1': '{label}: przeniesiōne', other: 'Przeniesiōne elymynty: {count}' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Głōwne',
});

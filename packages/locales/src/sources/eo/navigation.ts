// Esperanto text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Paĝnavigado',
  firstPage: 'Unua paĝo',
  previousPage: 'Antaŭa paĝo',
  nextPage: 'Sekva paĝo',
  lastPage: 'Lasta paĝo',
  previousPages: 'Antaŭaj paĝoj',
  nextPages: 'Sekvaj paĝoj',
  pageButton: 'Paĝo {page}',
  pageLabel: '',
  pagerInfo: 'Paĝo {page} el {pageCount}',
  pagerInfoUnknown: 'Paĝo {page}',
  pagerItems: { one: '({count} ero)', other: '({count} eroj)' },
  pageSize: 'Eroj en paĝo',
  allItems: 'Ĉiuj',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Navigada vojo',
  ellipsis: 'Montri kaŝitajn erojn de la navigada vojo',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'karuselo',
  slide: 'lumbildo',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} el ${total}` : `${index} el ${total}`),
  previous: 'Antaŭa lumbildo',
  next: 'Sekva lumbildo',
  play: 'Komenci aŭtomatan prezentadon',
  pause: 'Haltigi aŭtomatan prezentadon',
  indicators: 'Elekti montrotan lumbildon',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Lumbildo ${index}: ${label}` : `Lumbildo ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Flanka panelo',
  toggle: 'Montri aŭ kaŝi la flankan panelon',
  collapse: 'Faldi la flankan panelon',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Nedeviga',
  invalid: 'Eraro',
  completed: 'Finita',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Rulumi langetojn malantaŭen',
  scrollForward: 'Rulumi langetojn antaŭen',
  moreTabs: 'Pliaj langetoj',
  close: 'Fermi',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Pli',
  scrollBack: 'Rulumi malantaŭen',
  scrollForward: 'Rulumi antaŭen',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Ŝargado…',
  loadError: 'Malsukcesis ŝargi',
  retry: 'Reprovi',
  rename: 'Alinomi: {label}',
  moved: { '=1': 'Movita: {label}', one: '{count} ero movita', other: '{count} eroj movitaj' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Ĉefa menuo',
});

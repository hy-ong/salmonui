// Upper Sorbian text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Nawigacija stronow',
  firstPage: 'Prěnja strona',
  previousPage: 'Předchadna strona',
  nextPage: 'Přichodna strona',
  lastPage: 'Poslednja strona',
  previousPages: 'Předchadne strony',
  nextPages: 'Přichodne strony',
  pageButton: 'Strona {page}',
  pageLabel: '',
  pagerInfo: 'Strona {page} z {pageCount}',
  pagerInfoUnknown: 'Strona {page}',
  pagerItems: { one: '({count} zapisk)', two: '({count} zapiskaj)', few: '({count} zapiski)', other: '({count} zapiskow)' },
  pageSize: 'Zapiski na stronu',
  allItems: 'Wšě',
  goToPage: 'K stronje',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Nawigaciska šćežka',
  ellipsis: 'Schowane dźěle šćežki pokazać',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'karusel',
  slide: 'folija',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} z ${total}` : `${index} z ${total}`),
  previous: 'Předchadna folija',
  next: 'Přichodna folija',
  play: 'Awtomatisku prezentaciju startować',
  pause: 'Awtomatisku prezentaciju zastajić',
  indicators: 'Foliju wubrać',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Folija ${index}: ${label}` : `Folija ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Bóčnica',
  toggle: 'Bóčnicu pokazać abo schować',
  collapse: 'Bóčnicu schować',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Na přeće',
  invalid: 'Zmylk',
  completed: 'Hotowe',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Rajtarki wróćo kulić',
  scrollForward: 'Rajtarki doprědka kulić',
  moreTabs: 'Dalše rajtarki',
  close: 'Začinić',
  addTab: 'Rajtark přidać',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Wjace',
  scrollBack: 'Wróćo kulić',
  scrollForward: 'Doprědka kulić',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Začituje so…',
  loadError: 'Začitanje njeje so poradźiło',
  retry: 'Hišće raz spytać',
  rename: 'Přemjenować: {label}',
  moved: {
    '=1': 'Přesunjene: {label}',
    one: 'Přesunjene: {count} zapisk',
    two: 'Přesunjene: {count} zapiskaj',
    few: 'Přesunjene: {count} zapiski',
    other: 'Přesunjene: {count} zapiskow',
  },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Hłowny meni',
});

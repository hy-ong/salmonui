// Basque text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Orrikatzea',
  firstPage: 'Lehen orria',
  previousPage: 'Aurreko orria',
  nextPage: 'Hurrengo orria',
  lastPage: 'Azken orria',
  previousPages: 'Aurreko orriak',
  nextPages: 'Hurrengo orriak',
  pageButton: '{page}. orria',
  pageLabel: '',
  pagerInfo: 'Orria: {page} / {pageCount}',
  pagerInfoUnknown: '{page}. orria',
  pagerItems: { one: '(elementu bat)', other: '({count} elementu)' },
  pageSize: 'Elementuak orriko',
  allItems: 'Guztiak',
  goToPage: 'Joan orrira',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Nabigazio-bidea',
  ellipsis: 'Erakutsi bideko ezkutuko mailak',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'karrusela',
  slide: 'diapositiba',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'Aurreko diapositiba',
  next: 'Hurrengo diapositiba',
  play: 'Hasi diapositiben aurkezpen automatikoa',
  pause: 'Gelditu diapositiben aurkezpen automatikoa',
  indicators: 'Aukeratu erakutsi beharreko diapositiba',
  indicator: (index: number, _total: number, label?: string): string => (label ? `${index}. diapositiba: ${label}` : `${index}. diapositiba`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Alboko barra',
  toggle: 'Erakutsi edo ezkutatu alboko barra',
  collapse: 'Tolestu alboko barra',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Aukerakoa',
  invalid: 'Errorea',
  completed: 'Osatuta',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Korritu fitxak atzera',
  scrollForward: 'Korritu fitxak aurrera',
  moreTabs: 'Fitxa gehiago',
  close: 'Itxi',
  addTab: 'Gehitu fitxa',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Gehiago',
  scrollBack: 'Korritu atzera',
  scrollForward: 'Korritu aurrera',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Kargatzen…',
  loadError: 'Ezin izan da kargatu',
  retry: 'Saiatu berriro',
  rename: 'Aldatu izena: {label}',
  moved: { one: 'Lekuz aldatuta: {label}', other: '{count} elementu lekuz aldatuta' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Nagusia',
});

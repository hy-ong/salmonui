// Venetian text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Pajinasion',
  firstPage: 'Prima pàjina',
  previousPage: 'Pàjina presedente',
  nextPage: 'Pàjina seguente',
  lastPage: 'Ùltima pàjina',
  previousPages: 'Pàjine presedenti',
  nextPages: 'Pàjine seguenti',
  pageButton: 'Pàjina {page}',
  pageLabel: '',
  pagerInfo: '{page} de {pageCount} pàjine',
  pagerInfoUnknown: 'Pàjina {page}',
  pagerItems: { one: '(1 elemento)', many: '({count} de elementi)', other: '({count} elementi)' },
  pageSize: 'Elementi par pàjina',
  allItems: 'Tuti',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Tragito',
  ellipsis: 'Mostra el tragito sconto',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'carosel',
  slide: 'diapozitiva',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} de ${total}` : `${index} de ${total}`),
  previous: 'Diapozitiva presedente',
  next: 'Diapozitiva seguente',
  play: 'Inisia la presentasion automàtica',
  pause: 'Ferma la presentasion automàtica',
  indicators: 'Serni la diapozitiva da mostrar',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Diapozitiva ${index}: ${label}` : `Diapozitiva ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Bara laterale',
  toggle: 'Mostra o scondi la bara laterale',
  collapse: 'Sara la bara laterale',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Opsionale',
  invalid: 'Eror',
  completed: 'Conpletà',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Scori le schede indrìo',
  scrollForward: 'Scori le schede avanti',
  moreTabs: 'Altre schede',
  close: 'Sara',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Altro',
  scrollBack: 'Scori indrìo',
  scrollForward: 'Scori avanti',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Drio cargar…',
  loadError: 'Inposìbile cargar',
  retry: 'Proa danovo',
  rename: 'Canbia nome a {label}',
  moved: { one: '{label} spostà', many: '{count} de elementi spostài', other: '{count} elementi spostài' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Prinsipale',
});

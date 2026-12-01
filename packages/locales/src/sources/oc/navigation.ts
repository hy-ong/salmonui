// Occitan (Languedocien standard) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Paginacion',
  firstPage: 'Primièra pagina',
  previousPage: 'Pagina precedenta',
  nextPage: 'Pagina seguenta',
  lastPage: 'Darrièra pagina',
  previousPages: 'Paginas precedentas',
  nextPages: 'Paginas seguentas',
  pageButton: 'Pagina {page}',
  pageLabel: '',
  pagerInfo: 'Pagina {page} sus {pageCount}',
  pagerInfoUnknown: 'Pagina {page}',
  pagerItems: '(elements: {count})',
  pageSize: 'Elements per pagina',
  allItems: 'Totes',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Fial d’Ariadna',
  ellipsis: 'Afichar los nivèls amagats',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'carrossèl',
  slide: 'diapositiva',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} sus ${total}` : `${index} sus ${total}`),
  previous: 'Diapositiva precedenta',
  next: 'Diapositiva seguenta',
  play: 'Aviar lo defilament automatic',
  pause: 'Arrestar lo defilament automatic',
  indicators: 'Causir la diapositiva d’afichar',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Diapositiva ${index}: ${label}` : `Diapositiva ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Barra laterala',
  toggle: 'Afichar o amagar la barra laterala',
  collapse: 'Replegar la barra laterala',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Opcional',
  invalid: 'Error',
  completed: 'Acabat',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Far desfilar los onglets cap a l’arrièr',
  scrollForward: 'Far desfilar los onglets cap a l’avant',
  moreTabs: 'Mai d’onglets',
  close: 'Tampar',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Mai',
  scrollBack: 'Far desfilar cap a l’arrièr',
  scrollForward: 'Far desfilar cap a l’avant',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Cargament…',
  loadError: 'Fracàs del cargament',
  retry: 'Tornar ensajar',
  rename: 'Renomenar {label}',
  moved: { '=1': '{label}: desplaçat', other: 'Elements desplaçats: {count}' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Principal',
});

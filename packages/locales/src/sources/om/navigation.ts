// Oromo (Qubee) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Fuulessuu',
  firstPage: 'Fuula jalqabaa',
  previousPage: 'Fuula duraa',
  nextPage: 'Fuula itti aanu',
  lastPage: 'Fuula dhumaa',
  previousPages: 'Fuulota duraa',
  nextPages: 'Fuulota itti aanan',
  pageButton: 'Fuula {page}',
  pageLabel: '',
  pagerInfo: 'Fuula {pageCount} keessaa {page}',
  pagerInfoUnknown: 'Fuula {page}',
  pagerItems: '(wanta {count})',
  pageSize: 'Wanta fuula tokkotti',
  allItems: 'Hunda',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Karaa daandii',
  ellipsis: 'Sadarkaalee dhokatan agarsiisi',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'agarsiisa naanna’aa',
  slide: 'fuula agarsiisaa',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${total} keessaa ${index}` : `${total} keessaa ${index}`),
  previous: 'Fuula agarsiisaa duraa',
  next: 'Fuula agarsiisaa itti aanu',
  play: 'Agarsiisa ofumaan jalqabi',
  pause: 'Agarsiisa ofumaan dhaabi',
  indicators: 'Fuula agarsiisaa mul’atu filadhu',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Fuula agarsiisaa ${index}: ${label}` : `Fuula agarsiisaa ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Kutaa cinaa',
  toggle: 'Kutaa cinaa agarsiisi ykn dhoksi',
  collapse: 'Kutaa cinaa kuusi',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Filannoo',
  invalid: 'Dogoggora',
  completed: 'Xumurame',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Tabota duubatti sochoosi',
  scrollForward: 'Tabota fuulduratti sochoosi',
  moreTabs: 'Tabota dabalataa',
  close: 'Cufi',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Dabalata',
  scrollBack: 'Duubatti sochoosi',
  scrollForward: 'Fuulduratti sochoosi',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Fe’amaa jira…',
  loadError: 'Fe’uun hin milkoofne',
  retry: 'Irra deebi’ii yaali',
  rename: 'Maqaa jijjiiri: {label}',
  moved: { one: '{label}: socho’e', other: 'Wanta {count} socho’e' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Ijoo',
});

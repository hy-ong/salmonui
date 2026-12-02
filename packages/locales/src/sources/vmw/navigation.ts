// Makhuwa text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Ipaaxina',
  firstPage: 'Epaaxina yoopacerya',
  previousPage: 'Epaaxina evinre',
  nextPage: 'Epaaxina enrwa',
  lastPage: 'Epaaxina yoomaliherya',
  previousPages: 'Ipaaxina sivinre',
  nextPages: 'Ipaaxina sinrwa',
  pageButton: 'Epaaxina {page}',
  pageLabel: '',
  pagerInfo: 'Epaaxina {page} mwa {pageCount}',
  pagerInfoUnknown: 'Epaaxina {page}',
  pagerItems: { other: '(Itthu: {count})' },
  pageSize: 'Itthu mu khula epaaxina',
  allItems: 'Sotheene',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Ephiro',
  ellipsis: 'Wooniherya ephiro yotheene',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'ekaruseli',
  slide: 'ediapozitiva',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} mwa ${total}` : `${index} mwa ${total}`),
  previous: 'Ediapozitiva evinre',
  next: 'Ediapozitiva enrwa',
  play: 'Opacerya wooniherya mekhaya',
  pause: 'Wiimiha wooniherya mekhaya',
  indicators: 'Othanla ediapozitiva',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Ediapozitiva ${index}: ${label}` : `Ediapozitiva ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Epaneli ya mpantta',
  toggle: 'Wooniherya wala owiixa epaneli ya mpantta',
  collapse: 'Otthuka epaneli ya mpantta',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Khenaphaveleya',
  invalid: 'Erru',
  completed: 'Yoomala',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Othaamiha iaba ottuli',
  scrollForward: 'Othaamiha iaba ohoolo',
  moreTabs: 'Iaba ikina',
  close: 'Otthuka',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Ikina',
  scrollBack: 'Othaamiha ottuli',
  scrollForward: 'Othaamiha ohoolo',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Okarekari…',
  loadError: 'Erru mu okarekari',
  retry: 'Oweherera tho',
  rename: 'Otoroka nsina: {label}',
  moved: { other: 'Othaamihiwa: {label}' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Emenu yuulupale',
});

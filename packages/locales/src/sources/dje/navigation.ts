// Zarma (Zarmaciine) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Takardayaŋ',
  firstPage: 'Takarda sintina',
  previousPage: 'Takarda kaŋ bisa',
  nextPage: 'Takarda kaŋ ga kaa',
  lastPage: 'Takarda kokorante',
  previousPages: 'Takardey kaŋ bisa',
  nextPages: 'Takardey kaŋ ga kaa',
  pageButton: 'Takarda {page}',
  pageLabel: '',
  pagerInfo: 'Takarda {page} / {pageCount}',
  pagerInfoUnknown: 'Takarda {page}',
  pagerItems: '(hay: {count})',
  pageSize: 'Hay takarda kulu ra',
  allItems: 'Kulu',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Fondo',
  ellipsis: 'Fondo kaŋ i tugu cebe',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'biyayaŋ cebeyaŋ',
  slide: 'biya',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'Biya kaŋ bisa',
  next: 'Biya kaŋ ga kaa',
  play: 'Biyayaŋ cebeyaŋ sintin',
  pause: 'Biyayaŋ cebeyaŋ kayandi',
  indicators: 'Biya kaŋ ga bangay suuba',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Biya ${index}: ${label}` : `Biya ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Kaŋ jarga paano',
  toggle: 'Kaŋ jarga paano cebe wala tugu',
  collapse: 'Kaŋ jarga paano daabu',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'A si tilas',
  invalid: 'Firka',
  completed: 'A ban',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Takarda-boŋey dirandi banda',
  scrollForward: 'Takarda-boŋey dirandi jine',
  moreTabs: 'Takarda-boŋ fooyaŋ',
  close: 'Daabu',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Ka tonton',
  scrollBack: 'Dirandi banda',
  scrollForward: 'Dirandi jine',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'A go ga zumandi…',
  loadError: 'A mana hin ka zumandi',
  retry: 'Tee koyne',
  rename: 'Maa barmay: {label}',
  moved: 'A dirandi: {label}',
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Beeri',
});

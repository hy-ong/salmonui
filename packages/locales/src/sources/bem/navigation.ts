// Bemba (Ichibemba) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Amabula',
  firstPage: 'Ibula lya kubalilapo',
  previousPage: 'Ibula lyapitile',
  nextPage: 'Ibula likonkapo',
  lastPage: 'Ibula lya kulekelesha',
  previousPages: 'Amabula yapitile',
  nextPages: 'Amabula yakonkapo',
  pageButton: 'Ibula {page}',
  pageLabel: '',
  pagerInfo: '{page} pa mabula {pageCount}',
  pagerInfoUnknown: 'Ibula {page}',
  pagerItems: { one: '(icintu {count})', other: '(ifintu {count})' },
  pageSize: 'Ifintu pa bula limo',
  allItems: 'Fyonse',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Inshila yo waisamo',
  ellipsis: 'Langa ifyafiswa',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'ifikope ifyalukana',
  slide: 'icikope',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} pa ${total}` : `${index} pa ${total}`),
  previous: 'Icikope icapitile',
  next: 'Icikope icikonkapo',
  play: 'Tampa ukulanga ifikope fyeka',
  pause: 'Lekesha ukulanga ifikope fyeka',
  indicators: 'Sala icikope ca kulanga',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Icikope ${index}: ${label}` : `Icikope ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Ulubali',
  toggle: 'Langa nangu fisa ulubali',
  collapse: 'Peta ulubali',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Tacakabilwa sana',
  invalid: 'Ubulufi',
  completed: 'Capwa',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Bwelela ku numa pa tubula',
  scrollForward: 'Ya ku ntanshi pa tubula',
  moreTabs: 'Utubula tumbi',
  close: 'Isala',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Fimbi',
  scrollBack: 'Bwelela ku numa',
  scrollForward: 'Ya ku ntanshi',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Fileisa…',
  loadError: 'Ukufikisha kwafilwa',
  retry: 'Eshapo na kabili',
  rename: 'Alula ishina: {label}',
  moved: { one: '{label}: casendwa', other: 'Ifyasendwa: {label}' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Icikalamba',
});

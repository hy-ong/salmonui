// Tongan text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Ngaahi peesi',
  firstPage: 'ʻUluaki peesi',
  previousPage: 'Peesi kimuʻa',
  nextPage: 'Peesi hoko',
  lastPage: 'Peesi fakaʻosi',
  previousPages: 'Ngaahi peesi kimuʻa',
  nextPages: 'Ngaahi peesi hoko',
  pageButton: 'Peesi {page}',
  pageLabel: '',
  pagerInfo: 'Peesi {page} ʻi he {pageCount}',
  pagerInfoUnknown: 'Peesi {page}',
  pagerItems: '(meʻa ʻe {count})',
  pageSize: 'Meʻa ʻi he peesi taki taha',
  allItems: 'Kotoa',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Hala fononga',
  ellipsis: 'Fakaʻaliʻali ʻa e konga hala fononga ʻoku fufū',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'fakaʻaliʻali takai',
  slide: 'peesi fakaʻaliʻali',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} ʻi he ${total}` : `${index} ʻi he ${total}`),
  previous: 'Peesi fakaʻaliʻali kimuʻa',
  next: 'Peesi fakaʻaliʻali hoko',
  play: 'Kamata ʻa e fakaʻaliʻali ʻoku ngāue pē ia',
  pause: 'Taʻofi ʻa e fakaʻaliʻali ʻoku ngāue pē ia',
  indicators: 'Fili ha peesi fakaʻaliʻali ke vakai ki ai',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Peesi fakaʻaliʻali ${index}: ${label}` : `Peesi fakaʻaliʻali ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Konga tafaʻaki',
  toggle: 'Fakaʻaliʻali pe fakafūfū ʻa e konga tafaʻaki',
  collapse: 'Fakafūfū ʻa e konga tafaʻaki',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Taʻe fiemaʻu',
  invalid: 'Fehalaaki',
  completed: 'Kuo kakato',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Takai ki mui ʻa e ngaahi tepi',
  scrollForward: 'Takai ki muʻa ʻa e ngaahi tepi',
  moreTabs: 'Ngaahi tepi kehe',
  close: 'Tāpuni',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Ngaahi meʻa kehe',
  scrollBack: 'Takai ki mui',
  scrollForward: 'Takai ki muʻa',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Lolotonga uta…',
  loadError: 'Naʻe ʻikai lava ʻo uta',
  retry: 'Toe feinga',
  rename: 'Liliu hingoa: {label}',
  moved: { '=1': 'Kuo hiki: {label}', other: 'Kuo hiki ʻa e meʻa ʻe {count}' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Tefito',
});

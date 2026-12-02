// Azerbaijani (Cyrillic script) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Сәһифәләмә',
  firstPage: 'Биринҹи сәһифә',
  previousPage: 'Әввәлки сәһифә',
  nextPage: 'Нөвбәти сәһифә',
  lastPage: 'Сонунҹу сәһифә',
  previousPages: 'Әввәлки сәһифәләр',
  nextPages: 'Нөвбәти сәһифәләр',
  pageButton: 'Сәһифә {page}',
  pageLabel: '',
  pagerInfo: 'Сәһифә {page} / {pageCount}',
  pagerInfoUnknown: 'Сәһифә {page}',
  pagerItems: '({count} елемент)',
  pageSize: 'Сәһифәдәки елемент сајы',
  allItems: 'Һамысы',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Навигасија јолу',
  ellipsis: 'Јолун ҝизли һиссәләрини ҝөстәр',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'карусел',
  slide: 'слајд',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'Әввәлки слајд',
  next: 'Нөвбәти слајд',
  play: 'Автоматик слајд нүмајишини башлат',
  pause: 'Автоматик слајд нүмајишини дајандыр',
  indicators: 'Ҝөстәриләҹәк слајды сеч',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Слајд ${index}: ${label}` : `Слајд ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Јан панел',
  toggle: 'Јан панели ҝөстәр вә ја ҝизләт',
  collapse: 'Јан панели јығ',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Истәјә бағлы',
  invalid: 'Хәта',
  completed: 'Тамамланды',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Вәрәгләри ҝери сүрүшдүр',
  scrollForward: 'Вәрәгләри ирәли сүрүшдүр',
  moreTabs: 'Диҝәр вәрәгләр',
  close: 'Бағла',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Даһа чох',
  scrollBack: 'Ҝери сүрүшдүр',
  scrollForward: 'Ирәли сүрүшдүр',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Јүкләнир…',
  loadError: 'Јүкләмәк мүмкүн олмады',
  retry: 'Јенидән ҹәһд ет',
  rename: 'Адыны дәјиш: {label}',
  moved: { one: '{label} көчүрүлдү', other: '{count} елемент көчүрүлдү' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Әсас менју',
});

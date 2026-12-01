// Bashkir text of the @salmonui/navigation families.
// Nouns stay singular after a number, so the counts need no plural forms.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Биттәр буйынса күсеү',
  firstPage: 'Беренсе бит',
  previousPage: 'Алдағы бит',
  nextPage: 'Киләһе бит',
  lastPage: 'Һуңғы бит',
  previousPages: 'Алдағы биттәр',
  nextPages: 'Киләһе биттәр',
  pageButton: 'Бит {page}',
  pageLabel: '',
  pagerInfo: 'Бит {page} / {pageCount}',
  pagerInfoUnknown: 'Бит {page}',
  pagerItems: '({count} элемент)',
  pageSize: 'Биттәге элементтар',
  allItems: 'Барыһы',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Навигация юлы',
  ellipsis: 'Йәшерелгән элементтарҙы күрһәтеү',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'карусель',
  slide: 'слайд',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'Алдағы слайд',
  next: 'Киләһе слайд',
  play: 'Слайдтарҙы автоматик күрһәтә башлау',
  pause: 'Слайдтарҙы автоматик күрһәтеүҙе туҡтатыу',
  indicators: 'Күрһәтер өсөн слайд һайлау',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Слайд ${index}: ${label}` : `Слайд ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Ян панель',
  toggle: 'Ян панелде күрһәтеү йәки йәшереү',
  collapse: 'Ян панелде йыйыу',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Мотлаҡ түгел',
  invalid: 'Хата',
  completed: 'Тамамланды',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Ҡушымталарҙы артҡа аҡтарыу',
  scrollForward: 'Ҡушымталарҙы алға аҡтарыу',
  moreTabs: 'Башҡа ҡушымталар',
  close: 'Ябыу',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Тағы',
  scrollBack: 'Артҡа аҡтарыу',
  scrollForward: 'Алға аҡтарыу',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Йөкләнә…',
  loadError: 'Йөкләп булманы',
  retry: 'Ҡабатлап ҡарау',
  rename: 'Исемен үҙгәртеү: {label}',
  moved: 'Күсерелде: {label}',
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Төп меню',
});

// Tatar text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Битләргә бүлү',
  firstPage: 'Беренче бит',
  previousPage: 'Алдагы бит',
  nextPage: 'Киләсе бит',
  lastPage: 'Соңгы бит',
  previousPages: 'Алдагы битләр',
  nextPages: 'Киләсе битләр',
  pageButton: 'Бит {page}',
  pageLabel: '',
  pagerInfo: 'Бит {page} / {pageCount}',
  pagerInfoUnknown: 'Бит {page}',
  pagerItems: '({count} элемент)',
  pageSize: 'Биттәге элементлар',
  allItems: 'Барысы',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Навигация юлы',
  ellipsis: 'Яшерелгән элементларны күрсәтү',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'карусель',
  slide: 'слайд',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'Алдагы слайд',
  next: 'Киләсе слайд',
  play: 'Слайдларны автоматик күрсәтүне башлау',
  pause: 'Слайдларны автоматик күрсәтүне туктату',
  indicators: 'Күрсәтергә слайд сайлагыз',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Слайд ${index}: ${label}` : `Слайд ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Ян панель',
  toggle: 'Ян панельне күрсәтү яки яшерү',
  collapse: 'Ян панельне төрү',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Мәҗбүри түгел',
  invalid: 'Хата',
  completed: 'Тәмамланган',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Кыстыргычларны артка әйләндерү',
  scrollForward: 'Кыстыргычларны алга әйләндерү',
  moreTabs: 'Башка кыстыргычлар',
  close: 'Ябу',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Тагын',
  scrollBack: 'Артка әйләндерү',
  scrollForward: 'Алга әйләндерү',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Йөкләнә…',
  loadError: 'Йөкләп булмады',
  retry: 'Кабатлау',
  rename: 'Исемен үзгәртү: {label}',
  moved: { '=1': 'Күчерелде: {label}', other: 'Күчерелгән элементлар: {count}' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Төп меню',
});

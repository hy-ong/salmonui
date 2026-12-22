// Chuvash text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Страницӑсем',
  firstPage: 'Пӗрремӗш страница',
  previousPage: 'Умӗнхи страница',
  nextPage: 'Тепӗр страница',
  lastPage: 'Юлашки страница',
  previousPages: 'Умӗнхи страницӑсем',
  nextPages: 'Малалли страницӑсем',
  pageButton: 'Страница {page}',
  pageLabel: '',
  pagerInfo: 'Страница {page} / {pageCount}',
  pagerInfoUnknown: 'Страница {page}',
  pagerItems: '({count} элемент)',
  pageSize: 'Страницӑри элементсем',
  allItems: 'Пурте',
  goToPage: 'Страницӑна куҫ',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Страница патне ҫул',
  ellipsis: 'Ҫулӑн пытарнӑ пайне кӑтарт',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'карусель',
  slide: 'слайд',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'Умӗнхи слайд',
  next: 'Тепӗр слайд',
  play: 'Слайдсене автоматла кӑтартма пуҫла',
  pause: 'Слайдсене автоматла кӑтартма чарӑн',
  indicators: 'Кӑтартмалли слайда суйла',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Слайд ${index}: ${label}` : `Слайд ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Айккинчи панель',
  toggle: 'Айккинчи панеле кӑтарт е пытар',
  collapse: 'Айккинчи панеле пытар',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Тултармасан та юрать',
  invalid: 'Йӑнӑш',
  completed: 'Вӗҫленӗ',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Вкладкӑсене каялла шутар',
  scrollForward: 'Вкладкӑсене малалла шутар',
  moreTabs: 'Ытти вкладкӑсем',
  close: 'Хуп',
  addTab: 'Вкладка хуш',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Татах',
  scrollBack: 'Каялла шутар',
  scrollForward: 'Малалла шутар',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Тиенет…',
  loadError: 'Тиеме май килмерӗ',
  retry: 'Тепре хӑтлан',
  rename: 'Ятне улӑштар: {label}',
  moved: { zero: '{count} элемент куҫарнӑ', one: 'Куҫарнӑ: {label}', other: '{count} элемент куҫарнӑ' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Тӗп меню',
});

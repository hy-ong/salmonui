// Bulgarian text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Навигация по страници',
  firstPage: 'Първа страница',
  previousPage: 'Предишна страница',
  nextPage: 'Следваща страница',
  lastPage: 'Последна страница',
  previousPages: 'Предишни страници',
  nextPages: 'Следващи страници',
  pageButton: 'Страница {page}',
  pageLabel: '',
  pagerInfo: 'Страница {page} от {pageCount}',
  pagerInfoUnknown: 'Страница {page}',
  pagerItems: { one: '({count} елемент)', other: '({count} елемента)' },
  pageSize: 'Елементи на страница',
  allItems: 'Всички',
  goToPage: 'Към страница',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Навигационен път',
  ellipsis: 'Показване на скритите части от пътя',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'въртележка',
  slide: 'слайд',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} от ${total}` : `${index} от ${total}`),
  previous: 'Предишен слайд',
  next: 'Следващ слайд',
  play: 'Пускане на автоматичното слайдшоу',
  pause: 'Спиране на автоматичното слайдшоу',
  indicators: 'Избор на слайд за показване',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Слайд ${index}: ${label}` : `Слайд ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Странична лента',
  toggle: 'Показване или скриване на страничната лента',
  collapse: 'Свиване на страничната лента',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'По избор',
  invalid: 'Грешка',
  completed: 'Завършено',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Превъртане на разделите назад',
  scrollForward: 'Превъртане на разделите напред',
  moreTabs: 'Още раздели',
  close: 'Затваряне',
  addTab: 'Добавяне на раздел',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Още',
  scrollBack: 'Превъртане назад',
  scrollForward: 'Превъртане напред',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Зареждане…',
  loadError: 'Неуспешно зареждане',
  retry: 'Нов опит',
  rename: 'Преименуване на {label}',
  moved: { one: 'Преместено: {label}', other: 'Преместени са {count} елемента' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Основно меню',
});

// Macedonian text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Страници',
  firstPage: 'Прва страница',
  previousPage: 'Претходна страница',
  nextPage: 'Следна страница',
  lastPage: 'Последна страница',
  previousPages: 'Претходни страници',
  nextPages: 'Следни страници',
  pageButton: 'Страница {page}',
  pageLabel: '',
  pagerInfo: 'Страница {page} од {pageCount}',
  pagerInfoUnknown: 'Страница {page}',
  pagerItems: { one: '({count} ставка)', other: '({count} ставки)' },
  pageSize: 'Ставки по страница',
  allItems: 'Сите',
  goToPage: 'Оди на страница',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Патека за навигација',
  ellipsis: 'Прикажи ги скриените делови од патеката',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'рингишпил',
  slide: 'слајд',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} од ${total}` : `${index} од ${total}`),
  previous: 'Претходен слајд',
  next: 'Следен слајд',
  play: 'Започни автоматско прикажување на слајдовите',
  pause: 'Запри го автоматското прикажување на слајдовите',
  indicators: 'Изберете слајд за прикажување',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Слајд ${index}: ${label}` : `Слајд ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Странична лента',
  toggle: 'Прикажи или скриј ја страничната лента',
  collapse: 'Собери ја страничната лента',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Незадолжително',
  invalid: 'Грешка',
  completed: 'Завршено',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Лизгај ги картичките наназад',
  scrollForward: 'Лизгај ги картичките нанапред',
  moreTabs: 'Повеќе картички',
  close: 'Затвори',
  addTab: 'Додај картичка',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Повеќе',
  scrollBack: 'Лизгај наназад',
  scrollForward: 'Лизгај нанапред',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Се вчитува…',
  loadError: 'Вчитувањето не успеа',
  retry: 'Обиди се повторно',
  rename: 'Преименувај: {label}',
  moved: { '=1': 'Преместено: {label}', one: 'Преместена е {count} ставка', other: 'Преместени се {count} ставки' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Главно мени',
});

// ru text of the @salmonui/navigation families (see ../ru.ts).

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Навигация по страницам',
  firstPage: 'Первая страница',
  previousPage: 'Предыдущая страница',
  nextPage: 'Следующая страница',
  lastPage: 'Последняя страница',
  previousPages: 'Предыдущие страницы',
  nextPages: 'Следующие страницы',
  pageButton: 'Страница {page}',
  pageLabel: '',
  pagerInfo: 'Страница {page} из {pageCount}',
  pagerInfoUnknown: 'Страница {page}',
  pagerItems: { one: '({count} элемент)', few: '({count} элемента)', many: '({count} элементов)', other: '({count} элемента)' },
  pageSize: 'Элементов на странице',
  allItems: 'Все',
  goToPage: 'Перейти к странице',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Навигационная цепочка',
  ellipsis: 'Показать скрытые элементы цепочки',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'карусель',
  slide: 'слайд',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} из ${total}` : `${index} из ${total}`),
  previous: 'Предыдущий слайд',
  next: 'Следующий слайд',
  play: 'Запустить автопоказ слайдов',
  pause: 'Остановить автопоказ слайдов',
  indicators: 'Выбор слайда',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Слайд ${index}: ${label}` : `Слайд ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Боковая панель',
  toggle: 'Показать или скрыть боковую панель',
  collapse: 'Свернуть боковую панель',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Необязательно',
  invalid: 'Ошибка',
  completed: 'Завершено',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Прокрутить вкладки назад',
  scrollForward: 'Прокрутить вкладки вперёд',
  moreTabs: 'Другие вкладки',
  close: 'Закрыть',
  addTab: 'Добавить вкладку',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Ещё',
  scrollBack: 'Прокрутить назад',
  scrollForward: 'Прокрутить вперёд',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Загрузка…',
  loadError: 'Не удалось загрузить',
  retry: 'Повторить попытку',
  rename: 'Переименовать: {label}',
  moved: { '=1': 'Перемещено: {label}', one: 'Перемещён {count} элемент', few: 'Перемещено {count} элемента', many: 'Перемещено {count} элементов', other: 'Перемещено {count} элемента' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Главное меню',
});

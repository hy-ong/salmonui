// uk text of the @salmonui/navigation families (see ../uk.ts).

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Навігація сторінками',
  firstPage: 'Перша сторінка',
  previousPage: 'Попередня сторінка',
  nextPage: 'Наступна сторінка',
  lastPage: 'Остання сторінка',
  previousPages: 'Попередні сторінки',
  nextPages: 'Наступні сторінки',
  pageButton: 'Сторінка {page}',
  pageLabel: '',
  pagerInfo: 'Сторінка {page} з {pageCount}',
  pagerInfoUnknown: 'Сторінка {page}',
  pagerItems: { one: '({count} елемент)', few: '({count} елементи)', many: '({count} елементів)', other: '({count} елемента)' },
  pageSize: 'Елементів на сторінці',
  allItems: 'Усі',
  goToPage: 'Перейти до сторінки',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Навігаційний ланцюжок',
  ellipsis: 'Показати приховані елементи ланцюжка',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'карусель',
  slide: 'слайд',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} з ${total}` : `${index} з ${total}`),
  previous: 'Попередній слайд',
  next: 'Наступний слайд',
  play: 'Запустити автопоказ слайдів',
  pause: 'Зупинити автопоказ слайдів',
  indicators: 'Вибір слайда',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Слайд ${index}: ${label}` : `Слайд ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Бічна панель',
  toggle: 'Показати або сховати бічну панель',
  collapse: 'Згорнути бічну панель',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Необов’язково',
  invalid: 'Помилка',
  completed: 'Завершено',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Прокрутити вкладки назад',
  scrollForward: 'Прокрутити вкладки вперед',
  moreTabs: 'Інші вкладки',
  close: 'Закрити',
  addTab: 'Додати вкладку',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Більше',
  scrollBack: 'Прокрутити назад',
  scrollForward: 'Прокрутити вперед',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Завантаження…',
  loadError: 'Не вдалося завантажити',
  retry: 'Спробувати ще раз',
  rename: 'Перейменувати: {label}',
  moved: { '=1': 'Переміщено: {label}', one: 'Переміщено {count} елемент', few: 'Переміщено {count} елементи', many: 'Переміщено {count} елементів', other: 'Переміщено {count} елемента' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Головне меню',
});

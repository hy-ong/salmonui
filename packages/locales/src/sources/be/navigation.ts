// Belarusian text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Навігацыя па старонках',
  firstPage: 'Першая старонка',
  previousPage: 'Папярэдняя старонка',
  nextPage: 'Наступная старонка',
  lastPage: 'Апошняя старонка',
  previousPages: 'Папярэднія старонкі',
  nextPages: 'Наступныя старонкі',
  pageButton: 'Старонка {page}',
  pageLabel: '',
  pagerInfo: 'Старонка {page} з {pageCount}',
  pagerInfoUnknown: 'Старонка {page}',
  pagerItems: { one: '({count} элемент)', few: '({count} элементы)', many: '({count} элементаў)', other: '({count} элемента)' },
  pageSize: 'Элементаў на старонцы',
  allItems: 'Усе',
  goToPage: 'Перайсці да старонкі',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Навігацыйны ланцужок',
  ellipsis: 'Паказаць схаваныя элементы ланцужка',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'карусель',
  slide: 'слайд',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} з ${total}` : `${index} з ${total}`),
  previous: 'Папярэдні слайд',
  next: 'Наступны слайд',
  play: 'Запусціць аўтаматычны паказ слайдаў',
  pause: 'Спыніць аўтаматычны паказ слайдаў',
  indicators: 'Выбар слайда',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Слайд ${index}: ${label}` : `Слайд ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Бакавая панэль',
  toggle: 'Паказаць або схаваць бакавую панэль',
  collapse: 'Згарнуць бакавую панэль',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Неабавязкова',
  invalid: 'Памылка',
  completed: 'Завершана',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Пракруціць укладкі назад',
  scrollForward: 'Пракруціць укладкі наперад',
  moreTabs: 'Іншыя ўкладкі',
  close: 'Закрыць',
  addTab: 'Дадаць укладку',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Яшчэ',
  scrollBack: 'Пракруціць назад',
  scrollForward: 'Пракруціць наперад',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Загрузка…',
  loadError: 'Не ўдалося загрузіць',
  retry: 'Паспрабаваць зноў',
  rename: 'Перайменаваць: {label}',
  moved: {
    '=1': 'Перамешчана: {label}',
    one: 'Перамешчаны {count} элемент',
    few: 'Перамешчаны {count} элементы',
    many: 'Перамешчана {count} элементаў',
    other: 'Перамешчана {count} элемента',
  },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Галоўнае меню',
});

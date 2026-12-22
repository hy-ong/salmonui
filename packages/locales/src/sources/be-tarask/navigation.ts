// Belarusian (Taraškievica) text of the @salmonui/navigation families.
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
  pagerItems: { one: '({count} элемэнт)', few: '({count} элемэнты)', many: '({count} элемэнтаў)', other: '({count} элемэнту)' },
  pageSize: 'Элемэнтаў на старонцы',
  allItems: 'Усе',
  goToPage: 'Перайсьці да старонкі',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Навігацыйны ланцужок',
  ellipsis: 'Паказаць схаваныя элемэнты ланцужка',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'карусэль',
  slide: 'слайд',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} з ${total}` : `${index} з ${total}`),
  previous: 'Папярэдні слайд',
  next: 'Наступны слайд',
  play: 'Запусьціць аўтаматычны паказ слайдаў',
  pause: 'Спыніць аўтаматычны паказ слайдаў',
  indicators: 'Выбар слайду',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Слайд ${index}: ${label}` : `Слайд ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Бакавая панэль',
  toggle: 'Паказаць ці схаваць бакавую панэль',
  collapse: 'Згарнуць бакавую панэль',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Неабавязкова',
  invalid: 'Памылка',
  completed: 'Скончана',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Прагарнуць укладкі назад',
  scrollForward: 'Прагарнуць укладкі наперад',
  moreTabs: 'Іншыя ўкладкі',
  close: 'Закрыць',
  addTab: 'Дадаць укладку',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Яшчэ',
  scrollBack: 'Прагарнуць назад',
  scrollForward: 'Прагарнуць наперад',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Загрузка…',
  loadError: 'Не атрымалася загрузіць',
  retry: 'Паспрабаваць ізноў',
  rename: 'Перайменаваць: {label}',
  moved: {
    '=1': 'Перанесена: {label}',
    one: 'Перанесены {count} элемэнт',
    few: 'Перанесеныя {count} элемэнты',
    many: 'Перанесена {count} элемэнтаў',
    other: 'Перанесена {count} элемэнту',
  },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Галоўнае мэню',
});

// Bosnian (Cyrillic) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Навигација по страницама',
  firstPage: 'Прва страница',
  previousPage: 'Претходна страница',
  nextPage: 'Сљедећа страница',
  lastPage: 'Посљедња страница',
  previousPages: 'Претходне странице',
  nextPages: 'Сљедеће странице',
  pageButton: 'Страница {page}',
  pageLabel: '',
  pagerInfo: 'Страница {page} од {pageCount}',
  pagerInfoUnknown: 'Страница {page}',
  pagerItems: { one: '({count} ставка)', few: '({count} ставке)', other: '({count} ставки)' },
  pageSize: 'Ставки по страници',
  allItems: 'Све',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Навигацијска путања',
  ellipsis: 'Прикажи скривене дијелове путање',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'карусел',
  slide: 'слајд',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} од ${total}` : `${index} од ${total}`),
  previous: 'Претходни слајд',
  next: 'Сљедећи слајд',
  play: 'Покрени аутоматску пројекцију слајдова',
  pause: 'Заустави аутоматску пројекцију слајдова',
  indicators: 'Одабери слајд за приказ',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Слајд ${index}: ${label}` : `Слајд ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Бочна трака',
  toggle: 'Прикажи или сакриј бочну траку',
  collapse: 'Сажми бочну траку',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Опционално',
  invalid: 'Грешка',
  completed: 'Завршено',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Помјери картице уназад',
  scrollForward: 'Помјери картице унапријед',
  moreTabs: 'Више картица',
  close: 'Затвори',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Више',
  scrollBack: 'Помјери уназад',
  scrollForward: 'Помјери унапријед',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Учитавање…',
  loadError: 'Учитавање није успјело',
  retry: 'Покушај поново',
  rename: 'Преименуј: {label}',
  moved: {
    '=1': 'Помјерено: {label}',
    one: 'Помјерена је {count} ставка',
    few: 'Помјерене су {count} ставке',
    other: 'Помјерено је {count} ставки',
  },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Главни мени',
});

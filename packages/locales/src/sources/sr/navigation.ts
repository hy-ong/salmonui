// Serbian (Cyrillic, Ekavian) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Кретање кроз странице',
  firstPage: 'Прва страница',
  previousPage: 'Претходна страница',
  nextPage: 'Следећа страница',
  lastPage: 'Последња страница',
  previousPages: 'Претходне странице',
  nextPages: 'Следеће странице',
  pageButton: 'Страница {page}',
  pageLabel: '',
  pagerInfo: 'Страница {page} од {pageCount}',
  pagerInfoUnknown: 'Страница {page}',
  pagerItems: { one: '({count} ставка)', few: '({count} ставке)', other: '({count} ставки)' },
  pageSize: 'Ставки по страници',
  allItems: 'Све',
  goToPage: 'Пређи на страницу',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Путања',
  ellipsis: 'Прикажи скривене делове путање',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'карусел',
  slide: 'слајд',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} од ${total}` : `${index} од ${total}`),
  previous: 'Претходни слајд',
  next: 'Следећи слајд',
  play: 'Покрени аутоматско смењивање слајдова',
  pause: 'Заустави аутоматско смењивање слајдова',
  indicators: 'Избор слајда за приказ',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Слајд ${index}: ${label}` : `Слајд ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Бочна трака',
  toggle: 'Прикажи или сакриј бочну траку',
  collapse: 'Скупи бочну траку',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Опционо',
  invalid: 'Грешка',
  completed: 'Завршено',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Помери картице уназад',
  scrollForward: 'Помери картице унапред',
  moreTabs: 'Још картица',
  close: 'Затвори',
  addTab: 'Додај картицу',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Још',
  scrollBack: 'Помери уназад',
  scrollForward: 'Помери унапред',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Учитавање…',
  loadError: 'Учитавање није успело',
  retry: 'Покушај поново',
  rename: 'Преименуј: {label}',
  moved: {
    '=1': 'Премештено: {label}',
    one: 'Премештена је {count} ставка',
    few: 'Премештене су {count} ставке',
    other: 'Премештено је {count} ставки',
  },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Главни мени',
});

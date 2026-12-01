// Uzbek (Cyrillic) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Саҳифалаш',
  firstPage: 'Биринчи саҳифа',
  previousPage: 'Олдинги саҳифа',
  nextPage: 'Кейинги саҳифа',
  lastPage: 'Охирги саҳифа',
  previousPages: 'Олдинги саҳифалар',
  nextPages: 'Кейинги саҳифалар',
  pageButton: 'Саҳифа {page}',
  pageLabel: '',
  pagerInfo: 'Саҳифа {page} / {pageCount}',
  pagerInfoUnknown: 'Саҳифа {page}',
  pagerItems: '({count} та элемент)',
  pageSize: 'Саҳифадаги элементлар',
  allItems: 'Ҳаммаси',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Навигация йўли',
  ellipsis: 'Яширин бўлимларни кўрсатиш',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'карусель',
  slide: 'слайд',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'Олдинги слайд',
  next: 'Кейинги слайд',
  play: 'Автоматик намойишни бошлаш',
  pause: 'Автоматик намойишни тўхтатиш',
  indicators: 'Кўрсатиладиган слайдни танланг',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Слайд ${index}: ${label}` : `Слайд ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Ён панель',
  toggle: 'Ён панелни очиш ёки ёпиш',
  collapse: 'Ён панелни йиғиш',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Ихтиёрий',
  invalid: 'Хато',
  completed: 'Бажарилди',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Варақларни орқага айлантириш',
  scrollForward: 'Варақларни олдинга айлантириш',
  moreTabs: 'Бошқа варақлар',
  close: 'Ёпиш',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Яна',
  scrollBack: 'Орқага айлантириш',
  scrollForward: 'Олдинга айлантириш',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Юкланмоқда…',
  loadError: 'Юклаб бўлмади',
  retry: 'Қайта уриниш',
  rename: 'Номини ўзгартириш: {label}',
  moved: { '=1': 'Кўчирилди: {label}', one: '{count} та элемент кўчирилди', other: '{count} та элемент кўчирилди' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Асосий',
});

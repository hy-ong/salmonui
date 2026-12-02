// Chechen text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'АгӀонаш',
  firstPage: 'Дуьххьарлера агӀо',
  previousPage: 'Хьалхара агӀо',
  nextPage: 'РогӀера агӀо',
  lastPage: 'ТӀаьххьара агӀо',
  previousPages: 'Хьалхара агӀонаш',
  nextPages: 'РогӀера агӀонаш',
  pageButton: 'АгӀо {page}',
  pageLabel: '',
  pagerInfo: 'АгӀо {page} / {pageCount}',
  pagerInfoUnknown: 'АгӀо {page}',
  pagerItems: { one: '(элементаш: {count})', other: '(элементаш: {count})' },
  pageSize: 'АгӀонехь элементаш',
  allItems: 'Массо а',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Навигацин некъ',
  ellipsis: 'Къайлаяьккхина дакъош гайта',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'карусель',
  slide: 'слайд',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'Хьалхара слайд',
  next: 'РогӀера слайд',
  play: 'Слайдаш ша-шаха гайта доладе',
  pause: 'Слайдаш ша-шаха гайтар сацаде',
  indicators: 'Гайта слайд харжа',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Слайд ${index}: ${label}` : `Слайд ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'АгӀонан панель',
  toggle: 'АгӀонан панель гайта я къайлаяккха',
  collapse: 'АгӀонан панель хьарчо',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Ца хилча а мегар долу',
  invalid: 'ГӀалат',
  completed: 'Кхочушдина',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Вкладкаш юханехьа хьакха',
  scrollForward: 'Вкладкаш хьалханехьа хьакха',
  moreTabs: 'Кхин а вкладкаш',
  close: 'ДӀакъовла',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Кхин а',
  scrollBack: 'Юханехьа хьакха',
  scrollForward: 'Хьалханехьа хьакха',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Чуйоккхуш…',
  loadError: 'Чуяккха ца делира',
  retry: 'Юха а хьажа',
  rename: 'ЦӀе хийца: {label}',
  moved: { one: 'Меттах даьккхина: {label}', other: 'Меттах даьккхина: {label}' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Коьрта меню',
});

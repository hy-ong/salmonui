// Tuvan text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Арыннар',
  firstPage: 'Бирги арын',
  previousPage: 'Мурнуку арын',
  nextPage: 'Дараазында арын',
  lastPage: 'Сөөлгү арын',
  previousPages: 'Мурнуку арыннар',
  nextPages: 'Дараазында арыннар',
  pageButton: 'Арын {page}',
  pageLabel: '',
  pagerInfo: 'Арын {page} / {pageCount}',
  pagerInfoUnknown: 'Арын {page}',
  pagerItems: '(чүүл саны: {count})',
  pageSize: 'Арында чүүл саны',
  allItems: 'Шупту',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Орук',
  ellipsis: 'Чажыт орук кезектерин көргүзер',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'карусель',
  slide: 'слайд',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'Мурнуку слайд',
  next: 'Дараазында слайд',
  play: 'Слайдтарны боду көргүзүп эгелээр',
  pause: 'Слайдтарны боду көргүзерин доктаадыр',
  indicators: 'Көргүзер слайдты шилиңер',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Слайд ${index}: ${label}` : `Слайд ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Каптал панель',
  toggle: 'Каптал панельди көргүзер азы чажырар',
  collapse: 'Каптал панельди чыыр',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Албан эвес',
  invalid: 'Алдаг',
  completed: 'Доосту',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Вкладкаларны соонче шилчидер',
  scrollForward: 'Вкладкаларны мурнунче шилчидер',
  moreTabs: 'Өске вкладкалар',
  close: 'Хаар',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Өске',
  scrollBack: 'Соонче шилчидер',
  scrollForward: 'Мурнунче шилчидер',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Чүдүрүп турар…',
  loadError: 'Чүдүрүп шыдаваан',
  retry: 'Катап оралдажыр',
  rename: 'Адын өскертир: {label}',
  moved: { '=1': 'Шилчээн: {label}', other: 'Шилчээн чүүлдер: {count}' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Кол меню',
});

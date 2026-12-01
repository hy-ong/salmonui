// Sakha (Yakut) text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Сирэйдэргэ арааһыы',
  firstPage: 'Бастакы сирэй',
  previousPage: 'Иннинээҕи сирэй',
  nextPage: 'Аныгыскы сирэй',
  lastPage: 'Тиһэх сирэй',
  previousPages: 'Иннинээҕи сирэйдэр',
  nextPages: 'Аныгыскы сирэйдэр',
  pageButton: 'Сирэй {page}',
  pageLabel: '',
  pagerInfo: 'Сирэй {page} / {pageCount}',
  pagerInfoUnknown: 'Сирэй {page}',
  pagerItems: '(элэмиэн ахсаана: {count})',
  pageSize: 'Сирэйгэ элэмиэн',
  allItems: 'Барыта',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Навигация суола',
  ellipsis: 'Суол кистэммит чаастарын көрдөрүү',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'карусель',
  slide: 'слайд',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'Иннинээҕи слайд',
  next: 'Аныгыскы слайд',
  play: 'Слайдары бэйэтэ көрдөрөрүн саҕалааһын',
  pause: 'Слайдары бэйэтэ көрдөрөрүн тохтотуу',
  indicators: 'Көрдөрүллүөх слайды талыы',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Слайд ${index}: ${label}` : `Слайд ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Кытыы панель',
  toggle: 'Кытыы панелы көрдөрүү/кистээһин',
  collapse: 'Кытыы панелы түмүү',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Булгуччута суох',
  invalid: 'Алҕас',
  completed: 'Толоруллубут',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Вкладкалары кэннин диэки сыҕарытыы',
  scrollForward: 'Вкладкалары иннин диэки сыҕарытыы',
  moreTabs: 'Атын вкладкалар',
  close: 'Сабыы',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Өссө',
  scrollBack: 'Кэннин диэки сыҕарытыы',
  scrollForward: 'Иннин диэки сыҕарытыы',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Хачайданар…',
  loadError: 'Хачайдааһын сатаммата',
  retry: 'Хатылааһын',
  rename: 'Аатын уларытыы: {label}',
  moved: 'Көһөрүлүннэ: {label}',
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Сүрүн',
});

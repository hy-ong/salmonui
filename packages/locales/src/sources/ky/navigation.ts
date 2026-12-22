// Kyrgyz text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Барактар',
  firstPage: 'Биринчи барак',
  previousPage: 'Мурунку барак',
  nextPage: 'Кийинки барак',
  lastPage: 'Акыркы барак',
  previousPages: 'Мурунку барактар',
  nextPages: 'Кийинки барактар',
  pageButton: 'Барак {page}',
  pageLabel: '',
  pagerInfo: 'Барак {page} / {pageCount}',
  pagerInfoUnknown: 'Барак {page}',
  pagerItems: '({count} нерсе)',
  pageSize: 'Барактагы нерселердин саны',
  allItems: 'Баары',
  goToPage: 'Баракка өтүү',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Навигация жолу',
  ellipsis: 'Жолдун жашырылган бөлүктөрүн көрсөтүү',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'карусель',
  slide: 'слайд',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'Мурунку слайд',
  next: 'Кийинки слайд',
  play: 'Слайддарды автоматтык түрдө көрсөтүүнү баштоо',
  pause: 'Слайддарды автоматтык түрдө көрсөтүүнү токтотуу',
  indicators: 'Көрсөтүлө турган слайдды тандоо',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Слайд ${index}: ${label}` : `Слайд ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Каптал панель',
  toggle: 'Каптал панелди көрсөтүү же жашыруу',
  collapse: 'Каптал панелди жыйыштыруу',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Милдеттүү эмес',
  invalid: 'Ката',
  completed: 'Аткарылды',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Өтмөктөрдү артка сыдыруу',
  scrollForward: 'Өтмөктөрдү алдыга сыдыруу',
  moreTabs: 'Дагы өтмөктөр',
  close: 'Жабуу',
  addTab: 'Өтмөк кошуу',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Дагы',
  scrollBack: 'Артка сыдыруу',
  scrollForward: 'Алдыга сыдыруу',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Жүктөлүүдө…',
  loadError: 'Жүктөлгөн жок',
  retry: 'Кайталоо',
  rename: 'Аталышын өзгөртүү: {label}',
  moved: { one: 'Жылдырылды: {label}', other: '{count} нерсе жылдырылды' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Негизги меню',
});

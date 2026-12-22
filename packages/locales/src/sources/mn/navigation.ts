// Mongolian (Cyrillic script) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Хуудаслалт',
  firstPage: 'Эхний хуудас',
  previousPage: 'Өмнөх хуудас',
  nextPage: 'Дараагийн хуудас',
  lastPage: 'Сүүлийн хуудас',
  previousPages: 'Өмнөх хуудаснууд',
  nextPages: 'Дараагийн хуудаснууд',
  pageButton: 'Хуудас {page}',
  pageLabel: '',
  pagerInfo: 'Хуудас {page} / {pageCount}',
  pagerInfoUnknown: 'Хуудас {page}',
  pagerItems: '({count} зүйл)',
  pageSize: 'Нэг хуудсан дахь зүйлийн тоо',
  allItems: 'Бүгд',
  goToPage: 'Хуудас руу очих',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Хуудасны зам',
  ellipsis: 'Замын далд хэсгийг харуулах',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'карусель',
  slide: 'слайд',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'Өмнөх слайд',
  next: 'Дараагийн слайд',
  play: 'Слайдын автомат үзүүлэлтийг эхлүүлэх',
  pause: 'Слайдын автомат үзүүлэлтийг зогсоох',
  indicators: 'Үзүүлэх слайдыг сонгох',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Слайд ${index}: ${label}` : `Слайд ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Хажуугийн самбар',
  toggle: 'Хажуугийн самбарыг харуулах эсвэл нуух',
  collapse: 'Хажуугийн самбарыг хураах',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Заавал биш',
  invalid: 'Алдаа',
  completed: 'Дууссан',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Табуудыг арагш гүйлгэх',
  scrollForward: 'Табуудыг урагш гүйлгэх',
  moreTabs: 'Бусад таб',
  close: 'Хаах',
  addTab: 'Таб нэмэх',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Бусад',
  scrollBack: 'Арагш гүйлгэх',
  scrollForward: 'Урагш гүйлгэх',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Ачаалж байна…',
  loadError: 'Ачаалж чадсангүй',
  retry: 'Дахин оролдох',
  rename: 'Нэрийг өөрчлөх: {label}',
  moved: { one: 'Зөөсөн: {label}', other: '{count} зүйл зөөсөн' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Үндсэн цэс',
});

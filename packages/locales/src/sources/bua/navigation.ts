// Buryat text of the @salmonui/navigation families.
// Nouns stay singular after a number, so the counts need no plural forms.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Хуудаһаар шэлжэлгэ',
  firstPage: 'Нэгэдэхи хуудаһан',
  previousPage: 'Урдахи хуудаһан',
  nextPage: 'Удаадахи хуудаһан',
  lastPage: 'Һүүлшын хуудаһан',
  previousPages: 'Урдахи хуудаһанууд',
  nextPages: 'Удаадахи хуудаһанууд',
  pageButton: 'Хуудаһан {page}',
  pageLabel: '',
  pagerInfo: 'Хуудаһан {page} / {pageCount}',
  pagerInfoUnknown: 'Хуудаһан {page}',
  pagerItems: '({count} зүйл)',
  pageSize: 'Хуудаһан дээрэхи зүйлнүүд',
  allItems: 'Бүгэдэ',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Навигациин зам',
  ellipsis: 'Нюугдаһан зүйлнүүдые харуулха',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'карусель',
  slide: 'слайд',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'Урдахи слайд',
  next: 'Удаадахи слайд',
  play: 'Слайднуудые автоматаар харуулжа эхилхэ',
  pause: 'Слайднуудые автоматаар харуулхые зогсооха',
  indicators: 'Харуулха слайд шэлэхэ',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Слайд ${index}: ${label}` : `Слайд ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Хажуугай панель',
  toggle: 'Хажуугай панель харуулха али нюуха',
  collapse: 'Хажуугай панель хумиха',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Заабол бэшэ',
  invalid: 'Алдуу',
  completed: 'Дүүрэбэ',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Вкладкануудые хойшоо гүйлгэхэ',
  scrollForward: 'Вкладкануудые урагшаа гүйлгэхэ',
  moreTabs: 'Бусад вкладканууд',
  close: 'Хааха',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Бусад',
  scrollBack: 'Хойшоо гүйлгэхэ',
  scrollForward: 'Урагшаа гүйлгэхэ',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Ашаалжа байна…',
  loadError: 'Ашаалжа шадабагүй',
  retry: 'Дахин оролдохо',
  rename: 'Нэрэ хубилгаха: {label}',
  moved: 'Зөөгдөө: {label}',
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Гол меню',
});

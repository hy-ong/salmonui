// Adyghe text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

// A noun keeps its singular form after a number, so the counts need no plural forms.
export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'НэкӀубгъохэр',
  firstPage: 'Апэрэ нэкӀубгъо',
  previousPage: 'Ыпэрэ нэкӀубгъо',
  nextPage: 'КъыкӀэлъыкӀорэ нэкӀубгъо',
  lastPage: 'Аужырэ нэкӀубгъо',
  previousPages: 'Ыпэрэ нэкӀубгъохэр',
  nextPages: 'КъыкӀэлъыкӀорэ нэкӀубгъохэр',
  pageButton: 'НэкӀубгъо {page}',
  pageLabel: '',
  pagerInfo: 'НэкӀубгъо {page} / {pageCount}',
  pagerInfoUnknown: 'НэкӀубгъо {page}',
  pagerItems: '(пкъыгъо {count})',
  pageSize: 'НэкӀубгъом ит пкъыгъохэр',
  allItems: 'ЗэкӀэ',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Гъогур',
  ellipsis: 'Гъэбылъыгъэ пкъыгъохэр гъэлъэгъо',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'карусель',
  slide: 'слайд',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'Ыпэрэ слайд',
  next: 'КъыкӀэлъыкӀорэ слайд',
  play: 'Слайдхэр шъхьэкӀэ гъэлъагъо',
  pause: 'Слайдхэр гъэуцу',
  indicators: 'Слайд хэх',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Слайд ${index}: ${label}` : `Слайд ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Гъунэ панель',
  toggle: 'Гъунэ панелыр зэӀух е зэфашӀ',
  collapse: 'Гъунэ панелыр зэфашӀ',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'ИщыкӀагъэп',
  invalid: 'Хэукъоныгъэ',
  completed: 'Ухыгъэ',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Вкладкэхэр ыкӀыбкӀэ гъэкӀуат',
  scrollForward: 'Вкладкэхэр ыпэкӀэ гъэкӀуат',
  moreTabs: 'НэмыкӀ вкладкэхэр',
  close: 'ЗэфашӀ',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'НэмыкӀхэр',
  scrollBack: 'ЫкӀыбкӀэ гъэкӀуат',
  scrollForward: 'ЫпэкӀэ гъэкӀуат',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Къехьы…',
  loadError: 'Къэхьын хъугъэп',
  retry: 'Джыри зэ ушэт',
  rename: 'ЦӀэр зэблэхъу: {label}',
  moved: '{label}: агъэкӀотагъ',
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'ШъхьаӀэр',
});

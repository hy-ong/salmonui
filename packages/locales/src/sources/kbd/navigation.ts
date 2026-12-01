// Kabardian text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

// A noun keeps its singular form after a number, so the counts need no plural forms.
export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'НапэкӀуэцӀхэр',
  firstPage: 'Япэ напэкӀуэцӀ',
  previousPage: 'Ипэ напэкӀуэцӀ',
  nextPage: 'КъыкӀэлъыкӀуэ напэкӀуэцӀ',
  lastPage: 'Иужьрей напэкӀуэцӀ',
  previousPages: 'Ипэ напэкӀуэцӀхэр',
  nextPages: 'КъыкӀэлъыкӀуэ напэкӀуэцӀхэр',
  pageButton: 'НапэкӀуэцӀ {page}',
  pageLabel: '',
  pagerInfo: 'НапэкӀуэцӀ {page} / {pageCount}',
  pagerInfoUnknown: 'НапэкӀуэцӀ {page}',
  pagerItems: '(пкъыгъуэ {count})',
  pageSize: 'НапэкӀуэцӀым ит пкъыгъуэхэр',
  allItems: 'Псори',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Гъуэгур',
  ellipsis: 'ГъэпщкӀуа пкъыгъуэхэр гъэлъагъуэ',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'карусель',
  slide: 'слайд',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'Ипэ слайд',
  next: 'КъыкӀэлъыкӀуэ слайд',
  play: 'Слайдхэр езыр-езыру гъэлъагъуэ',
  pause: 'Слайдхэр гъэувыӀэ',
  indicators: 'Слайд къыхэх',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Слайд ${index}: ${label}` : `Слайд ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Бгъу панель',
  toggle: 'Бгъу панелыр зэӀух е зэхуэщӀ',
  collapse: 'Бгъу панелыр зэхуэщӀ',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Хуэныкъуэкъым',
  invalid: 'Щыуагъэ',
  completed: 'Иухащ',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Вкладкэхэр щӀыбымкӀэ гъэкӀуэт',
  scrollForward: 'Вкладкэхэр ипэкӀэ гъэкӀуэт',
  moreTabs: 'НэгъуэщӀ вкладкэхэр',
  close: 'ЗэхуэщӀ',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'НэгъуэщӀхэр',
  scrollBack: 'ЩӀыбымкӀэ гъэкӀуэт',
  scrollForward: 'ИпэкӀэ гъэкӀуэт',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Къехь…',
  loadError: 'Къэхьын хъуакъым',
  retry: 'Аргуэру щӀэдзэж',
  rename: 'ЦӀэр зэхъуэкӀ: {label}',
  moved: '{label}: ягъэкӀуэтащ',
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Нэхъыщхьэр',
});

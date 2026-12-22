// Armenian (Eastern) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Էջերի նավարկում',
  firstPage: 'Առաջին էջ',
  previousPage: 'Նախորդ էջ',
  nextPage: 'Հաջորդ էջ',
  lastPage: 'Վերջին էջ',
  previousPages: 'Նախորդ էջերը',
  nextPages: 'Հաջորդ էջերը',
  pageButton: 'Էջ {page}',
  pageLabel: '',
  pagerInfo: 'Էջ {page} / {pageCount}',
  pagerInfoUnknown: 'Էջ {page}',
  pagerItems: '({count} տարր)',
  pageSize: 'Տարրեր մեկ էջում',
  allItems: 'Բոլորը',
  goToPage: 'Անցնել էջին',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Նավարկման ուղի',
  ellipsis: 'Ցույց տալ ուղու թաքցված տարրերը',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'կարուսել',
  slide: 'սլայդ',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'Նախորդ սլայդը',
  next: 'Հաջորդ սլայդը',
  play: 'Սկսել սլայդների ավտոմատ ցուցադրումը',
  pause: 'Կանգնեցնել սլայդների ավտոմատ ցուցադրումը',
  indicators: 'Ընտրել ցուցադրվող սլայդը',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Սլայդ ${index}՝ ${label}` : `Սլայդ ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Կողագոտի',
  toggle: 'Ցույց տալ կամ թաքցնել կողագոտին',
  collapse: 'Ծալել կողագոտին',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Ոչ պարտադիր',
  invalid: 'Սխալ',
  completed: 'Ավարտված է',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Ոլորել ներդիրները հետ',
  scrollForward: 'Ոլորել ներդիրները առաջ',
  moreTabs: 'Այլ ներդիրներ',
  close: 'Փակել',
  addTab: 'Ավելացնել ներդիր',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Ավելին',
  scrollBack: 'Ոլորել հետ',
  scrollForward: 'Ոլորել առաջ',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Բեռնվում է…',
  loadError: 'Չհաջողվեց բեռնել',
  retry: 'Նորից փորձել',
  rename: 'Վերանվանել «{label}»',
  moved: { '=1': 'Տեղափոխված է՝ {label}', one: 'Տեղափոխված է {count} տարր', other: 'Տեղափոխված է {count} տարր' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Հիմնական',
});

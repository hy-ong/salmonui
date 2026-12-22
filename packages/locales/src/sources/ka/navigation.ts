// Georgian (Mkhedruli) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'გვერდების ნავიგაცია',
  firstPage: 'პირველი გვერდი',
  previousPage: 'წინა გვერდი',
  nextPage: 'შემდეგი გვერდი',
  lastPage: 'ბოლო გვერდი',
  previousPages: 'წინა გვერდები',
  nextPages: 'შემდეგი გვერდები',
  pageButton: 'გვერდი {page}',
  pageLabel: '',
  pagerInfo: 'გვერდი {page} / {pageCount}',
  pagerInfoUnknown: 'გვერდი {page}',
  pagerItems: '({count} ელემენტი)',
  pageSize: 'ელემენტები გვერდზე',
  allItems: 'ყველა',
  goToPage: 'გვერდზე გადასვლა',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'ნავიგაციის გზა',
  ellipsis: 'გზის დამალული ნაწილების ჩვენება',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'კარუსელი',
  slide: 'სლაიდი',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'წინა სლაიდი',
  next: 'შემდეგი სლაიდი',
  play: 'სლაიდების ავტომატური ჩვენების დაწყება',
  pause: 'სლაიდების ავტომატური ჩვენების შეჩერება',
  indicators: 'აირჩიეთ საჩვენებელი სლაიდი',
  indicator: (index: number, _total: number, label?: string): string => (label ? `სლაიდი ${index}: ${label}` : `სლაიდი ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'გვერდითი პანელი',
  toggle: 'გვერდითი პანელის ჩვენება ან დამალვა',
  collapse: 'გვერდითი პანელის ჩაკეცვა',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'არასავალდებულო',
  invalid: 'შეცდომა',
  completed: 'დასრულებულია',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'ჩანართების უკან გადაადგილება',
  scrollForward: 'ჩანართების წინ გადაადგილება',
  moreTabs: 'სხვა ჩანართები',
  close: 'დახურვა',
  addTab: 'ჩანართის დამატება',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'სხვა',
  scrollBack: 'უკან გადაადგილება',
  scrollForward: 'წინ გადაადგილება',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'იტვირთება…',
  loadError: 'ჩატვირთვა ვერ მოხერხდა',
  retry: 'ხელახლა ცდა',
  rename: 'სახელის შეცვლა: {label}',
  moved: { one: 'გადატანილია: {label}', other: 'გადატანილია {count} ელემენტი' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'მთავარი',
});

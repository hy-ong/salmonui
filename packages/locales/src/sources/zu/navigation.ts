// Zulu text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Ukuhlukaniswa kwamakhasi',
  firstPage: 'Ikhasi lokuqala',
  previousPage: 'Ikhasi elidlule',
  nextPage: 'Ikhasi elilandelayo',
  lastPage: 'Ikhasi lokugcina',
  previousPages: 'Amakhasi adlule',
  nextPages: 'Amakhasi alandelayo',
  pageButton: 'Ikhasi {page}',
  pageLabel: '',
  pagerInfo: 'Ikhasi {page} / {pageCount}',
  pagerInfoUnknown: 'Ikhasi {page}',
  pagerItems: { one: '({count} into)', other: '({count} izinto)' },
  pageSize: 'Izinto ekhasini ngalinye',
  allItems: 'Konke',
  goToPage: 'Yiya ekhasini',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Indlela yokuzulazula',
  ellipsis: 'Bonisa izingxenye ezifihliwe zendlela',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'umbukiso wezithombe',
  slide: 'isilayidi',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'Isilayidi esidlule',
  next: 'Isilayidi esilandelayo',
  play: 'Qala umbukiso ozenzakalelayo',
  pause: 'Misa umbukiso ozenzakalelayo',
  indicators: 'Khetha isilayidi ozosibonisa',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Isilayidi ${index}: ${label}` : `Isilayidi ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Ibha eseceleni',
  toggle: 'Vula noma uvale ibha eseceleni',
  collapse: 'Goqa ibha eseceleni',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Kuyazikhethela',
  invalid: 'Iphutha',
  completed: 'Kuqediwe',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Skrolela amathebhu emuva',
  scrollForward: 'Skrolela amathebhu phambili',
  moreTabs: 'Amanye amathebhu',
  close: 'Vala',
  addTab: 'Engeza ithebhu',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Okunye',
  scrollBack: 'Skrolela emuva',
  scrollForward: 'Skrolela phambili',
});

// A moved count is never 0, so `one` is exactly 1 and names the item.
export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Iyalayisha…',
  loadError: 'Yehlulekile ukulayisha',
  retry: 'Zama futhi',
  rename: 'Qamba kabusha: {label}',
  moved: { one: 'Kuhanjisiwe: {label}', other: 'Kuhanjiswe {count} izinto' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Imenyu enkulu',
});

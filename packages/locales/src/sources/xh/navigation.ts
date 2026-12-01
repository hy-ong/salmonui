// Xhosa text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Amaphepha',
  firstPage: 'Iphepha lokuqala',
  previousPage: 'Iphepha elingaphambili',
  nextPage: 'Iphepha elilandelayo',
  lastPage: 'Iphepha lokugqibela',
  previousPages: 'Amaphepha angaphambili',
  nextPages: 'Amaphepha alandelayo',
  pageButton: 'Iphepha {page}',
  pageLabel: '',
  pagerInfo: 'Iphepha {page} kwama-{pageCount}',
  pagerInfoUnknown: 'Iphepha {page}',
  pagerItems: { one: '(into enye)', other: '(izinto ezi-{count})' },
  pageSize: 'Izinto kwiphepha ngalinye',
  allItems: 'Zonke',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Umendo wokuhamba',
  ellipsis: 'Bonisa iinxalenye zomendo ezifihliweyo',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'umboniso wezilayidi',
  slide: 'isilayidi',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} kwe-${total}` : `${index} kwe-${total}`),
  previous: 'Isilayidi esingaphambili',
  next: 'Isilayidi esilandelayo',
  play: 'Qalisa umboniso wezilayidi ozenzekelayo',
  pause: 'Misa umboniso wezilayidi ozenzekelayo',
  indicators: 'Khetha isilayidi oza kusibonisa',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Isilayidi ${index}: ${label}` : `Isilayidi ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Ibha esecaleni',
  toggle: 'Bonisa okanye ufihle ibha esecaleni',
  collapse: 'Songa ibha esecaleni',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Akunyanzelekanga',
  invalid: 'Impazamo',
  completed: 'Kugqityiwe',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Skrolela iithebhu emva',
  scrollForward: 'Skrolela iithebhu phambili',
  moreTabs: 'Iithebhu ezingakumbi',
  close: 'Vala',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Okungakumbi',
  scrollBack: 'Skrolela emva',
  scrollForward: 'Skrolela phambili',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Iyalayisha…',
  loadError: 'Ukulayisha akuphumelelanga',
  retry: 'Zama kwakhona',
  rename: 'Tshintsha igama: {label}',
  moved: { one: 'Kushukunyisiwe: {label}', other: 'Kushukunyiswe izinto ezi-{count}' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Eyona menyu',
});

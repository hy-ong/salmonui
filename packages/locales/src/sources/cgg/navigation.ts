// Chiga (Rukiga) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Empapura',
  firstPage: 'Orupapura rw’okubanza',
  previousPage: 'Orupapura orwabanza',
  nextPage: 'Orupapura orurikukurataho',
  lastPage: 'Orupapura rw’aheru',
  previousPages: 'Empapura ezaabanza',
  nextPages: 'Empapura ezirikukurataho',
  pageButton: 'Orupapura {page}',
  pageLabel: '',
  pagerInfo: 'Orupapura {page} / {pageCount}',
  pagerInfoUnknown: 'Orupapura {page}',
  pagerItems: { one: '(ebintu: {count})', other: '(ebintu: {count})' },
  pageSize: 'Ebintu aha rupapura',
  allItems: 'Byona',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Omuhanda w’empapura',
  ellipsis: 'Yoreka ebishereikire',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'ebishushani ebirikuhinduka',
  slide: 'ekishushani',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'Ekishushani ekyabanza',
  next: 'Ekishushani ekirikukurataho',
  play: 'Tandika kworeka ebishushani byonka',
  pause: 'Yemeza kworeka ebishushani byonka',
  indicators: 'Toorana ekishushani eky’okworeka',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Ekishushani ${index}: ${label}` : `Ekishushani ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Ekicweka ky’oruhande',
  toggle: 'Yoreka nari shereka ekicweka ky’oruhande',
  collapse: 'Kunja ekicweka ky’oruhande',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Tikiri ky’obugyemu',
  invalid: 'Enshobe',
  completed: 'Kihwire',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Garura ebicweka enyuma',
  scrollForward: 'Twara ebicweka omumaisho',
  moreTabs: 'Ebicweka ebindi',
  close: 'Kinga',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Ebindi',
  scrollBack: 'Garuka enyuma',
  scrollForward: 'Za omumaisho',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Nikireetwa…',
  loadError: 'Kureeta kwangire',
  retry: 'Ongera ogyezeho',
  rename: 'Hindura eiziina: {label}',
  moved: { one: 'Kyajunjuzirwe: {label}', other: 'Byajunjuzirwe: {label}' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Menyu enkuru',
});

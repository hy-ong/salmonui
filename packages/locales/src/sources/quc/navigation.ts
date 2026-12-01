// K'iche' text of the @salmonui/navigation families (ALMG spelling, Guatemala).
// K'iche' has no plural forms in CLDR; a single moved tree item is named
// with "=1".

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: "Taq uxaq",
  firstPage: "Nab'e uxaq",
  previousPage: "Uxaq xik'ow",
  nextPage: "Uxaq kpetik",
  lastPage: "K'isb'al uxaq",
  previousPages: "Taq uxaq xe'ik'ow",
  nextPages: "Taq uxaq kepetik",
  pageButton: "Uxaq {page}",
  pageLabel: "",
  pagerInfo: "{page} chi kech {pageCount} uxaq",
  pagerInfoUnknown: "Uxaq {page}",
  pagerItems: { other: "({count} jastaq)" },
  pageSize: "Jastaq pa jun uxaq",
  allItems: "Ronojel",
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: "Retal b'ey",
  ellipsis: "Chak'utu' ri taq retal b'ey ewam",
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: "carrusel",
  slide: "wachib'al",
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} chi kech ${total}` : `${index} chi kech ${total}`),
  previous: "Wachib'al xik'ow",
  next: "Wachib'al kpetik",
  play: "Chatikib'a' ri uk'utik wachib'al pa utukel",
  pause: "Chatanab'a' ri uk'utik wachib'al pa utukel",
  indicators: "Chacha' ri wachib'al kak'utik",
  indicator: (index: number, _total: number, label?: string): string => (label ? `Wachib'al ${index}: ${label}` : `Wachib'al ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: "Ch'akap chuxkut",
  toggle: "Chak'utu' on chewaj ri ch'akap chuxkut",
  collapse: "Chatz'apij ri ch'akap chuxkut",
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: "Man rajawaxik ta",
  invalid: "Sachoj",
  completed: "B'anom chik",
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: "Chasilob'a' ri taq pestaña chi rij",
  scrollForward: "Chasilob'a' ri taq pestaña chuwach",
  moreTabs: "Ch'aqa' chik pestaña",
  close: "Chatz'apij",
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: "Ch'aqa' chik",
  scrollBack: "Chasilob'a' chi rij",
  scrollForward: "Chasilob'a' chuwach",
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: "Kak'am loq…",
  loadError: "Man xk'am ta loq",
  retry: "Chatijtob'ej chik",
  rename: "Chajala' ub'i' {label}",
  moved: { '=1': "{label} xsilob'axik", other: "{count} jastaq xesilob'axik" },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: "Nim cholb'al",
});

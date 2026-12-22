// Hungarian text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Lapozás',
  firstPage: 'Első oldal',
  previousPage: 'Előző oldal',
  nextPage: 'Következő oldal',
  lastPage: 'Utolsó oldal',
  previousPages: 'Előző oldalak',
  nextPages: 'Következő oldalak',
  pageButton: '{page}. oldal',
  pageLabel: '',
  pagerInfo: '{page}. oldal, összesen: {pageCount}',
  pagerInfoUnknown: '{page}. oldal',
  pagerItems: '({count} elem)',
  pageSize: 'Elemek oldalanként',
  allItems: 'Összes',
  goToPage: 'Ugrás oldalra',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Navigációs útvonal',
  ellipsis: 'Rejtett útvonalelemek megjelenítése',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'diasor',
  slide: 'dia',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'Előző dia',
  next: 'Következő dia',
  play: 'Automatikus diavetítés indítása',
  pause: 'Automatikus diavetítés leállítása',
  indicators: 'Megjelenítendő dia kiválasztása',
  indicator: (index: number, _total: number, label?: string): string => (label ? `${index}. dia: ${label}` : `${index}. dia`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Oldalsáv',
  toggle: 'Oldalsáv megjelenítése vagy elrejtése',
  collapse: 'Oldalsáv összecsukása',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Nem kötelező',
  invalid: 'Hiba',
  completed: 'Kész',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Lapfülek görgetése visszafelé',
  scrollForward: 'Lapfülek görgetése előre',
  moreTabs: 'További lapfülek',
  close: 'Bezárás',
  addTab: 'Lapfül hozzáadása',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Továbbiak',
  scrollBack: 'Görgetés visszafelé',
  scrollForward: 'Görgetés előre',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Betöltés…',
  loadError: 'Nem sikerült betölteni',
  retry: 'Újra',
  rename: 'Átnevezés: {label}',
  moved: { one: 'Áthelyezve: {label}', other: '{count} elem áthelyezve' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Fő',
});

// Quechua text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Panqakuna',
  firstPage: 'Qallariq panqa',
  previousPage: 'Ñawpaq panqa',
  nextPage: 'Qatiq panqa',
  lastPage: 'Qipa panqa',
  previousPages: 'Ñawpaq panqakuna',
  nextPages: 'Qatiq panqakuna',
  pageButton: 'Panqa {page}',
  pageLabel: '',
  pagerInfo: 'Panqa {page}, llapan {pageCount}',
  pagerInfoUnknown: 'Panqa {page}',
  pagerItems: '(kaqkuna: {count})',
  pageSize: 'Sapa panqapi kaqkuna',
  allItems: 'Llapan',
  goToPage: 'Panqaman riy',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Purisqa ñan',
  ellipsis: 'Pakasqa ñanta rikuchiy',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'muyuq rikuchina',
  slide: 'rikuchina',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index}, llapan ${total}` : `${index}, llapan ${total}`),
  previous: 'Ñawpaq rikuchina',
  next: 'Qatiq rikuchina',
  play: 'Kikinmanta rikuchiyta qallariy',
  pause: 'Kikinmanta rikuchiyta sayachiy',
  indicators: 'Mayqin rikuchinata qawanaykipaq akllay',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Rikuchina ${index}: ${label}` : `Rikuchina ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Waqta panil',
  toggle: 'Waqta panilta rikuchiy utaq pakay',
  collapse: 'Waqta panilta pataray',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Munaspalla',
  invalid: 'Pantay',
  completed: 'Tukusqa',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Pistañakunata ñawpaqman suchuchiy',
  scrollForward: 'Pistañakunata qatiqman suchuchiy',
  moreTabs: 'Aswan pistañakuna',
  close: 'Wichqay',
  addTab: 'Pistañata yapay',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Astawan',
  scrollBack: 'Ñawpaqman suchuchiy',
  scrollForward: 'Qatiqman suchuchiy',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Apamukuchkan…',
  loadError: 'Manam apamukurqanchu',
  retry: 'Yapamanta kallpachakuy',
  rename: 'Sutinta hukchay: {label}',
  moved: { '=1': 'Kuyuchisqa: {label}', other: 'Kuyuchisqa kaqkuna: {count}' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Umalliq akllanakuna',
});

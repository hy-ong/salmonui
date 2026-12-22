// Estonian text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Lehitsemine',
  firstPage: 'Esimene leht',
  previousPage: 'Eelmine leht',
  nextPage: 'Järgmine leht',
  lastPage: 'Viimane leht',
  previousPages: 'Eelmised lehed',
  nextPages: 'Järgmised lehed',
  pageButton: 'Leht {page}',
  pageLabel: '',
  pagerInfo: 'Leht {page}/{pageCount}',
  pagerInfoUnknown: 'Leht {page}',
  pagerItems: { one: '(1 üksus)', other: '({count} üksust)' },
  pageSize: 'Üksusi lehel',
  allItems: 'Kõik',
  goToPage: 'Liigu lehele',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Navigeerimistee',
  ellipsis: 'Kuva tee peidetud osad',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'karussell',
  slide: 'slaid',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index}/${total}` : `${index}/${total}`),
  previous: 'Eelmine slaid',
  next: 'Järgmine slaid',
  play: 'Käivita automaatne slaidiseanss',
  pause: 'Peata automaatne slaidiseanss',
  indicators: 'Vali kuvatav slaid',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Slaid ${index}: ${label}` : `Slaid ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Külgriba',
  toggle: 'Kuva või peida külgriba',
  collapse: 'Ahenda külgriba',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Valikuline',
  invalid: 'Viga',
  completed: 'Lõpetatud',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Keri vahekaarte tagasi',
  scrollForward: 'Keri vahekaarte edasi',
  moreTabs: 'Rohkem vahekaarte',
  close: 'Sule',
  addTab: 'Lisa vahekaart',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Rohkem',
  scrollBack: 'Keri tagasi',
  scrollForward: 'Keri edasi',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Laadimine…',
  loadError: 'Laadimine nurjus',
  retry: 'Proovi uuesti',
  rename: 'Nimeta ümber: {label}',
  moved: { one: 'Teisaldatud: {label}', other: 'Teisaldatud {count} üksust' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Peamenüü',
});

// Hausa text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Kewaya shafuka',
  firstPage: 'Shafin farko',
  previousPage: 'Shafin baya',
  nextPage: 'Shafi na gaba',
  lastPage: 'Shafin ƙarshe',
  previousPages: 'Shafukan baya',
  nextPages: 'Shafuka na gaba',
  pageButton: 'Shafi na {page}',
  pageLabel: '',
  pagerInfo: 'Shafi na {page} cikin {pageCount}',
  pagerInfoUnknown: 'Shafi na {page}',
  pagerItems: { one: '(abu {count})', other: '(abubuwa {count})' },
  pageSize: 'Yawan abubuwa a kowane shafi',
  allItems: 'Duka',
  goToPage: 'Je zuwa shafi',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Hanyar shafi',
  ellipsis: 'Nuna ɓoyayyun matakan hanyar shafi',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'jerin silaidi mai juyawa',
  slide: 'silaidi',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} cikin ${total}` : `${index} cikin ${total}`),
  previous: 'Silaidin baya',
  next: 'Silaidi na gaba',
  play: 'Fara nuna silaidi kai tsaye',
  pause: 'Dakatar da nuna silaidi kai tsaye',
  indicators: 'Zaɓi silaidin da za a nuna',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Silaidi na ${index}: ${label}` : `Silaidi na ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Sandar gefe',
  toggle: 'Nuna ko ɓoye sandar gefe',
  collapse: 'Naɗe sandar gefe',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Ba dole ba',
  invalid: 'Kuskure',
  completed: 'An kammala',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Gungura shafukan tab baya',
  scrollForward: 'Gungura shafukan tab gaba',
  moreTabs: 'Ƙarin shafukan tab',
  close: 'Rufe',
  addTab: 'Ƙara shafin tab',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Ƙari',
  scrollBack: 'Gungura baya',
  scrollForward: 'Gungura gaba',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Ana lodawa…',
  loadError: 'An kasa lodawa',
  retry: 'Sake gwadawa',
  rename: 'Sauya sunan {label}',
  moved: { one: 'An matsar da {label}', other: 'An matsar da abubuwa {count}' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Babban menu',
});

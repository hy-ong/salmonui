// Albanian text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Faqosja',
  firstPage: 'Faqja e parë',
  previousPage: 'Faqja e mëparshme',
  nextPage: 'Faqja tjetër',
  lastPage: 'Faqja e fundit',
  previousPages: 'Faqet e mëparshme',
  nextPages: 'Faqet pasuese',
  pageButton: 'Faqja {page}',
  pageLabel: '',
  pagerInfo: 'Faqja {page} nga {pageCount}',
  pagerInfoUnknown: 'Faqja {page}',
  pagerItems: { one: '(1 element)', other: '({count} elemente)' },
  pageSize: 'Elemente për faqe',
  allItems: 'Të gjitha',
  goToPage: 'Kalo te faqja',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Shtegu i navigimit',
  ellipsis: 'Shfaq pjesët e fshehura të shtegut',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'karusel',
  slide: 'diapozitiv',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} nga ${total}` : `${index} nga ${total}`),
  previous: 'Diapozitivi i mëparshëm',
  next: 'Diapozitivi tjetër',
  play: 'Nis shfaqjen automatike',
  pause: 'Ndalo shfaqjen automatike',
  indicators: 'Zgjidh diapozitivin që do të shfaqet',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Diapozitivi ${index}: ${label}` : `Diapozitivi ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Shiriti anësor',
  toggle: 'Shfaq ose fshih shiritin anësor',
  collapse: 'Palos shiritin anësor',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Opsional',
  invalid: 'Gabim',
  completed: 'Përfunduar',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Lëviz skedat prapa',
  scrollForward: 'Lëviz skedat përpara',
  moreTabs: 'Më shumë skeda',
  close: 'Mbyll',
  addTab: 'Shto skedë',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Më shumë',
  scrollBack: 'Lëviz prapa',
  scrollForward: 'Lëviz përpara',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Po ngarkohet…',
  loadError: 'Ngarkimi dështoi',
  retry: 'Provo përsëri',
  rename: 'Riemërto: {label}',
  moved: { '=1': 'U zhvendos: {label}', one: 'U zhvendos {count} element', other: 'U zhvendosën {count} elemente' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Menyja kryesore',
});

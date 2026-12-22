// Latvian text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Lapošana',
  firstPage: 'Pirmā lapa',
  previousPage: 'Iepriekšējā lapa',
  nextPage: 'Nākamā lapa',
  lastPage: 'Pēdējā lapa',
  previousPages: 'Iepriekšējās lapas',
  nextPages: 'Nākamās lapas',
  pageButton: '{page}. lapa',
  pageLabel: '',
  pagerInfo: '{page}. lapa no {pageCount}',
  pagerInfoUnknown: '{page}. lapa',
  pagerItems: { zero: '({count} vienumu)', one: '({count} vienums)', other: '({count} vienumi)' },
  pageSize: 'Vienumi lapā',
  allItems: 'Visi',
  goToPage: 'Pāriet uz lapu',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Navigācijas ceļš',
  ellipsis: 'Rādīt paslēptos ceļa posmus',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'karuselis',
  slide: 'slaids',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} no ${total}` : `${index} no ${total}`),
  previous: 'Iepriekšējais slaids',
  next: 'Nākamais slaids',
  play: 'Sākt automātisko slaidrādi',
  pause: 'Apturēt automātisko slaidrādi',
  indicators: 'Izvēlēties rādāmo slaidu',
  indicator: (index: number, _total: number, label?: string): string => (label ? `${index}. slaids: ${label}` : `${index}. slaids`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Sānjosla',
  toggle: 'Rādīt vai paslēpt sānjoslu',
  collapse: 'Sakļaut sānjoslu',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Neobligāti',
  invalid: 'Kļūda',
  completed: 'Pabeigts',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Ritināt cilnes atpakaļ',
  scrollForward: 'Ritināt cilnes uz priekšu',
  moreTabs: 'Citas cilnes',
  close: 'Aizvērt',
  addTab: 'Pievienot cilni',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Vairāk',
  scrollBack: 'Ritināt atpakaļ',
  scrollForward: 'Ritināt uz priekšu',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Notiek ielāde…',
  loadError: 'Neizdevās ielādēt',
  retry: 'Mēģināt vēlreiz',
  rename: 'Pārdēvēt: {label}',
  moved: {
    '=1': 'Pārvietots: {label}',
    zero: 'Pārvietoti {count} vienumi',
    one: 'Pārvietots {count} vienums',
    other: 'Pārvietoti {count} vienumi',
  },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Galvenā izvēlne',
});

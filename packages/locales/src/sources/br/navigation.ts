// Breton text of the @salmonui/navigation families (peurunvan spelling). The
// pager has its own plural formatter (no "=1"); "elfenn" (item) never
// mutates, so only `many` (millions) differs.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Pajennaozañ',
  firstPage: 'Pajenn gentañ',
  previousPage: 'Pajenn a-raok',
  nextPage: 'Pajenn war-lerc’h',
  lastPage: 'Pajenn ziwezhañ',
  previousPages: 'Pajennoù a-raok',
  nextPages: 'Pajennoù war-lerc’h',
  pageButton: 'Pajenn {page}',
  pageLabel: '',
  pagerInfo: 'Pajenn {page} diwar {pageCount}',
  pagerInfoUnknown: 'Pajenn {page}',
  pagerItems: { one: '({count} elfenn)', two: '({count} elfenn)', few: '({count} elfenn)', many: '({count} a elfennoù)', other: '({count} elfenn)' },
  pageSize: 'Elfennoù dre bajenn',
  allItems: 'Pep tra',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Neudenn Ariane',
  ellipsis: 'Diskouez an elfennoù kuzhet',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'karrusell',
  slide: 'treyonenn',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} diwar ${total}` : `${index} diwar ${total}`),
  previous: 'Treyonenn a-raok',
  next: 'Treyonenn war-lerc’h',
  play: 'Kregiñ gant an diskouez emgefreek',
  pause: 'Paouez gant an diskouez emgefreek',
  indicators: 'Dibab an dreyonenn da ziskouez',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Treyonenn ${index}: ${label}` : `Treyonenn ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Barrenn gostez',
  toggle: 'Diskouez pe kuzhat ar varrenn gostez',
  collapse: 'Plegañ ar varrenn gostez',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Diret',
  invalid: 'Fazi',
  completed: 'Echu',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Dibunañ an ivinelloù war-gil',
  scrollForward: 'Dibunañ an ivinelloù war-raok',
  moreTabs: 'Muioc’h a ivinelloù',
  close: 'Serriñ',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Muioc’h',
  scrollBack: 'Dibunañ war-gil',
  scrollForward: 'Dibunañ war-raok',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'O kargañ…',
  loadError: 'C’hwitet eo ar c’hargañ',
  retry: 'Klask en-dro',
  rename: 'Adenvel {label}',
  moved: {
    '=1': '{label} dilec’hiet',
    one: '{count} elfenn dilec’hiet',
    two: '{count} elfenn dilec’hiet',
    few: '{count} elfenn dilec’hiet',
    many: '{count} a elfennoù dilec’hiet',
    other: '{count} elfenn dilec’hiet',
  },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Pennañ',
});

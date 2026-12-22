// Scottish Gaelic text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Duilleagan',
  firstPage: 'A’ chiad duilleag',
  previousPage: 'An duilleag roimhe',
  nextPage: 'An ath-dhuilleag',
  lastPage: 'An duilleag mu dheireadh',
  previousPages: 'Na duilleagan roimhe',
  nextPages: 'Na h-ath-dhuilleagan',
  pageButton: 'Duilleag {page}',
  pageLabel: '',
  pagerInfo: 'Duilleag {page} à {pageCount}',
  pagerInfoUnknown: 'Duilleag {page}',
  pagerItems: { one: '({count} nì)', two: '({count} nì)', few: '({count} nithean)', other: '({count} nì)' },
  pageSize: 'Nithean air gach duilleag',
  allItems: 'Na h-uile',
  goToPage: 'Leum gu duilleag',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Slighe seòladaireachd',
  ellipsis: 'Seall na ceumannan falaichte',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'timcheallan',
  slide: 'sleamhnag',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} à ${total}` : `${index} à ${total}`),
  previous: 'An t-sleamhnag roimhe',
  next: 'An ath-shleamhnag',
  play: 'Tòisich an taisbeanadh fèin-obrachail',
  pause: 'Stad an taisbeanadh fèin-obrachail',
  indicators: 'Tagh sleamhnag ri shealltainn',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Sleamhnag ${index}: ${label}` : `Sleamhnag ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Bàr-taoibh',
  toggle: 'Seall no falaich am bàr-taoibh',
  collapse: 'Co-theannaich am bàr-taoibh',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Roghainneil',
  invalid: 'Mearachd',
  completed: 'Coileanta',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Sgrolaich na tabaichean air ais',
  scrollForward: 'Sgrolaich na tabaichean air adhart',
  moreTabs: 'Barrachd thabaichean',
  close: 'Dùin',
  addTab: 'Cuir taba ris',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Barrachd',
  scrollBack: 'Sgrolaich air ais',
  scrollForward: 'Sgrolaich air adhart',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Ga luchdadh…',
  loadError: 'Cha deach a luchdadh',
  retry: 'Feuch ris a-rithist',
  rename: 'Cuir ainm ùr air {label}',
  moved: {
    '=1': 'Chaidh {label} a ghluasad',
    one: 'Chaidh {count} nì a ghluasad',
    two: 'Chaidh {count} nì a ghluasad',
    few: 'Chaidh {count} nithean a ghluasad',
    other: 'Chaidh {count} nì a ghluasad',
  },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Prìomh chlàr-taice',
});

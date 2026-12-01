// Kuvi (Latin script) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Pej',
  firstPage: 'Pratham pej',
  previousPage: 'Purba pej',
  nextPage: 'Āgāmī pej',
  lastPage: 'Sesa pej',
  previousPages: 'Purba pej sabu',
  nextPages: 'Āgāmī pej sabu',
  pageButton: 'Pej {page}',
  pageLabel: '',
  pagerInfo: 'Pej {page} / {pageCount}',
  pagerInfoUnknown: 'Pej {page}',
  pagerItems: '({count} jinis)',
  pageSize: 'Pej ti jinis',
  allItems: 'Sabu',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Bāṭa chihna',
  ellipsis: 'Lukā bāṭa chihna dekhā kimu',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'slāiḍ pradarsan',
  slide: 'slāiḍ',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'Purba slāiḍ',
  next: 'Āgāmī slāiḍ',
  play: 'Nijē slāiḍ pradarsan ārambha kimu',
  pause: 'Nijē slāiḍ pradarsan band kimu',
  indicators: 'Slāiḍ bāchhā kimu',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Slāiḍ ${index}: ${label}` : `Slāiḍ ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Pārsva pyānel',
  toggle: 'Pārsva pyānel kholā aadtẽ band kimu',
  collapse: 'Pārsva pyānel sankuchit kimu',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Ichchhā',
  invalid: 'Bhul',
  completed: 'Sesa',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Ṭab pachha skrōl kimu',
  scrollForward: 'Ṭab āga skrōl kimu',
  moreTabs: 'Adhik ṭab',
  close: 'Band kimu',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Adhik',
  scrollBack: 'Pachha skrōl kimu',
  scrollForward: 'Āga skrōl kimu',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Lōḍ chālu…',
  loadError: 'Lōḍ phel',
  retry: 'Punar chesṭā kimu',
  rename: 'Nām badal kimu: {label}',
  moved: { '=1': '{label}: ghunchā sesa', other: 'Ghunchā sesa: {count} jinis' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Mukhya',
});

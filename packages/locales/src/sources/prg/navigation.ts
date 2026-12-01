// Old Prussian (revived) text of the @salmonui/navigation families.
// Plural forms: `one` (1, 21, 31...) takes the singular, `zero` (0, 10-20,
// 30...) and `other` take the plural.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Lāpu perwaidinsna',
  firstPage: 'Pirmā lāpa',
  previousPage: 'Pirsdaumā lāpa',
  nextPage: 'Tālā lāpa',
  lastPage: 'Panzdaumā lāpa',
  previousPages: 'Pirsdaumas lāpas',
  nextPages: 'Tālas lāpas',
  pageButton: 'Lāpa {page}',
  pageLabel: '',
  pagerInfo: 'Lāpa {page} is {pageCount}',
  pagerInfoUnknown: 'Lāpa {page}',
  pagerItems: { zero: '({count} dāiktai)', one: '({count} dāikts)', other: '({count} dāiktai)' },
  pageSize: 'Dāiktai na lāpan',
  allItems: 'Wissai',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Pēda',
  ellipsis: 'Pawaidint paslēptans pēdas dālans',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'karusels',
  slide: 'slaids',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} is ${total}` : `${index} is ${total}`),
  previous: 'Pirsdaums slaids',
  next: 'Tālis slaids',
  play: 'Prasīdint swaīwartinsnan',
  pause: 'Apstātint swaīwartinsnan',
  indicators: 'Isrīnkt slaidan per pawaidinsnan',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Slaids ${index}: ${label}` : `Slaids ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Šālis lentā',
  toggle: 'Pawaidint anga paslēpt šālis lentan',
  collapse: 'Uzwērt šālis lentan',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Iz kwāitas',
  invalid: 'Blānda',
  completed: 'Isdīlintan',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Pernest kārtelins atpakkan',
  scrollForward: 'Pernest kārtelins prīsdan',
  moreTabs: 'Daūgis kārtelai',
  close: 'Uzwērt',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Daūgis',
  scrollBack: 'Pernest atpakkan',
  scrollForward: 'Pernest prīsdan',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Pakrāusnā…',
  loadError: 'Ni mazīngi pakrāut',
  retry: 'Pērbandīt',
  rename: 'Pomaīnint emnen: {label}',
  moved: {
    '=1': '{label} pernests',
    zero: '{count} dāiktai pernestai',
    one: '{count} dāikts pernests',
    other: '{count} dāiktai pernestai',
  },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Galwas menū',
});

// Norwegian (Bokmål) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Sidenavigering',
  firstPage: 'Første side',
  previousPage: 'Forrige side',
  nextPage: 'Neste side',
  lastPage: 'Siste side',
  previousPages: 'Forrige sider',
  nextPages: 'Neste sider',
  pageButton: 'Side {page}',
  pageLabel: '',
  pagerInfo: 'Side {page} av {pageCount}',
  pagerInfoUnknown: 'Side {page}',
  pagerItems: { one: '(1 element)', other: '({count} elementer)' },
  pageSize: 'Elementer per side',
  allItems: 'Alle',
  goToPage: 'Gå til side',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Brødsmulesti',
  ellipsis: 'Vis skjulte nivåer i brødsmulestien',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'karusell',
  slide: 'lysbilde',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} av ${total}` : `${index} av ${total}`),
  previous: 'Forrige lysbilde',
  next: 'Neste lysbilde',
  play: 'Start automatisk lysbildevisning',
  pause: 'Stopp automatisk lysbildevisning',
  indicators: 'Velg lysbildet som skal vises',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Lysbilde ${index}: ${label}` : `Lysbilde ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Sidefelt',
  toggle: 'Vis eller skjul sidefeltet',
  collapse: 'Fold sammen sidefeltet',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Valgfritt',
  invalid: 'Feil',
  completed: 'Fullført',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Rull fanene bakover',
  scrollForward: 'Rull fanene fremover',
  moreTabs: 'Flere faner',
  close: 'Lukk',
  addTab: 'Legg til fane',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Mer',
  scrollBack: 'Rull bakover',
  scrollForward: 'Rull fremover',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Laster inn …',
  loadError: 'Innlastingen mislyktes',
  retry: 'Prøv på nytt',
  rename: 'Gi nytt navn til {label}',
  moved: { one: '{label} er flyttet', other: '{count} elementer er flyttet' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Hovedmeny',
});

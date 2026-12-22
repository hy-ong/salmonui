// Hindi (Latin script) text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Pages ka navigation',
  firstPage: 'Pehla page',
  previousPage: 'Pichhla page',
  nextPage: 'Agla page',
  lastPage: 'Aakhri page',
  previousPages: 'Pichhle pages',
  nextPages: 'Agle pages',
  pageButton: 'Page {page}',
  pageLabel: '',
  pagerInfo: '{pageCount} mein se page {page}',
  pagerInfoUnknown: 'Page {page}',
  pagerItems: { one: '({count} item)', other: '({count} items)' },
  pageSize: 'Har page par items',
  allItems: 'Sabhi',
  goToPage: 'Page par jaayein',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Breadcrumb',
  ellipsis: 'Chhupe hue breadcrumbs dikhaayein',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'carousel',
  slide: 'slide',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${total} mein se ${index}` : `${total} mein se ${index}`),
  previous: 'Pichhli slide',
  next: 'Agli slide',
  play: 'Automatic slide show shuru karein',
  pause: 'Automatic slide show rokein',
  indicators: 'Dikhaane ke liye slide chunein',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Slide ${index}: ${label}` : `Slide ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Sidebar',
  toggle: 'Sidebar dikhaayein ya chhupaayein',
  collapse: 'Sidebar collapse karein',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Zaroori nahin',
  invalid: 'Galti',
  completed: 'Poora hua',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Tabs ko peechhe scroll karein',
  scrollForward: 'Tabs ko aage scroll karein',
  moreTabs: 'Aur tabs',
  close: 'Band karein',
  addTab: 'Tab jodein',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Aur',
  scrollBack: 'Peechhe scroll karein',
  scrollForward: 'Aage scroll karein',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Load ho raha hai…',
  loadError: 'Load nahin ho paaya',
  retry: 'Phir se koshish karein',
  rename: 'Naam badlein: {label}',
  moved: { '=1': 'Jagah badli gayi: {label}', one: '{count} item ki jagah badli gayi', other: '{count} items ki jagah badli gayi' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Mukhya',
});

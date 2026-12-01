// Faroese text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Síðuskifti',
  firstPage: 'Fyrsta síða',
  previousPage: 'Fyrra síða',
  nextPage: 'Næsta síða',
  lastPage: 'Seinasta síða',
  previousPages: 'Fyrru síður',
  nextPages: 'Næstu síður',
  pageButton: 'Síða {page}',
  pageLabel: '',
  pagerInfo: 'Síða {page} av {pageCount}',
  pagerInfoUnknown: 'Síða {page}',
  pagerItems: { one: '({count} lutur)', other: '({count} lutir)' },
  pageSize: 'Lutir á hvørji síðu',
  allItems: 'Allir',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Leiðarvísir',
  ellipsis: 'Vís fjaldu partarnar av leiðini',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'karusell',
  slide: 'mynd',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} av ${total}` : `${index} av ${total}`),
  previous: 'Fyrra mynd',
  next: 'Næsta mynd',
  play: 'Byrja sjálvvirkandi myndasýning',
  pause: 'Steðga sjálvvirkandi myndasýning',
  indicators: 'Vel mynd at vísa',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Mynd ${index}: ${label}` : `Mynd ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Síðustong',
  toggle: 'Vís ella fjal síðustongina',
  collapse: 'Fald síðustongina saman',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Valfrítt',
  invalid: 'Feilur',
  completed: 'Liðugt',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Rull teigarnar aftur',
  scrollForward: 'Rull teigarnar fram',
  moreTabs: 'Fleiri teigar',
  close: 'Lat aftur',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Meira',
  scrollBack: 'Rull aftur',
  scrollForward: 'Rull fram',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Lesur inn…',
  loadError: 'Innlesingin miseydnaðist',
  retry: 'Royn aftur',
  rename: 'Gev nýtt navn: {label}',
  moved: { one: 'Flutt: {label}', other: '{count} lutir fluttir' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Høvuðsvalmynd',
});

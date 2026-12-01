// Anii text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Abɔ',
  firstPage: 'Gʊbɔ asǝbaka',
  previousPage: 'Gʊbɔ gʊboŋoka',
  nextPage: 'Gʊbɔ gʊfɔlɩ',
  lastPage: 'Gʊbɔ kagajala',
  previousPages: 'Abɔ aboŋoka',
  nextPages: 'Abɔ afɔlɩ',
  pageButton: 'Gʊbɔ {page}',
  pageLabel: '',
  pagerInfo: 'Gʊbɔ {page} / {pageCount}',
  pagerInfoUnknown: 'Gʊbɔ {page}',
  pagerItems: '(ajɔkɔ: {count})',
  pageSize: 'Ajɔkɔ gʊbɔ nɩ',
  allItems: 'Ajɔkɔ',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Ʊpeli',
  ellipsis: 'Ŋǝ ʊpeli kagʊsaʊ ba lugo',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'fotoo ɩbʊŋa',
  slide: 'fotoo',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'Fotoo aboŋoka',
  next: 'Fotoo afɔlɩ',
  play: 'Sǝba ifotoo kabʊŋa',
  pause: 'Jide ifotoo kabʊŋa',
  indicators: 'Tɔɔ fotoo',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Fotoo ${index}: ${label}` : `Fotoo ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Gʊsaʊ kagʊbɔ',
  toggle: 'Tine koo rǝŋ gʊsaʊ kagʊbɔ',
  collapse: 'Rǝŋ gʊsaʊ kagʊbɔ',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Kǝ ma sǝra na',
  invalid: 'Ʊpɛɛpɛʊ',
  completed: 'Kǝ bón',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Kɔɔ',
  scrollForward: 'Tsǝ',
  moreTabs: 'Abɔ afɔlɩ',
  close: 'Rǝŋ',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Ajɔkɔ afɔlɩ',
  scrollBack: 'Kɔɔ',
  scrollForward: 'Tsǝ',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Kǝ tʊ…',
  loadError: 'Kǝ ma tʊ na',
  retry: 'Kɔɔ lee',
  rename: 'Fʊba {label} kagalei',
  moved: { '=1': 'Ba toŋo {label}', zero: 'Ajɔkɔ ba toŋo: {count}', one: 'Ajɔkɔ ba toŋo: {count}', other: 'Ajɔkɔ ba toŋo: {count}' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Ajɔkɔ nsono',
});

// Bambara text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Ɲɛ yɛlɛmali',
  firstPage: 'Ɲɛ fɔlɔ',
  previousPage: 'Ɲɛ tɛmɛnen',
  nextPage: 'Ɲɛ nata',
  lastPage: 'Ɲɛ laban',
  previousPages: 'Ɲɛ tɛmɛnenw',
  nextPages: 'Ɲɛ nataw',
  pageButton: 'Ɲɛ {page}',
  pageLabel: '',
  pagerInfo: '{page} ka bɔ ɲɛ {pageCount} la',
  pagerInfoUnknown: 'Ɲɛ {page}',
  pagerItems: '(fɛn {count})',
  pageSize: 'Fɛn hakɛ ɲɛ kelen kan',
  allItems: 'Bɛɛ',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Taamasira',
  ellipsis: 'Taamasira dogolenw jira',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'ja yɛlɛmatɔ',
  slide: 'ja',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} ka bɔ ${total} la` : `${index} ka bɔ ${total} la`),
  previous: 'Ja tɛmɛnen',
  next: 'Ja nata',
  play: 'Ja yɛlɛmali daminɛ a yɛrɛ ma',
  pause: 'Ja yɛlɛmali jɔ',
  indicators: 'Ja min ka kan ka jira, o sugandi',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Ja ${index}: ${label}` : `Ja ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Kɛrɛfɛ walan',
  toggle: 'Kɛrɛfɛ walan jira walima a dogo',
  collapse: 'Kɛrɛfɛ walan kuru',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'A man wajibi',
  invalid: 'Fili',
  completed: 'A banna',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Ɲɛkunw taa kɔfɛ',
  scrollForward: 'Ɲɛkunw taa ɲɛfɛ',
  moreTabs: 'Ɲɛkun wɛrɛw',
  close: 'Datugu',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Dɔ wɛrɛ',
  scrollBack: 'Taa kɔfɛ',
  scrollForward: 'Taa ɲɛfɛ',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'A bɛ ka doni…',
  loadError: 'A ma se ka doni',
  retry: 'A kɔrɔbɔ tugun',
  rename: 'Tɔgɔ yɛlɛma: {label}',
  moved: { '=1': '{label} lamagara', other: 'Fɛn {count} lamagara' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Lisi kunba',
});

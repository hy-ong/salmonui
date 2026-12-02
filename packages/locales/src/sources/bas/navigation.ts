// Basaa (Ɓàsàa) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Mapep',
  firstPage: 'Lipep li bisu',
  previousPage: 'Lipep li ntagbɛ',
  nextPage: 'Lipep li nlɔ',
  lastPage: 'Lipep li nsɔk',
  previousPages: 'Mapep ma ntagbɛ',
  nextPages: 'Mapep ma nlɔ',
  pageButton: 'Lipep {page}',
  pageLabel: '',
  pagerInfo: 'Lipep {page} / {pageCount}',
  pagerInfoUnknown: 'Lipep {page}',
  pagerItems: '(bijɛ: {count})',
  pageSize: 'Bijɛ i hiki lipep',
  allItems: 'Gwɔbisɛ',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Njɛl',
  ellipsis: 'Ɛba hɔma i nsɔɔba',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'titii i nhiŋgi',
  slide: 'titii',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'Titii i ntagbɛ',
  next: 'Titii i nlɔ',
  play: 'Bɔdɔl ɛba bititii',
  pause: 'Telep ɛba bititii',
  indicators: 'Pɔhɔl titii',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Titii ${index}: ${label}` : `Titii ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Hɔma i ŋkɛ̀ŋ',
  toggle: 'Yibil tɔlɛ yip hɔma i ŋkɛ̀ŋ',
  collapse: 'Yip hɔma i ŋkɛ̀ŋ',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'I nlama bē',
  invalid: 'Ndutu',
  completed: 'I mmal',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Kɛ mbus',
  scrollForward: 'Kɛ bisu',
  moreTabs: 'Mapep mape',
  close: 'Yip',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Ŋgandak',
  scrollBack: 'Kɛ mbus',
  scrollForward: 'Kɛ bisu',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Bɛm…',
  loadError: 'I nlɔ bē',
  retry: 'Nɔɔdɛ ki',
  rename: 'Hɛŋha jôl: {label}',
  moved: '{label}: i ŋkɛ hɔma i mondo',
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Hɔma i ŋgim',
});

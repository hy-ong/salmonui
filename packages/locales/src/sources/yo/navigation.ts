// Yoruba text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Àwọn ojú ìwé',
  firstPage: 'Ojú ìwé àkọ́kọ́',
  previousPage: 'Ojú ìwé tó ṣáájú',
  nextPage: 'Ojú ìwé tó kàn',
  lastPage: 'Ojú ìwé tó kẹ́yìn',
  previousPages: 'Àwọn ojú ìwé tó ṣáájú',
  nextPages: 'Àwọn ojú ìwé tó kàn',
  pageButton: 'Ojú ìwé {page}',
  pageLabel: '',
  pagerInfo: 'Ojú ìwé {page} nínú {pageCount}',
  pagerInfoUnknown: 'Ojú ìwé {page}',
  pagerItems: '(iye ohun: {count})',
  pageSize: 'Iye ohun lójú ìwé kọ̀ọ̀kan',
  allItems: 'Gbogbo rẹ̀',
  goToPage: 'Lọ sí ojú ìwé',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Ipa ọ̀nà ojú ìwé',
  ellipsis: 'Fi apá ipa ọ̀nà tó pa mọ́ hàn',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'àwòrán alátẹ̀léra',
  slide: 'àwòrán',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} nínú ${total}` : `${index} nínú ${total}`),
  previous: 'Àwòrán tó ṣáájú',
  next: 'Àwòrán tó kàn',
  play: 'Bẹ̀rẹ̀ ìyípo àwòrán aládàáṣiṣẹ́',
  pause: 'Dá ìyípo àwòrán aládàáṣiṣẹ́ dúró',
  indicators: 'Yan àwòrán tí o fẹ́ wò',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Àwòrán ${index}: ${label}` : `Àwòrán ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Pánẹ́ẹ̀lì ẹ̀gbẹ́',
  toggle: 'Ṣí tàbí pa pánẹ́ẹ̀lì ẹ̀gbẹ́ dé',
  collapse: 'Ká pánẹ́ẹ̀lì ẹ̀gbẹ́ pọ̀',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Kò pọn dandan',
  invalid: 'Àṣìṣe',
  completed: 'Ó ti parí',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Yí àwọn táàbù padà sẹ́yìn',
  scrollForward: 'Yí àwọn táàbù lọ síwájú',
  moreTabs: 'Àwọn táàbù mìíràn',
  close: 'Pa dé',
  addTab: 'Fi táàbù kún un',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Òmíràn',
  scrollBack: 'Yí padà sẹ́yìn',
  scrollForward: 'Yí lọ síwájú',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Ó ń kó wọlé…',
  loadError: 'Kò lè kó wọlé',
  retry: 'Tún gbìyànjú',
  rename: 'Yí orúkọ {label} padà',
  moved: { '=1': 'A ti sún {label}', other: 'Iye ohun tí a ti sún: {count}' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Àkójọ àṣàyàn pàtàkì',
});

// Kamba (Kikamba) text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Makulasa',
  firstPage: 'Ũkulasa wa mbee',
  previousPage: 'Ũkulasa wa ĩtina',
  nextPage: 'Ũkulasa ũkũatĩĩa',
  lastPage: 'Ũkulasa wa mũthya',
  previousPages: 'Makulasa ma ĩtina',
  nextPages: 'Makulasa makũatĩĩa',
  pageButton: 'Ũkulasa {page}',
  pageLabel: '',
  pagerInfo: 'Ũkulasa {page} katĩ wa {pageCount}',
  pagerInfoUnknown: 'Ũkulasa {page}',
  pagerItems: '(syĩndũ: {count})',
  pageSize: 'Syĩndũ kĩla ũkulasa',
  allItems: 'Syonthe',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Nzĩa ya ũthyũkĩo',
  ellipsis: 'Onya nzĩa ivithe',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'mũsyũlũlũko wa ilungu',
  slide: 'kĩlungu',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} katĩ wa ${total}` : `${index} katĩ wa ${total}`),
  previous: 'Kĩlungu kya ĩtina',
  next: 'Kĩlungu kĩkũatĩĩa',
  play: 'Ambĩĩsya kwonya ilungu kĩmwe kĩmwe',
  pause: 'Ũngamya kwonya ilungu kĩmwe kĩmwe',
  indicators: 'Sakua kĩlungu kya kwonwa',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Kĩlungu ${index}: ${label}` : `Kĩlungu ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Kĩlungu kya ũtee',
  toggle: 'Vingũa kana vinga kĩlungu kya ũtee',
  collapse: 'Vinga kĩlungu kya ũtee',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Ti vata',
  invalid: 'Ũvĩtyo',
  completed: 'Yathela',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Thi ĩtina',
  scrollForward: 'Thi mbee',
  moreTabs: 'Ilungu ingĩ',
  close: 'Vinga',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Ingĩ',
  scrollBack: 'Thi ĩtina',
  scrollForward: 'Thi mbee',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Nĩkũetwa…',
  loadError: 'Kwetwa kwalea',
  retry: 'Tata ingĩ',
  rename: 'Alyũla ĩsyĩtwa: {label}',
  moved: 'Yathamwa: {label}',
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Menyu nene',
});

// Turkmen text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Sahypalar boýunça geçiş',
  firstPage: 'Birinji sahypa',
  previousPage: 'Öňki sahypa',
  nextPage: 'Indiki sahypa',
  lastPage: 'Soňky sahypa',
  previousPages: 'Öňki sahypalar',
  nextPages: 'Indiki sahypalar',
  pageButton: 'Sahypa {page}',
  pageLabel: '',
  pagerInfo: 'Sahypa {page} / {pageCount}',
  pagerInfoUnknown: 'Sahypa {page}',
  pagerItems: { one: '({count} element)', other: '({count} element)' },
  pageSize: 'Bir sahypadaky elementler',
  allItems: 'Hemmesi',
  goToPage: 'Sahypa geç',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Sahypanyň ýoly',
  ellipsis: 'Ýoluň gizlenen böleklerini görkez',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'karusel',
  slide: 'slaýd',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'Öňki slaýd',
  next: 'Indiki slaýd',
  play: 'Slaýdlaryň awtomatik görkezilişini başlat',
  pause: 'Slaýdlaryň awtomatik görkezilişini togtat',
  indicators: 'Görkeziljek slaýdy saýlaň',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Slaýd ${index}: ${label}` : `Slaýd ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Gapdal panel',
  toggle: 'Gapdal paneli görkez ýa-da gizle',
  collapse: 'Gapdal paneli ýygna',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Hökmany däl',
  invalid: 'Ýalňyşlyk',
  completed: 'Tamamlandy',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Goýmalary yza süýşür',
  scrollForward: 'Goýmalary öňe süýşür',
  moreTabs: 'Beýleki goýmalar',
  close: 'Ýap',
  addTab: 'Goýma goş',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Ýene-de',
  scrollBack: 'Yza süýşür',
  scrollForward: 'Öňe süýşür',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Ýüklenýär…',
  loadError: 'Ýükläp bolmady',
  retry: 'Täzeden synanyş',
  rename: 'Adyny üýtget: {label}',
  moved: { one: 'Süýşürildi: {label}', other: '{count} element süýşürildi' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Esasy menýu',
});

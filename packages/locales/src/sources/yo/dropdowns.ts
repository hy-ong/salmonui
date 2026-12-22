// Yoruba text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'A kò rí èsì kankan',
  noData: 'Kò sí àṣàyàn',
  loading: 'Ó ń kó wọlé…',
  loadError: 'Ìbéèrè náà kùnà',
  retry: 'Tún gbìyànjú',
  selectAll: 'Yan gbogbo rẹ̀',
  deselectAll: 'Má yan ìkankan',
  clear: 'Nù kúrò',
  removeValue: (label: string): string => `Yọ ${label} kúrò`,
  selectedCount: (count: number): string => `A ti yan ohun ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'Kò sí èsì' : `Èsì ${count}`),
  limitReached: (max: number): string => `O ti dé gbèdéke yíyàn, ìyẹn ${max}`,
  search: 'Ṣàwárí',
  close: 'Pa dé',
  toggle: 'Fi àwọn àṣàyàn hàn',
  selectedValues: 'Àwọn iye tí a yàn',
  create: (text: string): string => `Fi “${text}” kún un`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'Ó ń kó wọlé…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'Kò sí ohun kankan',
  noResults: 'A kò rí èyí tó bá a mu',
  loading: 'Ó ń kó wọlé…',
  loadError: 'A kò lè kó àwọn ohun náà wọlé',
  retry: 'Tún gbìyànjú',
  searchLabel: 'Ṣàwárí',
  selectAll: 'Yan gbogbo rẹ̀',
  resultCount: 'Iye èsì: {count}',
  selectionLimit: 'O ti dé gbèdéke yíyàn, ìyẹn {max}',
  moved: 'A ti sún {label} sí ipò {position} nínú {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'Àwọn àbá',
  noResults: 'Kò sí èsì',
  loading: 'Ó ń kó wọlé…',
  loadError: 'A kò lè kó àwọn àbá wọlé',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'Èyí tó wà',
  targetList: 'Èyí tí a yàn',
  moveToTarget: 'Gbé lọ sí èyí tí a yàn',
  moveToSource: 'Gbé padà sí èyí tó wà',
  remove: 'Yọ {label} kúrò',
  selectAll: 'Yan gbogbo rẹ̀',
  searchLabel: 'Ṣàwárí',
  noData: 'Kò sí ohun kankan',
  noResults: 'A kò rí èyí tó bá a mu',
  previousPage: 'Ojú ìwé tó ṣáájú',
  nextPage: 'Ojú ìwé tó kàn',
});

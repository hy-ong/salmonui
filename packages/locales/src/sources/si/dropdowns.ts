// Sinhala text of the @salmonui/dropdowns families.

import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'ප්‍රතිඵල හමු නොවීය',
  noData: 'විකල්ප නැත',
  loading: 'පූරණය වෙමින්…',
  loadError: 'ඉල්ලීම අසාර්ථක විය',
  retry: 'නැවත උත්සාහ කරන්න',
  selectAll: 'සියල්ල තෝරන්න',
  deselectAll: 'සියලු තේරීම් ඉවත් කරන්න',
  clear: 'හිස් කරන්න',
  removeValue: (label: string): string => `ඉවත් කරන්න: ${label}`,
  selectedCount: (count: number): string => `තෝරාගත් අයිතම: ${count}`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number): string => (count === 0 ? 'ප්‍රතිඵල නැත' : `ප්‍රතිඵල ${count}`),
  limitReached: (max: number): string => `තේරීමේ සීමාවට ළඟා විය: ${max}`,
  search: 'සොයන්න',
  close: 'වසන්න',
  toggle: 'විකල්ප පෙන්වන්න',
  selectedValues: 'තෝරාගත් අගයන්',
  create: (text: string): string => `එක් කරන්න: “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'පූරණය වෙමින්…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'අයිතම නැත',
  noResults: 'ගැළපීම් හමු නොවීය',
  loading: 'පූරණය වෙමින්…',
  loadError: 'අයිතම පූරණය කිරීම අසාර්ථක විය',
  retry: 'නැවත උත්සාහ කරන්න',
  searchLabel: 'සොයන්න',
  selectAll: 'සියල්ල තෝරන්න',
  resultCount: { zero: 'ප්‍රතිඵල නැත', one: 'ප්‍රතිඵල {count}', other: 'ප්‍රතිඵල {count}' },
  selectionLimit: 'තේරීමේ සීමාවට ළඟා විය: {max}',
  moved: 'ගෙන යන ලදී: {label}. නව ස්ථානය {position}, මුළු ගණන {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'යෝජනා',
  noResults: 'ප්‍රතිඵල නැත',
  loading: 'පූරණය වෙමින්…',
  loadError: 'යෝජනා පූරණය කළ නොහැකි විය',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'ලබා ගත හැකි',
  targetList: 'තෝරාගත්',
  moveToTarget: 'තෝරාගත් වෙත ගෙන යන්න',
  moveToSource: 'ලබා ගත හැකි වෙත ආපසු ගෙන යන්න',
  remove: 'ඉවත් කරන්න: {label}',
  selectAll: 'සියල්ල තෝරන්න',
  searchLabel: 'සොයන්න',
  noData: 'අයිතම නැත',
  noResults: 'ගැළපීම් හමු නොවීය',
  previousPage: 'පෙර පිටුව',
  nextPage: 'ඊළඟ පිටුව',
});

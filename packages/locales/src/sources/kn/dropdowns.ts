// Kannada text of the @salmonui/dropdowns families.
import type { LocalePack } from '../../locale-pack.js';

// Select and Combobox share the dropdown text (one object, two families).
const dropdown: LocalePack['select'] = /* @__PURE__ */ Object.freeze({
  noResults: 'ಯಾವುದೇ ಫಲಿತಾಂಶಗಳು ಕಂಡುಬಂದಿಲ್ಲ',
  noData: 'ಯಾವುದೇ ಆಯ್ಕೆಗಳಿಲ್ಲ',
  loading: 'ಲೋಡ್ ಆಗುತ್ತಿದೆ…',
  loadError: 'ವಿನಂತಿ ವಿಫಲವಾಗಿದೆ',
  retry: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
  selectAll: 'ಎಲ್ಲವನ್ನೂ ಆಯ್ಕೆಮಾಡಿ',
  deselectAll: 'ಎಲ್ಲಾ ಆಯ್ಕೆಗಳನ್ನು ತೆರವುಗೊಳಿಸಿ',
  clear: 'ತೆರವುಗೊಳಿಸಿ',
  removeValue: (label: string): string => `ತೆಗೆದುಹಾಕಿ: ${label}`,
  selectedCount: (count: number, plural: Intl.LDMLPluralRule): string => `${count} ${plural === 'one' ? 'ಐಟಂ ಅನ್ನು' : 'ಐಟಂಗಳನ್ನು'} ಆಯ್ಕೆಮಾಡಲಾಗಿದೆ`,
  moreValues: (count: number): string => `+${count}`,
  resultCount: (count: number, plural: Intl.LDMLPluralRule): string => (count === 0 ? 'ಯಾವುದೇ ಫಲಿತಾಂಶಗಳಿಲ್ಲ' : `${count} ${plural === 'one' ? 'ಫಲಿತಾಂಶ' : 'ಫಲಿತಾಂಶಗಳು'}`),
  limitReached: (max: number): string => `ಆಯ್ಕೆಯ ಮಿತಿಯನ್ನು ತಲುಪಲಾಗಿದೆ: ${max}`,
  search: 'ಹುಡುಕಿ',
  close: 'ಮುಚ್ಚಿ',
  toggle: 'ಆಯ್ಕೆಗಳನ್ನು ತೋರಿಸಿ',
  selectedValues: 'ಆಯ್ಕೆಮಾಡಿದ ಮೌಲ್ಯಗಳು',
  create: (text: string): string => `ಸೇರಿಸಿ: “${text}”`,
});

export const select: LocalePack['select'] = dropdown;

export const combobox: LocalePack['combobox'] = dropdown;

export const treeSelect: LocalePack['treeSelect'] = /* @__PURE__ */ Object.freeze({
  ...dropdown,
  loadingChildren: 'ಲೋಡ್ ಆಗುತ್ತಿದೆ…',
});

export const cascader: LocalePack['cascader'] = treeSelect;

export const listbox: LocalePack['listbox'] = /* @__PURE__ */ Object.freeze({
  noData: 'ಯಾವುದೇ ಐಟಂಗಳಿಲ್ಲ',
  noResults: 'ಯಾವುದೇ ಹೊಂದಿಕೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ',
  loading: 'ಲೋಡ್ ಆಗುತ್ತಿದೆ…',
  loadError: 'ಐಟಂಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗಲಿಲ್ಲ',
  retry: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
  searchLabel: 'ಹುಡುಕಿ',
  selectAll: 'ಎಲ್ಲವನ್ನೂ ಆಯ್ಕೆಮಾಡಿ',
  resultCount: { zero: 'ಯಾವುದೇ ಫಲಿತಾಂಶಗಳಿಲ್ಲ', one: '{count} ಫಲಿತಾಂಶ', other: '{count} ಫಲಿತಾಂಶಗಳು' },
  selectionLimit: 'ಆಯ್ಕೆಯ ಮಿತಿಯನ್ನು ತಲುಪಲಾಗಿದೆ: {max}',
  moved: 'ಸರಿಸಲಾಗಿದೆ: {label}, ಸ್ಥಾನ {position} / {count}',
});

export const mention: LocalePack['mention'] = /* @__PURE__ */ Object.freeze({
  listLabel: 'ಸಲಹೆಗಳು',
  noResults: 'ಯಾವುದೇ ಫಲಿತಾಂಶಗಳಿಲ್ಲ',
  loading: 'ಲೋಡ್ ಆಗುತ್ತಿದೆ…',
  loadError: 'ಸಲಹೆಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗಲಿಲ್ಲ',
});

export const transfer: LocalePack['transfer'] = /* @__PURE__ */ Object.freeze({
  sourceList: 'ಲಭ್ಯವಿರುವವು',
  targetList: 'ಆಯ್ಕೆಮಾಡಿದವು',
  moveToTarget: 'ಆಯ್ಕೆಮಾಡಿದವುಗಳಿಗೆ ಸರಿಸಿ',
  moveToSource: 'ಲಭ್ಯವಿರುವವುಗಳಿಗೆ ಹಿಂತಿರುಗಿಸಿ',
  remove: 'ತೆಗೆದುಹಾಕಿ: {label}',
  selectAll: 'ಎಲ್ಲವನ್ನೂ ಆಯ್ಕೆಮಾಡಿ',
  searchLabel: 'ಹುಡುಕಿ',
  noData: 'ಯಾವುದೇ ಐಟಂಗಳಿಲ್ಲ',
  noResults: 'ಯಾವುದೇ ಹೊಂದಿಕೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ',
  previousPage: 'ಹಿಂದಿನ ಪುಟ',
  nextPage: 'ಮುಂದಿನ ಪುಟ',
});

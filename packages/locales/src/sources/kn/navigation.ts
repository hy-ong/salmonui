// Kannada text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'ಪುಟ ಸಂಚರಣೆ',
  firstPage: 'ಮೊದಲ ಪುಟ',
  previousPage: 'ಹಿಂದಿನ ಪುಟ',
  nextPage: 'ಮುಂದಿನ ಪುಟ',
  lastPage: 'ಕೊನೆಯ ಪುಟ',
  previousPages: 'ಹಿಂದಿನ ಪುಟಗಳು',
  nextPages: 'ಮುಂದಿನ ಪುಟಗಳು',
  pageButton: 'ಪುಟ {page}',
  pageLabel: '',
  pagerInfo: 'ಪುಟ {page} / {pageCount}',
  pagerInfoUnknown: 'ಪುಟ {page}',
  pagerItems: { one: '({count} ಐಟಂ)', other: '({count} ಐಟಂಗಳು)' },
  pageSize: 'ಪ್ರತಿ ಪುಟದ ಐಟಂಗಳು',
  allItems: 'ಎಲ್ಲಾ',
  goToPage: 'ಪುಟಕ್ಕೆ ಹೋಗಿ',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'ಸಂಚರಣೆ ಜಾಡು',
  ellipsis: 'ಮರೆಯಾಗಿರುವ ಜಾಡಿನ ಐಟಂಗಳನ್ನು ತೋರಿಸಿ',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'ಕ್ಯಾರೊಸೆಲ್',
  slide: 'ಸ್ಲೈಡ್',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'ಹಿಂದಿನ ಸ್ಲೈಡ್',
  next: 'ಮುಂದಿನ ಸ್ಲೈಡ್',
  play: 'ಸ್ವಯಂಚಾಲಿತ ಸ್ಲೈಡ್ ಪ್ರದರ್ಶನವನ್ನು ಪ್ರಾರಂಭಿಸಿ',
  pause: 'ಸ್ವಯಂಚಾಲಿತ ಸ್ಲೈಡ್ ಪ್ರದರ್ಶನವನ್ನು ನಿಲ್ಲಿಸಿ',
  indicators: 'ತೋರಿಸಬೇಕಾದ ಸ್ಲೈಡ್ ಆಯ್ಕೆಮಾಡಿ',
  indicator: (index: number, _total: number, label?: string): string => (label ? `ಸ್ಲೈಡ್ ${index}: ${label}` : `ಸ್ಲೈಡ್ ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'ಸೈಡ್‌ಬಾರ್',
  toggle: 'ಸೈಡ್‌ಬಾರ್ ತೋರಿಸಿ ಅಥವಾ ಮರೆಮಾಡಿ',
  collapse: 'ಸೈಡ್‌ಬಾರ್ ಕುಗ್ಗಿಸಿ',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'ಐಚ್ಛಿಕ',
  invalid: 'ದೋಷ',
  completed: 'ಪೂರ್ಣಗೊಂಡಿದೆ',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'ಟ್ಯಾಬ್‌ಗಳನ್ನು ಹಿಂದಕ್ಕೆ ಸ್ಕ್ರಾಲ್ ಮಾಡಿ',
  scrollForward: 'ಟ್ಯಾಬ್‌ಗಳನ್ನು ಮುಂದಕ್ಕೆ ಸ್ಕ್ರಾಲ್ ಮಾಡಿ',
  moreTabs: 'ಇನ್ನಷ್ಟು ಟ್ಯಾಬ್‌ಗಳು',
  close: 'ಮುಚ್ಚಿ',
  addTab: 'ಟ್ಯಾಬ್ ಸೇರಿಸಿ',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'ಇನ್ನಷ್ಟು',
  scrollBack: 'ಹಿಂದಕ್ಕೆ ಸ್ಕ್ರಾಲ್ ಮಾಡಿ',
  scrollForward: 'ಮುಂದಕ್ಕೆ ಸ್ಕ್ರಾಲ್ ಮಾಡಿ',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'ಲೋಡ್ ಆಗುತ್ತಿದೆ…',
  loadError: 'ಲೋಡ್ ಮಾಡಲಾಗಲಿಲ್ಲ',
  retry: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
  rename: 'ಮರುಹೆಸರಿಸಿ: {label}',
  moved: { '=1': 'ಸರಿಸಲಾಗಿದೆ: {label}', one: '{count} ಐಟಂ ಅನ್ನು ಸರಿಸಲಾಗಿದೆ', other: '{count} ಐಟಂಗಳನ್ನು ಸರಿಸಲಾಗಿದೆ' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'ಮುಖ್ಯ ಮೆನು',
});

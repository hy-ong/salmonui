// Sinhala text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'පිටපත් කරන්න',
  copied: 'පිටපත් කළා',
  expand: 'දිග හරින්න',
  collapse: 'හකුළන්න',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'දත්ත නැත',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'ප්‍රමාණය වෙනස් කරන්න',
  collapsePane: 'හකුළන්න',
  expandPane: 'දිග හරින්න',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'පුවරුව',
  instructions: 'පුවරුව අල්ලා ගැනීමට Enter හෝ Space ඔබන්න. ඊතල යතුරු මගින් එය ගෙන යයි, Shift සමඟ ඊතල යතුරු මගින් ප්‍රමාණය වෙනස් කරයි, Enter හෝ Space මගින් මුදා හරියි, Escape මගින් අවලංගු කරයි.',
  grabbed: 'අල්ලා ගන්නා ලදී: {label}. පේළිය {row}, තීරුව {column}.',
  moved: 'ගෙන යන ලදී: {label}. පේළිය {row}, තීරුව {column}.',
  resized: 'ප්‍රමාණය වෙනස් කරන ලදී: {label}, {width} × {height}.',
  dropped: 'මුදා හරින ලදී: {label}. පේළිය {row}, තීරුව {column}.',
  cancelled: 'ආපසු තබන ලදී: {label}. පේළිය {row}, තීරුව {column}.',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'පෙරදසුන',
  close: 'වසන්න',
  previous: 'පෙර',
  next: 'ඊළඟ',
  zoomIn: 'විශාල කරන්න',
  zoomOut: 'කුඩා කරන්න',
  rotateLeft: 'වමට කරකවන්න',
  rotateRight: 'දකුණට කරකවන්න',
  flipHorizontal: 'තිරස්ව පෙරළන්න',
  flipVertical: 'සිරස්ව පෙරළන්න',
  reset: 'යළි සකසන්න',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'සාර්ථකයි',
  error: 'දෝෂය',
  info: 'තොරතුරු',
  warning: 'අවවාදය',
  notFound: 'පිටුව හමු නොවීය',
  forbidden: 'ප්‍රවේශය ප්‍රතික්ෂේප විය',
  serverError: 'සේවාදායක දෝෂය',
});

// Sinhala text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'පිටපත් කරන්න',
  copied: 'පිටපත් කළා',
  expand: 'දිග හරින්න',
  collapse: 'හකුළන්න',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'ප්‍රමාණය වෙනස් කරන්න',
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

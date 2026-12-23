// Sinhala text of the @salmonui/inputs families.

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'රතු'],
  [45, 'තැඹිලි'],
  [70, 'කහ'],
  [100, 'කහ කොළ'],
  [155, 'කොළ'],
  [190, 'සයන්'],
  [250, 'නිල්'],
  [285, 'දම්'],
  [330, 'මැජෙන්ටා'],
  [345, 'රෝස'],
  [361, 'රතු'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'රතු';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'විනිවිද පෙනෙන';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'ඉතා තද ' : l < 38 ? 'තද ' : l > 85 ? 'ඉතා ළා ' : l > 65 ? 'ළා ' : '';
  let name: string;
  if (l < 6) name = 'කළු';
  else if (l > 97) name = 'සුදු';
  else if (s < 10) name = `${lightness}අළු`;
  else {
    const brown = (color.hue < 45 || color.hue >= 345) && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'අළු පැහැති ' : s > 85 ? 'දීප්තිමත් ' : ''}${brown ? 'දුඹුරු' : hueName(color.hue)}`;
  }
  return color.alpha < 1 ? `${name}, පාරාන්ධතාව ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'හිස් කරන්න',
  showPassword: 'මුරපදය පෙන්වන්න',
  search: 'සොයන්න',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'හිස් කරන්න',
  incomplete: 'අගය සම්පූර්ණ කරන්න.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'වැඩි කරන්න',
  decrement: 'අඩු කරන්න',
  clear: 'හිස් කරන්න',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'සියලු අනුලකුණු ඇතුළු කරන්න. ගණන: {0}',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'තරු {0}, මුළු තරු {1}',
  clear: 'ශ්‍රේණිගත කිරීම හිස් කරන්න',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'අවම',
  end: 'උපරිම',
  thumb: 'අගය {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'ගොනු තෝරන්න, නැතහොත් මෙතැනට ඇද දමන්න',
  uploadAll: 'උඩුගත කරන්න',
  clearAll: 'හිස් කරන්න',
  removeFile: 'ඉවත් කරන්න: {0}',
  cancelFile: 'අවලංගු කරන්න: {0}',
  retryFile: 'නැවත උත්සාහ කරන්න: {0}',
  filesAdded: 'එක් කළ ගොනු: {0}',
  preparing: 'සකසමින්',
  queued: 'සූදානම්',
  uploading: 'උඩුගත කරමින්',
  uploaded: 'උඩුගත කරන ලදී',
  error: 'උඩුගත කිරීම අසාර්ථක විය',
  canceled: 'අවලංගු කරන ලදී',
  type: 'මෙම ගොනු වර්ගයට අවසර නැත',
  tooSmall: 'ප්‍රමාණය කුඩා වැඩියි, අවම {0}',
  tooLarge: 'ප්‍රමාණය විශාල වැඩියි, උපරිම {0}',
  tooMany: 'ගොනු ගණන වැඩියි, උපරිම {0}',
  upload: 'උඩුගත කිරීම අසාර්ථක විය',
  remove: 'ඉවත් කිරීම අසාර්ථක විය',
  previewFile: 'පෙරදසුන: {0}',
  downloadFile: 'බාගන්න: {0}',
  rejected: 'ගොනුව ප්‍රතික්ෂේප විය',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'අත්සන, හිස්',
  signed: 'අත්සන, අත්සන් කර ඇත',
  typeMode: 'ඔබේ නම ටයිප් කරන්න',
  typeLabel: 'නම',
  clear: 'හිස් කරන්න',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'වර්ණය',
  dialog: 'වර්ණ තෝරකය',
  area: 'සංතෘප්තිය සහ දීප්තිය',
  colors: 'වර්ණ',
  recentColors: 'මෑත වර්ණ',
  noColor: 'වර්ණයක් නැත',
  apply: 'යොදන්න',
  cancel: 'අවලංගු කරන්න',
  current: 'වත්මන්',
  previous: 'පෙර',
  clear: 'හිස් කරන්න',
  hex: 'Hex',
  switchToSwatches: 'වර්ණ සාම්පල පෙන්වන්න',
  switchToArea: 'වර්ණ ප්‍රදේශය පෙන්වන්න',
  saturation: 'සංතෘප්තිය',
  brightness: 'දීප්තිය',
  hue: 'වර්ණ පැහැය',
  alpha: 'පාරාන්ධතාව',
  format: 'වර්ණ ආකෘතිය',
  solid: 'තනි වර්ණය',
  gradient: 'අනුක්‍රමණය',
  stop: 'වර්ණ ලක්ෂ්‍යය {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'වර්ණය',
  saturation: 'සංතෘප්තිය',
  brightness: 'දීප්තිය',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'වර්ණ පැහැය',
  alpha: 'පාරාන්ධතාව',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'හිස් කරන්න',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'වර්ණයක් නැත',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'වර්ණ',
  noColor: 'වර්ණයක් නැත',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'කථනය පෙළට',
  start: 'සවන් දීම අරඹන්න',
  stop: 'සවන් දීම නවත්වන්න',
  unsupported: 'මෙම බ්‍රව්සරය කථන හඳුනාගැනීමට සහාය නොදක්වයි',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'ඉදිරිපත් කරන්න',
});

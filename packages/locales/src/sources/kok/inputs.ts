// Konkani (Devanagari) text of the @salmonui/inputs families.

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Masculine forms, which agree with "रंग" (color).
const HUES: readonly (readonly [number, string])[] = [
  [15, 'तांबडो'],
  [45, 'नारिंगी'],
  [70, 'हळदुवो'],
  [100, 'हळदुवो-पाचवो'],
  [155, 'पाचवो'],
  [190, 'निळो-पाचवो'],
  [250, 'निळो'],
  [285, 'जांभळो'],
  [330, 'मॅजेंटा'],
  [345, 'गुलाबी'],
  [361, 'तांबडो'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'तांबडो';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'पारदर्शक';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'खूब गडद ' : l < 38 ? 'गडद ' : l > 85 ? 'खूब फिको ' : l > 65 ? 'फिको ' : '';
  let name: string;
  if (l < 6) name = 'काळो';
  else if (l > 97) name = 'धवो';
  else if (s < 10) name = `${lightness}करडो`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'नारिंगी' || hue === 'तांबडो') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'करडसर ' : s > 85 ? 'झगझगीत ' : ''}${brown ? 'तपकिरी' : hue}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% अपारदर्शक` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'पुसात',
  showPassword: 'पासवर्ड दाखयात',
  search: 'सोदात',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'पुसात',
  incomplete: 'मोल पुराय भरात.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'वाडयात',
  decrement: 'उणें करात',
  clear: 'पुसात',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: '{0} अक्षर बरयात', other: 'सगळीं {0} अक्षरां बरयात' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{1} मदलीं {0} नखेत्रां',
  clear: 'मानांकन पुसात',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'उण्यांत उणें',
  end: 'चडांत चड',
  thumb: 'मोल {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'फायली सोदात वा हांगा सोडात',
  uploadAll: 'अपलोड करात',
  clearAll: 'पुसात',
  removeFile: 'काडात: {0}',
  cancelFile: 'रद्द करात: {0}',
  retryFile: 'परत यत्न करात: {0}',
  filesAdded: { one: '{0} फायल जोडली', other: '{0} फायली जोडल्यो' },
  preparing: 'प्रक्रिया चालू आसा',
  queued: 'तयार',
  uploading: 'अपलोड जाता',
  uploaded: 'अपलोड जाली',
  error: 'अपलोड जावंक ना',
  canceled: 'रद्द केली',
  type: 'ह्या प्रकारचे फायलीक परवानगी ना',
  tooSmall: '{0} परस ल्हान',
  tooLarge: '{0} परस व्हड',
  tooMany: { one: '{0} परस चड फायली', other: '{0} परस चड फायली' },
  upload: 'अपलोड जावंक ना',
  remove: 'काडूंक जालें ना',
  previewFile: 'पूर्वदृश्य पळयात: {0}',
  downloadFile: 'डावनलोड करात: {0}',
  rejected: 'फायल न्हयकारली',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'निशाणी, रिती',
  signed: 'निशाणी, केल्या',
  typeMode: 'तुमचें नांव बरयात',
  typeLabel: 'नांव',
  clear: 'पुसात',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'रंग',
  dialog: 'रंग वेंचपाचें साधन',
  area: 'रंगाची दाटाय आनी उजवाड',
  colors: 'रंग',
  recentColors: 'हालींच वापरिल्ले रंग',
  noColor: 'रंग ना',
  apply: 'लागू करात',
  cancel: 'रद्द करात',
  current: 'सद्याचो',
  previous: 'आदलो',
  clear: 'पुसात',
  hex: 'हेक्स',
  switchToSwatches: 'रंगांचे नमुने दाखयात',
  switchToArea: 'रंगाचें क्षेत्र दाखयात',
  saturation: 'रंगाची दाटाय',
  brightness: 'उजवाड',
  hue: 'रंगछटा',
  alpha: 'अल्फा',
  format: 'रंगाचें स्वरूप',
  solid: 'एकूच रंग',
  gradient: 'ग्रेडियंट',
  stop: 'रंग थांबो {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'रंग',
  saturation: 'रंगाची दाटाय',
  brightness: 'उजवाड',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'रंगछटा',
  alpha: 'अल्फा',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'पुसात',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'रंग ना',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'रंग',
  noColor: 'रंग ना',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'उलोवप मजकुरांत बदलप',
  start: 'आयकुपाक सुरवात करात',
  stop: 'आयकुप थांबयात',
  unsupported: 'ह्या ब्रावझरांत उलोवप वळखुपाची सुविधा ना',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'सादर करात',
});

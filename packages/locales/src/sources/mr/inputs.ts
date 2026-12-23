// Marathi text of the @salmonui/inputs families.

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description, in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'लाल'],
  [45, 'नारिंगी'],
  [70, 'पिवळा'],
  [100, 'पोपटी'],
  [155, 'हिरवा'],
  [190, 'सियान'],
  [250, 'निळा'],
  [285, 'जांभळा'],
  [330, 'मॅजेंटा'],
  [345, 'गुलाबी'],
  [361, 'लाल'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'लाल';

/** The adjectives agree with the masculine noun "रंग" (color). */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'पारदर्शक';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'अतिशय गडद ' : l < 38 ? 'गडद ' : l > 85 ? 'अतिशय फिकट ' : l > 65 ? 'फिकट ' : '';
  let name: string;
  if (l < 6) name = 'काळा';
  else if (l > 97) name = 'पांढरा';
  else if (s < 10) name = `${lightness}राखाडी`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'नारिंगी' || hue === 'लाल') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'राखाडी छटेचा ' : s > 85 ? 'भडक ' : ''}${brown ? 'तपकिरी' : hue}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% अपारदर्शक` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'साफ करा',
  showPassword: 'पासवर्ड दाखवा',
  search: 'शोधा',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'साफ करा',
  incomplete: 'कृपया पूर्ण मूल्य एंटर करा.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'वाढवा',
  decrement: 'कमी करा',
  clear: 'साफ करा',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: '{0} वर्ण एंटर करा', other: 'सर्व {0} वर्ण एंटर करा' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{1} पैकी {0} स्टार',
  clear: 'रेटिंग साफ करा',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'किमान',
  end: 'कमाल',
  thumb: 'मूल्य {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'फाइली निवडा किंवा येथे ड्रॉप करा',
  uploadAll: 'अपलोड करा',
  clearAll: 'साफ करा',
  removeFile: 'काढून टाका: {0}',
  cancelFile: 'रद्द करा: {0}',
  retryFile: 'पुन्हा प्रयत्न करा: {0}',
  filesAdded: { one: '{0} फाइल जोडली', other: '{0} फाइली जोडल्या' },
  preparing: 'प्रक्रिया सुरू आहे',
  queued: 'तयार',
  uploading: 'अपलोड होत आहे',
  uploaded: 'अपलोड झाली',
  error: 'अपलोड करता आली नाही',
  canceled: 'रद्द केली',
  type: 'या प्रकारच्या फाइलला परवानगी नाही',
  tooSmall: 'किमान आकारापेक्षा लहान ({0})',
  tooLarge: 'कमाल आकारापेक्षा मोठी ({0})',
  tooMany: 'फाइलींची कमाल मर्यादा ओलांडली ({0})',
  upload: 'अपलोड करता आली नाही',
  remove: 'काढून टाकता आली नाही',
  previewFile: 'पूर्वावलोकन करा: {0}',
  downloadFile: 'डाउनलोड करा: {0}',
  rejected: 'फाइल नाकारली',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'स्वाक्षरी, रिकामी',
  signed: 'स्वाक्षरी, केलेली',
  typeMode: 'तुमचे नाव टाइप करा',
  typeLabel: 'नाव',
  clear: 'साफ करा',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'रंग',
  dialog: 'रंग निवडक',
  area: 'रंगाची तीव्रता आणि उजळपणा',
  colors: 'रंगांची सूची',
  recentColors: 'अलीकडील रंग',
  noColor: 'रंग नाही',
  apply: 'लागू करा',
  cancel: 'रद्द करा',
  current: 'सध्याचा',
  previous: 'मागील',
  clear: 'साफ करा',
  hex: 'Hex',
  switchToSwatches: 'रंगांचे नमुने दाखवा',
  switchToArea: 'रंग निवडण्याचे क्षेत्र दाखवा',
  saturation: 'रंगाची तीव्रता',
  brightness: 'उजळपणा',
  hue: 'रंगछटा',
  alpha: 'अपारदर्शकता',
  format: 'रंग स्वरूप',
  solid: 'एकच रंग',
  gradient: 'ग्रेडियंट',
  stop: 'रंग थांबा {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'रंग',
  saturation: 'रंगाची तीव्रता',
  brightness: 'उजळपणा',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'रंगछटा',
  alpha: 'अपारदर्शकता',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'साफ करा',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'रंग नाही',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'रंगांची सूची',
  noColor: 'रंग नाही',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'बोललेल्याचे मजकुरात रूपांतर',
  start: 'ऐकणे सुरू करा',
  stop: 'ऐकणे थांबवा',
  unsupported: 'हा ब्राउझर आवाज ओळखण्याच्या सुविधेला सपोर्ट करत नाही',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'सबमिट करा',
});

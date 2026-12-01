// Kashmiri (Devanagari script) text of the @salmonui/inputs families. The
// colour name comes first and its modifiers follow it after commas, so no
// adjective has to agree with it.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'वोज़ुल'],
  [45, 'नारंजी'],
  [70, 'लेदुर'],
  [100, 'लेदुर-सब्ज़'],
  [155, 'सब्ज़'],
  [190, 'आसमॉनी'],
  [250, 'नील'],
  [285, 'बनफ़्शी'],
  [330, 'किरमिज़ी'],
  [345, 'गुलाबी'],
  [361, 'वोज़ुल'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'वोज़ुल';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'शफ़ाफ़';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ', स्यठाह गहरॖ' : l < 38 ? ', गहरॖ' : l > 85 ? ', स्यठाह हलकॖ' : l > 65 ? ', हलकॖ' : '';
  let name: string;
  if (l < 6) name = 'क्रूहुन';
  else if (l > 97) name = 'छ़ोट';
  else if (s < 10) name = `सुरमई${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'नारंजी' || hue === 'वोज़ुल') && l < 38 && s < 85;
    name = `${brown ? 'बादामी' : hue}${lightness}${s < 35 ? ', सुरमई माइल' : s > 85 ? ', तेज़' : ''}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% ग़ैर शफ़ाफ़` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'साफ़ करुन',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'साफ़ करुन',
  incomplete: 'क़ीमत मुकम्मल करिव।',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'बडावुन',
  decrement: 'कम करुन',
  clear: 'साफ़ करुन',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: '{0} हरफ़ दर्ज करिव', other: 'सारी {0} हरफ़ दर्ज करिव' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: '{1} तारकन मंज़ {0}', other: '{1} तारकन मंज़ {0}' },
  clear: 'रेटिंग साफ़ करुन',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'कम खॊतॖ कम',
  end: 'ज़्यादॖ खॊतॖ ज़्यादॖ',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'फ़ाइलॖ छ़ांडिव या यति त्रॊविव',
  uploadAll: 'अपलोड करुन',
  clearAll: 'साफ़ करुन',
  removeFile: 'कडुन: {0}',
  cancelFile: 'मनसूख़ करुन: {0}',
  retryFile: 'दुबारॖ कूशिश: {0}',
  filesAdded: { one: '{0} फ़ाइल शामिल', other: '{0} फ़ाइलॖ शामिल' },
  queued: 'तयार',
  uploading: 'अपलोड गछान',
  uploaded: 'अपलोड मुकम्मल',
  error: 'अपलोड नाकाम',
  canceled: 'मनसूख़',
  type: 'यि फ़ाइल क़िसम छेनॖ इजाज़त',
  tooSmall: '{0} खॊतॖ लोकुट',
  tooLarge: '{0} खॊतॖ बोड',
  tooMany: { one: '{0} फ़ाइलि खॊतॖ ज़्यादॖ', other: '{0} फ़ाइलन खॊतॖ ज़्यादॖ' },
  upload: 'अपलोड नाकाम',
  remove: 'कडुन नाकाम',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'दसख़त, ख़ाली',
  signed: 'दसख़त, कॊरमुत',
  typeMode: 'पनुन नाव लेखिव',
  typeLabel: 'नाव',
  clear: 'साफ़ करुन',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'रंग',
  dialog: 'रंग च़ारुन',
  area: 'रंगॖच तेज़ी तॖ गाश',
  colors: 'रंग',
  recentColors: 'हालुक्य रंग',
  noColor: 'कांह रंग नॖ',
  apply: 'लागू करुन',
  cancel: 'मनसूख़ करुन',
  current: 'मौजूदॖ',
  previous: 'पतिम',
  clear: 'साफ़ करुन',
  hex: 'हेक्स',
  switchToSwatches: 'रंगन हॖंज़ फ़ेहरिस्त हावुन',
  switchToArea: 'रंगॖच जाय हावुन',
  saturation: 'रंगॖच तेज़ी',
  brightness: 'गाश',
  hue: 'रंगॖच क़िसम',
  alpha: 'अल्फ़ा',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'रंग',
  saturation: 'रंगॖच तेज़ी',
  brightness: 'गाश',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'रंगॖच क़िसम',
  alpha: 'अल्फ़ा',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'साफ़ करुन',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'कांह रंग नॖ',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'रंग',
  noColor: 'कांह रंग नॖ',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'आवाज़ॖ प्यठ मतन',
  start: 'बोज़ुन शुरू करुन',
  stop: 'बोज़ुन बंद करुन',
  unsupported: 'यथ ब्राउज़रस मंज़ छुनॖ आवाज़ ज़ानुन मुमकिन',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'जमा करुन',
});

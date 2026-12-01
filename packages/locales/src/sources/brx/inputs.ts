// Bodo text of the @salmonui/inputs families.

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description, in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'गोजा'],
  [45, 'कमला'],
  [70, 'गोमो'],
  [100, 'गोमो-गोथां'],
  [155, 'गोथां'],
  [190, 'अख्रां गाब'],
  [250, 'नीला'],
  [285, 'बेगुनि'],
  [330, 'माजेन्टा'],
  [345, 'गोलाप'],
  [361, 'गोजा'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'गोजा';

/** Adjectives come before the color name, which does not change. */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'सावराय';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'जोबोद गोसोमथि ' : l < 38 ? 'गोसोमथि ' : l > 85 ? 'जोबोद गोरलै ' : l > 65 ? 'गोरलै ' : '';
  let name: string;
  if (l < 6) name = 'गोसोम';
  else if (l > 97) name = 'गुफुर';
  else if (s < 10) name = `${lightness}धुसर`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'कमला' || hue === 'गोजा') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'धुसर-धुसर ' : s > 85 ? 'जोंख्ला ' : ''}${brown ? 'बादामि' : hue}`;
  }
  return color.alpha < 1 ? `${name}, अपारदर्शिता ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'सिखार',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'सिखार',
  incomplete: 'अननानै बेसेनखौ आबुं लिरहो।',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'बांहो',
  decrement: 'खमाय',
  clear: 'सिखार',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'गासैबो हांखो लिर: {0}',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'हाथोरखि: {0} / {1}',
  clear: 'रेटिं सिखार',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'खमसिन',
  end: 'बांसिनसिन',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'फाइल सायख एबा बेयाव दोन',
  uploadAll: 'अपलोड खालाम',
  clearAll: 'सिखार',
  removeFile: 'बोखार: {0}',
  cancelFile: 'बातिल खालाम: {0}',
  retryFile: 'फिन नाजा: {0}',
  filesAdded: 'फाइल दाजाबजाबाय: {0}',
  queued: 'थियारि',
  uploading: 'अपलोड जादों',
  uploaded: 'अपलोड जाबाय',
  error: 'अपलोड फेल जाबाय',
  canceled: 'बातिल जाबाय',
  type: 'बे रोखोमनि फाइलखौ लाखिनो हाया',
  tooSmall: 'बेनिख्रुइ फिसा: {0}',
  tooLarge: 'बेनिख्रुइ गेदेर: {0}',
  tooMany: 'फाइल बेनिख्रुइ बांसिन: {0}',
  upload: 'अपलोड फेल जाबाय',
  remove: 'बोखारनाय फेल जाबाय',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'सही, लांदां',
  signed: 'सही, सही होबाय',
  typeMode: 'नोंनि मुं लिर',
  typeLabel: 'मुं',
  clear: 'सिखार',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'गाब',
  dialog: 'गाब सायखग्रा',
  area: 'गाबनि गोसारथि आरो सोरांथि',
  colors: 'गाबफोर',
  recentColors: 'गोदान बाहायनाय गाबफोर',
  noColor: 'गाब गैया',
  apply: 'बाहाय',
  cancel: 'बातिल खालाम',
  current: 'दानि',
  previous: 'आगोलनि',
  clear: 'सिखार',
  hex: 'Hex',
  switchToSwatches: 'गाबनि नमुनाफोर दिन्थि',
  switchToArea: 'गाबनि बाहागो दिन्थि',
  saturation: 'गाबनि गोसारथि',
  brightness: 'सोरांथि',
  hue: 'गाबनि रोखोम',
  alpha: 'आल्फा',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'गाब',
  saturation: 'गाबनि गोसारथि',
  brightness: 'सोरांथि',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'गाबनि रोखोम',
  alpha: 'आल्फा',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'सिखार',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'गाब गैया',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'गाबफोर',
  noColor: 'गाब गैया',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'राव बुंनायनिफ्राय लिरनाय',
  start: 'खोनासंनाय जागाय',
  stop: 'खोनासंनाय थाद',
  unsupported: 'बे ब्राउजारआव राव सिनायथिनाय सुबिधा गैया',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'दाखिल खालाम',
});

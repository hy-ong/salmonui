// Shan text of the @salmonui/inputs families. Shan has no plural forms.

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description, in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'လႅင်'],
  [45, 'သူမ်ႈ'],
  [70, 'လိူင်'],
  [100, 'လိူင်ၶဵဝ်'],
  [155, 'ၶဵဝ်'],
  [190, 'ၶဵဝ်ၾႃႉ'],
  [250, 'ၾႃႉ'],
  [285, 'မူင်ႇ'],
  [330, 'မူင်ႇလႅင်'],
  [345, 'လႅင်ဢွၼ်ႇ'],
  [361, 'လႅင်'],
];

const hueOf = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'လႅင်';
const hueName = (hue: number): string => `သီ${hueOf(hue)}`;

/** A Shan description of a color for `aria-valuetext` and swatch names: the hue, then saturation and lightness. */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'လႅင်းၽၢၼ်ႇ';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' ၵမ်ၼႃႇ' : l < 38 ? ' ၵမ်' : l > 85 ? ' ဢွၼ်ႇၼႃႇ' : l > 65 ? ' ဢွၼ်ႇ' : '';
  let name: string;
  if (l < 6) name = 'သီလမ်';
  else if (l > 97) name = 'သီၶၢဝ်';
  else if (s < 10) name = `သီမွၵ်ႇ${lightness}`;
  else {
    const hue = hueOf(color.hue);
    const brown = (hue === 'သူမ်ႈ' || hue === 'လႅင်') && l < 38 && s < 85;
    name = `သီ${brown ? 'ၼမ်ႉတၢၼ်' : hue}${s < 35 ? ' မွၵ်ႇ' : s > 85 ? ' သႂ်' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}၊ ၶုၼ်ႇ ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'လၢင်ႉပႅတ်ႈ',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'လၢင်ႉပႅတ်ႈ',
  incomplete: 'ၶႅၼ်းတေႃႈ သႂ်ႇၵႃႈ ႁႂ်ႈတဵမ်။',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'ထႅမ်',
  decrement: 'လူတ်း',
  clear: 'လၢင်ႉပႅတ်ႈ',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { other: 'သႂ်ႇ တူဝ်လိၵ်ႈ တင်း {0} တူဝ်' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { other: 'လၢဝ် {0} ၼႂ်း {1}' },
  clear: 'လၢင်ႉပႅတ်ႈ ၵၢၼ်ၸၢတ်ႈ',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'ဢေႇသုတ်း',
  end: 'ၼမ်သုတ်း',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'သွၵ်ႈႁႃ ႁိုဝ် လၢၵ်ႈၾၢႆႇ မႃးဝႆႉ',
  uploadAll: 'သူင်ႇၶိုၼ်ႈ',
  clearAll: 'လၢင်ႉပႅတ်ႈ',
  removeFile: 'ထွၼ်ပႅတ်ႈ {0}',
  cancelFile: 'ယႃႉပႅတ်ႈ {0}',
  retryFile: 'ၸၢမ်းထႅင်ႈ {0}',
  filesAdded: { other: 'ထႅမ်ၾၢႆႇ {0} ဢၼ် ယဝ်ႉ' },
  queued: 'ၸဵမ်လႅဝ်ႈ',
  uploading: 'တိုၵ်ႉသူင်ႇၶိုၼ်ႈ',
  uploaded: 'သူင်ႇၶိုၼ်ႈ ယဝ်ႉ',
  error: 'သူင်ႇၶိုၼ်ႈ ဢမ်ႇလႆႈ',
  canceled: 'ယႃႉပႅတ်ႈ ယဝ်ႉ',
  type: 'ပိူင်ၾၢႆႇ ဢမ်ႇပၼ်ၸႂ်ႉ',
  tooSmall: 'လဵၵ်ႉလိူဝ် {0}',
  tooLarge: 'ယႂ်ႇလိူဝ် {0}',
  tooMany: { other: 'ၾၢႆႇ ၼမ်လိူဝ် {0} ဢၼ်' },
  upload: 'သူင်ႇၶိုၼ်ႈ ဢမ်ႇလႆႈ',
  remove: 'ထွၼ်ပႅတ်ႈ ဢမ်ႇလႆႈ',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'လၢႆးမိုဝ်း၊ ပဝ်ႇ',
  signed: 'လၢႆးမိုဝ်း၊ ထဵၼ်ႈယဝ်ႉ',
  typeMode: 'တႅမ်ႈ ၸိုဝ်ႈၸဝ်ႈၵဝ်ႇ',
  typeLabel: 'ၸိုဝ်ႈ',
  clear: 'လၢင်ႉပႅတ်ႈ',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'သီ',
  dialog: 'လိူၵ်ႈသီ',
  area: 'တၢင်းၶဵင်ႈ သီ လႄႈ တၢင်းလႅင်း',
  colors: 'သီ',
  recentColors: 'သီ ဢၼ်ၸႂ်ႉမႂ်ႇမႂ်ႇ',
  noColor: 'ဢမ်ႇမီးသီ',
  apply: 'ၸႂ်ႉ',
  cancel: 'ယႃႉပႅတ်ႈ',
  current: 'ယၢမ်းလဵဝ်',
  previous: 'ပူၼ်ႉမႃး',
  clear: 'လၢင်ႉပႅတ်ႈ',
  hex: 'Hex',
  switchToSwatches: 'ၼႄ ၵွင်ႈသီ',
  switchToArea: 'ၼႄ ပိူင်ႇသီ',
  saturation: 'တၢင်းၶဵင်ႈ သီ',
  brightness: 'တၢင်းလႅင်း',
  hue: 'သီ',
  alpha: 'ဢႄးလ်ၾႃႇ',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'သီ',
  saturation: 'တၢင်းၶဵင်ႈ သီ',
  brightness: 'တၢင်းလႅင်း',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'သီ',
  alpha: 'ဢႄးလ်ၾႃႇ',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'လၢင်ႉပႅတ်ႈ',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'ဢမ်ႇမီးသီ',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'သီ',
  noColor: 'ဢမ်ႇမီးသီ',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'သဵင် ပဵၼ်လိၵ်ႈ',
  start: 'တႄႇထွမ်ႇ',
  stop: 'ၵိုတ်းထွမ်ႇ',
  unsupported: 'ၼႂ်းပရၢဝ်ႇသႃႇၼႆႉ ႁူႉၸၵ်း သဵင် ဢမ်ႇလႆႈ',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'သူင်ႇ',
});

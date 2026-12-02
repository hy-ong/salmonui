// Santali (Ol Chiki) text of the @salmonui/inputs families. Santali plural
// categories are one, two and other; counted nouns do not change.

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description, in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'ᱟᱨᱟᱜ'],
  [45, 'ᱠᱚᱢᱞᱟ'],
  [70, 'ᱥᱟᱥᱟᱝ'],
  [100, 'ᱥᱟᱥᱟᱝ ᱦᱟᱹᱨᱭᱟᱹᱲ'],
  [155, 'ᱦᱟᱹᱨᱭᱟᱹᱲ'],
  [190, 'ᱟᱥᱢᱟᱱᱤ'],
  [250, 'ᱞᱤᱞ'],
  [285, 'ᱵᱮᱸᱜᱚᱱᱤ'],
  [330, 'ᱢᱮᱡᱮᱱᱴᱟ'],
  [345, 'ᱜᱩᱞᱟᱹᱵᱤ'],
  [361, 'ᱟᱨᱟᱜ'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'ᱟᱨᱟᱜ';

/** A Santali description of a color for `aria-valuetext` and swatch names: lightness and saturation, then the hue. */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'ᱯᱟᱨᱚᱢ ᱧᱮᱞᱚᱜ';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'ᱟᱹᱰᱤ ᱜᱟᱲᱦᱟ ' : l < 38 ? 'ᱜᱟᱲᱦᱟ ' : l > 85 ? 'ᱟᱹᱰᱤ ᱦᱟᱞᱠᱟ ' : l > 65 ? 'ᱦᱟᱞᱠᱟ ' : '';
  let name: string;
  if (l < 6) name = 'ᱦᱮᱸᱫᱮ';
  else if (l > 97) name = 'ᱯᱩᱸᱰ';
  else if (s < 10) name = `${lightness}ᱫᱷᱩᱥᱨᱟ`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'ᱠᱚᱢᱞᱟ' || hue === 'ᱟᱨᱟᱜ') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'ᱫᱷᱩᱥᱨᱟ ᱞᱮᱠᱟᱱ ' : s > 85 ? 'ᱠᱟᱲᱟ ' : ''}${brown ? 'ᱵᱷᱩᱨᱟ' : hue}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% ᱵᱟᱝ ᱯᱟᱨᱚᱢ ᱧᱮᱞᱚᱜ` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ᱢᱮᱴᱟᱣ',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ᱢᱮᱴᱟᱣ',
  incomplete: 'ᱫᱟᱭᱟ ᱠᱟᱛᱮ ᱜᱚᱱᱚᱝ ᱯᱩᱨᱟᱹᱣ ᱢᱮ ᱾',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'ᱵᱟᱲᱦᱟᱣ',
  decrement: 'ᱠᱚᱢ',
  clear: 'ᱢᱮᱴᱟᱣ',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'ᱡᱚᱛᱚ {0} ᱟᱠᱷᱚᱨ ᱟᱫᱮᱨ ᱢᱮ', two: 'ᱡᱚᱛᱚ {0} ᱟᱠᱷᱚᱨ ᱟᱫᱮᱨ ᱢᱮ', other: 'ᱡᱚᱛᱚ {0} ᱟᱠᱷᱚᱨ ᱟᱫᱮᱨ ᱢᱮ' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: '{0}/{1} ᱤᱯᱤᱞ', two: '{0}/{1} ᱤᱯᱤᱞ', other: '{0}/{1} ᱤᱯᱤᱞ' },
  clear: 'ᱤᱯᱤᱞ ᱢᱮᱴᱟᱣ',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'ᱠᱚᱢ ᱠᱷᱚᱱ ᱠᱚᱢ',
  end: 'ᱵᱮᱥᱤ ᱠᱷᱚᱱ ᱵᱮᱥᱤ',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'ᱨᱮᱫ ᱵᱟᱪᱷᱟᱣ ᱥᱮ ᱱᱚᱸᱰᱮ ᱫᱚᱦᱚ',
  uploadAll: 'ᱟᱯᱞᱚᱰ',
  clearAll: 'ᱢᱮᱴᱟᱣ',
  removeFile: '{0} ᱚᱪᱚᱜ',
  cancelFile: '{0} ᱵᱟᱹᱛᱤᱞ',
  retryFile: '{0} ᱫᱩᱦᱲᱟᱹ ᱪᱮᱥᱴᱟ',
  filesAdded: { one: '{0} ᱨᱮᱫ ᱥᱮᱞᱮᱫ ᱮᱱᱟ', two: '{0} ᱨᱮᱫ ᱥᱮᱞᱮᱫ ᱮᱱᱟ', other: '{0} ᱨᱮᱫ ᱥᱮᱞᱮᱫ ᱮᱱᱟ' },
  queued: 'ᱛᱮᱭᱟᱨ',
  uploading: 'ᱟᱯᱞᱚᱰ ᱠᱟᱱᱟ',
  uploaded: 'ᱟᱯᱞᱚᱰ ᱮᱱᱟ',
  error: 'ᱟᱯᱞᱚᱰ ᱵᱟᱝ ᱦᱩᱭ ᱫᱟᱲᱮᱭᱮᱱᱟ',
  canceled: 'ᱵᱟᱹᱛᱤᱞ ᱮᱱᱟ',
  type: 'ᱨᱮᱫ ᱞᱮᱠᱟᱱ ᱵᱟᱝ ᱦᱟᱛᱟᱣᱚᱜᱼᱟ',
  tooSmall: 'ᱟᱹᱰᱤ ᱦᱩᱰᱤᱧ (ᱠᱚᱢ ᱠᱷᱚᱱ ᱠᱚᱢ {0})',
  tooLarge: 'ᱟᱹᱰᱤ ᱢᱟᱨᱟᱝ (ᱵᱮᱥᱤ ᱠᱷᱚᱱ ᱵᱮᱥᱤ {0})',
  tooMany: { one: 'ᱟᱹᱰᱤ ᱟᱭᱢᱟ ᱨᱮᱫ (ᱵᱮᱥᱤ ᱠᱷᱚᱱ ᱵᱮᱥᱤ {0})', two: 'ᱟᱹᱰᱤ ᱟᱭᱢᱟ ᱨᱮᱫ (ᱵᱮᱥᱤ ᱠᱷᱚᱱ ᱵᱮᱥᱤ {0})', other: 'ᱟᱹᱰᱤ ᱟᱭᱢᱟ ᱨᱮᱫ (ᱵᱮᱥᱤ ᱠᱷᱚᱱ ᱵᱮᱥᱤ {0})' },
  upload: 'ᱟᱯᱞᱚᱰ ᱵᱟᱝ ᱦᱩᱭ ᱫᱟᱲᱮᱭᱮᱱᱟ',
  remove: 'ᱚᱪᱚᱜ ᱵᱟᱝ ᱦᱩᱭ ᱫᱟᱲᱮᱭᱮᱱᱟ',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'ᱥᱚᱦᱤ, ᱠᱷᱟᱹᱞᱤ',
  signed: 'ᱥᱚᱦᱤ, ᱥᱚᱦᱤ ᱟᱠᱟᱱᱟ',
  typeMode: 'ᱟᱢᱟᱜ ᱧᱩᱛᱩᱢ ᱚᱞ ᱢᱮ',
  typeLabel: 'ᱧᱩᱛᱩᱢ',
  clear: 'ᱢᱮᱴᱟᱣ',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'ᱨᱚᱝ',
  dialog: 'ᱨᱚᱝ ᱵᱟᱪᱷᱟᱣᱤᱡ',
  area: 'ᱨᱚᱝ ᱜᱟᱲᱦᱟ ᱟᱨ ᱢᱟᱨᱥᱟᱞ',
  colors: 'ᱨᱚᱝ ᱠᱚ',
  recentColors: 'ᱱᱤᱛᱚᱜ ᱨᱮᱭᱟᱜ ᱨᱚᱝ',
  noColor: 'ᱨᱚᱝ ᱵᱟᱹᱱᱩᱜᱼᱟ',
  apply: 'ᱞᱟᱜᱟᱣ',
  cancel: 'ᱵᱟᱹᱛᱤᱞ',
  current: 'ᱱᱤᱛᱚᱜ',
  previous: 'ᱢᱟᱲᱟᱝ',
  clear: 'ᱢᱮᱴᱟᱣ',
  hex: 'ᱦᱮᱠᱥ',
  switchToSwatches: 'ᱨᱚᱝ ᱯᱟᱴᱤ ᱩᱫᱩᱜ',
  switchToArea: 'ᱨᱚᱝ ᱡᱟᱭᱜᱟ ᱩᱫᱩᱜ',
  saturation: 'ᱨᱚᱝ ᱜᱟᱲᱦᱟ',
  brightness: 'ᱢᱟᱨᱥᱟᱞ',
  hue: 'ᱦᱤᱭᱩ',
  alpha: 'ᱟᱞᱯᱷᱟ',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'ᱨᱚᱝ',
  saturation: 'ᱨᱚᱝ ᱜᱟᱲᱦᱟ',
  brightness: 'ᱢᱟᱨᱥᱟᱞ',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'ᱦᱤᱭᱩ',
  alpha: 'ᱟᱞᱯᱷᱟ',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ᱢᱮᱴᱟᱣ',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'ᱨᱚᱝ ᱵᱟᱹᱱᱩᱜᱼᱟ',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'ᱨᱚᱝ ᱠᱚ',
  noColor: 'ᱨᱚᱝ ᱵᱟᱹᱱᱩᱜᱼᱟ',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'ᱨᱚᱲ ᱠᱷᱚᱱ ᱚᱞ',
  start: 'ᱟᱸᱡᱚᱢ ᱮᱛᱦᱚᱵ',
  stop: 'ᱟᱸᱡᱚᱢ ᱛᱤᱝᱜᱩ',
  unsupported: 'ᱱᱚᱶᱟ ᱵᱽᱨᱟᱣᱡᱟᱨ ᱨᱮ ᱨᱚᱲ ᱪᱤᱱᱦᱟᱹᱣ ᱵᱟᱝ ᱧᱟᱢᱚᱜ ᱠᱟᱱᱟ',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'ᱡᱟᱢᱟ',
});

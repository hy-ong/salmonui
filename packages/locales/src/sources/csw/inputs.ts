// Swampy Cree (syllabics) text of the @salmonui/inputs families. The
// `validation*` keys of every field are the `validation` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description in @salmonui/inputs (color.ts), in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'ᒥᐦᑳᐧᐤ'],
  [45, 'ᒥᐦᑯᓵᐚᐤ'],
  [70, 'ᐅᓵᐚᐤ'],
  [100, 'ᐅᓵᐏᐊᐢᑭᐦᑕᑳᐧᐤ'],
  [155, 'ᐊᐢᑭᐦᑕᑳᐧᐤ'],
  [190, 'ᓰᐱᐦᑭᐧᐊᐢᑭᐦᑕᑳᐧᐤ'],
  [250, 'ᓰᐱᐦᑳᐧᐤ'],
  [285, 'ᓃᐹᒫᓈᑕᐣ'],
  [330, 'ᓃᐹᒥᒥᐦᑳᐧᐤ'],
  [345, 'ᐚᐱᒥᐦᑳᐧᐤ'],
  [361, 'ᒥᐦᑳᐧᐤ'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'ᒥᐦᑳᐧᐤ';

/**
 * A Swampy Cree description of a color: the modifiers follow the color. Not
 * exported: every named export of this file is a catalog family.
 */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'ᓵᐳᐚᐢᑌᐤ';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ', ᒥᐢᑕᐦᐃ ᑎᐱᐢᑭᓈᑲᐧᐣ' : l < 38 ? ', ᑎᐱᐢᑭᓈᑲᐧᐣ' : l > 85 ? ', ᒥᐢᑕᐦᐃ ᐚᓭᓈᑲᐧᐣ' : l > 65 ? ', ᐚᓭᓈᑲᐧᐣ' : '';
  let name: string;
  if (l < 6) name = 'ᑲᐢᑭᑌᐚᐤ';
  else if (l > 97) name = 'ᐚᐱᐢᑳᐤ';
  else if (s < 10) name = `ᐚᐱᓈᑲᐧᐣ${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'ᒥᐦᑯᓵᐚᐤ' || hue === 'ᒥᐦᑳᐧᐤ') && l < 38 && s < 85;
    name = `${brown ? 'ᑲᐢᑭᑌᐏᐅᓵᐚᐤ' : hue}${s < 35 ? ', ᐚᐱᓈᑯᓯᐤ' : s > 85 ? ', ᓲᐦᑭᓈᑲᐧᐣ' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, ᑲᐢᑭᑌᐏᓈᑲᐧᐣ ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ᑳᓰᓇ',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ᑳᓰᓇ',
  incomplete: 'ᑮᓯᒪᓯᓇᐦᐊ ᐆᒪ᙮',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'ᐊᔨᐚᑭᐦᑕ',
  decrement: 'ᐊᐱᓰᓯᐦᑕ',
  clear: 'ᑳᓰᓇ',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'ᒪᓯᓇᐦᐊ ᑲᐦᑭᓇᐤ ᒪᓯᓇᐦᐃᑫᐏᓂᓴ ({0})',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{0} ᐅᐦᒋ {1} ᐊᒑᐦᑯᓴᐠ',
  clear: 'ᑳᓰᓇ ᐊᒑᐦᑯᓴᐠ',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'ᑳᐊᐱᓰᓯᐠ',
  end: 'ᑳᒥᓯᑭᑎᐠ',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'ᓇᑐᓇ ᐊᐦᐴ ᐸᑭᑎᓇ ᒪᓯᓇᐦᐃᑲᓇ ᐆᑕ',
  uploadAll: 'ᐅᐦᐱᓇ',
  clearAll: 'ᑳᓰᓇ',
  removeFile: 'ᐅᑎᓇ {0}',
  cancelFile: 'ᐴᓂ {0}',
  retryFile: 'ᑮᐦᑖᐧᒼ ᑯᒋᐦᑕ {0}',
  filesAdded: 'ᒪᓯᓇᐦᐃᑲᓇ ᑕᑲᐧᐢᑖᐘ: {0}',
  queued: 'ᑲᐧᔮᒋᐊᔮᐤ',
  uploading: 'ᐁᐅᐦᐱᓇᒥᕽ',
  uploaded: 'ᐅᐦᐱᓇᒥᐤ',
  error: 'ᐅᐦᐱᓇᒫᐣ ᒫᔨᐸᓂᐤ',
  canceled: 'ᐴᓂᐦᑖᐤ',
  type: 'ᒨᓇ ᐆᒪ ᒪᓯᓇᐦᐃᑲᐣ ᐃᓰᐦᒋᑳᑌᐤ',
  tooSmall: 'ᓇᐘᐨ ᐊᐱᓰᓯᐣ ᐃᐢᐲᕽ {0}',
  tooLarge: 'ᓇᐘᐨ ᒥᓯᑭᑎᐣ ᐃᐢᐲᕽ {0}',
  tooMany: 'ᐊᔨᐚᐠ ᒪᓯᓇᐦᐃᑲᓇ ᐃᐢᐲᕽ {0}',
  upload: 'ᐅᐦᐱᓇᒫᐣ ᒫᔨᐸᓂᐤ',
  remove: 'ᐅᑎᓇᒫᐣ ᒫᔨᐸᓂᐤ',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'ᐑᐦᐅᐏᐣ ᒪᓯᓇᐦᐃᑫᐏᐣ, ᓇᒪ ᑮᑲᐧᕀ',
  signed: 'ᐑᐦᐅᐏᐣ ᒪᓯᓇᐦᐃᑫᐏᐣ, ᒪᓯᓇᐦᐊᒥᐤ',
  typeMode: 'ᒪᓯᓇᐦᐊ ᑭᐑᐦᐅᐏᐣ',
  typeLabel: 'ᐑᐦᐅᐏᐣ',
  clear: 'ᑳᓰᓇ',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'ᐃᑕᓯᓈᐢᑌᐏᐣ',
  dialog: 'ᓇᐘᓲᓇ ᐃᑕᓯᓈᐢᑌᐏᐣ',
  area: 'ᓲᐦᑭᐃᑕᓯᓈᐢᑌᐏᐣ ᐁᑲᐧ ᐚᓭᐢᑲᐧᐣ',
  colors: 'ᐃᑕᓯᓈᐢᑌᐏᓇ',
  recentColors: 'ᑳᐅᐢᑳᔨᐏᑭ ᐃᑕᓯᓈᐢᑌᐏᓇ',
  noColor: 'ᓇᒪ ᐃᑕᓯᓈᐢᑌᐏᐣ',
  apply: 'ᐋᐸᒋᐦᑕ',
  cancel: 'ᐴᓂ',
  current: 'ᐊᓄᐦᐨ',
  previous: 'ᑳᑮᓯᐸᓂᐠ',
  clear: 'ᑳᓰᓇ',
  hex: 'Hex',
  switchToSwatches: 'ᐚᐸᐦᑎᐦᐃᐍ ᐃᑕᓯᓈᐢᑌᐏᓇ',
  switchToArea: 'ᐚᐸᐦᑎᐦᐃᐍ ᐃᑕᓯᓈᐢᑌᐏᐣ ᐚᐢᑳᐦᐃᑲᐣ',
  saturation: 'ᓲᐦᑭᐃᑕᓯᓈᐢᑌᐏᐣ',
  brightness: 'ᐚᓭᐢᑲᐧᐣ',
  hue: 'ᐃᑕᓯᓈᐢᑌᐏᐣ',
  alpha: 'ᑲᐢᑭᑌᐏᓈᑲᐧᐣ',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'ᐃᑕᓯᓈᐢᑌᐏᐣ',
  saturation: 'ᓲᐦᑭᐃᑕᓯᓈᐢᑌᐏᐣ',
  brightness: 'ᐚᓭᐢᑲᐧᐣ',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'ᐃᑕᓯᓈᐢᑌᐏᐣ',
  alpha: 'ᑲᐢᑭᑌᐏᓈᑲᐧᐣ',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ᑳᓰᓇ',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'ᓇᒪ ᐃᑕᓯᓈᐢᑌᐏᐣ',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'ᐃᑕᓯᓈᐢᑌᐏᓇ',
  noColor: 'ᓇᒪ ᐃᑕᓯᓈᐢᑌᐏᐣ',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'ᐲᑭᐢᑫᐧᐏᐣ ᐃᓯ ᒪᓯᓇᐦᐃᑫᐏᐣ',
  start: 'ᒫᒋᓇᑐᐦᑕ',
  stop: 'ᐴᓂ ᓇᑐᐦᑕᒫᐣ',
  unsupported: 'ᒨᓇ ᐆᑕ ᑮᓇᑐᐦᑕᒥᕽ ᐲᑭᐢᑫᐧᐏᐣ',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'ᐃᑎᓴᐦᐊ',
});

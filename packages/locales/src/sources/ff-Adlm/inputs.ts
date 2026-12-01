// Pular (Adlam) text of the @salmonui/inputs families. The `validation*` keys
// of every field are the `validation` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description in @salmonui/inputs (color.ts), in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, '𞤦𞤮𞤯𞤫𞥅𞤪𞤫'],
  [45, '𞤲𞤮𞥅𞤲𞤫 𞤤𞤫𞤥𞤵𞥅𞤲𞤫'],
  [70, '𞤮𞥅𞤤𞤯𞤫𞥅𞤪𞤫'],
  [100, '𞤸𞤢𞥄𞤳𞤯𞤫𞥅𞤪𞤫 𞤮𞥅𞤤𞤯𞤫𞥅𞤪𞤫'],
  [155, '𞤸𞤢𞥄𞤳𞤯𞤫𞥅𞤪𞤫'],
  [190, '𞤦𞤵𞤤𞤢𞥄𞤪𞤫 𞤸𞤢𞥄𞤳𞤯𞤫𞥅𞤪𞤫'],
  [250, '𞤦𞤵𞤤𞤢𞥄𞤪𞤫'],
  [285, '𞤦𞤮𞤯𞤫𞥅𞤪𞤫 𞤦𞤵𞤤𞤢𞥄𞤪𞤫'],
  [330, '𞤦𞤵𞤤𞤢𞥄𞤪𞤫 𞤦𞤮𞤯𞤫𞥅𞤪𞤫'],
  [345, '𞤦𞤮𞤯𞤫𞥅𞤪𞤫 𞤪𞤢𞤲𞤫𞥅𞤪𞤫'],
  [361, '𞤦𞤮𞤯𞤫𞥅𞤪𞤫'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? '𞤦𞤮𞤯𞤫𞥅𞤪𞤫';

/**
 * A Pular description of a color: the modifiers follow the color. Not
 * exported: every named export of this file is a catalog family.
 */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return '𞤰𞤫𞥅𞤱𞤼𞤮𞤼𞤮𞥅';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? '⹁ 𞤲𞤭𞤩𞥆𞤵𞤯𞤵𞤥 𞤲𞤮 𞤬𞤫𞥅𞤱𞤭' : l < 38 ? '⹁ 𞤲𞤭𞤩𞥆𞤵𞤯𞤵𞤥' : l > 85 ? '⹁ 𞤶𞤢𞤤𞤦𞤵𞤯𞤵𞤥 𞤲𞤮 𞤬𞤫𞥅𞤱𞤭' : l > 65 ? '⹁ 𞤶𞤢𞤤𞤦𞤵𞤯𞤵𞤥' : '';
  let name: string;
  if (l < 6) name = '𞤩𞤢𞤤𞤫𞥅𞤪𞤫';
  else if (l > 97) name = '𞤪𞤢𞤲𞤫𞥅𞤪𞤫';
  else if (s < 10) name = `𞤲𞤮𞥅𞤲𞤫 𞤲𞥋𞤣𞤮𞥅𞤲𞥋𞤣𞤭${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === '𞤲𞤮𞥅𞤲𞤫 𞤤𞤫𞤥𞤵𞥅𞤲𞤫' || hue === '𞤦𞤮𞤯𞤫𞥅𞤪𞤫') && l < 38 && s < 85;
    name = `${brown ? '𞤲𞤮𞥅𞤲𞤫 𞤤𞤫𞤴𞤣𞤭' : hue}${s < 35 ? '⹁ 𞤲𞥋𞤣𞤮𞥅𞤲𞥋𞤣𞤭𞤱𞤢𞤤' : s > 85 ? '⹁ 𞤶𞤢𞤤𞤦𞤢𞥄𞤪𞤭' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}⹁ 𞤲𞤭𞤩𞥆𞤫𞥅𞤲𞥋𞤣𞤫 ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: '𞤂𞤢𞤩𞥆𞤭𞤲',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: '𞤂𞤢𞤩𞥆𞤭𞤲',
  incomplete: '𞤚𞤭𞥅𞤯𞤲𞤮 𞤼𞤭𞤥𞥆𞤭𞤲 𞤬𞤮𞥅𞤲𞥋𞤣𞤵 𞤲𞥋𞤣𞤵.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: '𞤇𞤫𞤴𞤣𞤵',
  decrement: '𞤓𞤧𞤼𞤵',
  clear: '𞤂𞤢𞤩𞥆𞤭𞤲',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: '𞤐𞤢𞥄𞤼𞤲𞤵 𞤢𞤤𞤳𞤵𞤤𞤫 𞤯𞤫𞥅 𞤬𞤮𞤬 ({0})',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{0} 𞤫 𞤲𞥋𞤣𞤫𞤪 𞤳𞤮𞥅𞤣𞤫 {1}',
  clear: '𞤋𞤼𞥆𞤵 𞤳𞤮𞥅𞤣𞤫',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: '𞤑𞤮 𞤩𞤵𞤪𞤭 𞤬𞤢𞤥𞤯𞤵𞤣𞤫',
  end: '𞤑𞤮 𞤩𞤵𞤪𞤭 𞤥𞤢𞤱𞤲𞤵𞤣𞤫',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: '𞤒𞤭𞤴𞤤𞤮 𞤥𞤢𞥄 𞤯𞤢𞤷𞥆𞤵 𞤬𞤭𞤧𞤭𞤴𞤫𞥅𞤶𞤭 𞤯𞤮𞥅',
  uploadAll: '𞤇𞤢𞤲𞤼𞤵',
  clearAll: '𞤂𞤢𞤩𞥆𞤭𞤲',
  removeFile: '𞤋𞤼𞥆𞤵 {0}',
  cancelFile: '𞤖𞤢𞥄𞤴𞤼𞤵 {0}',
  retryFile: '𞤉𞤼𞤮 {0} 𞤳𞤢𞤣𞤭',
  filesAdded: '𞤊𞤭𞤧𞤭𞤴𞤫𞥅𞤶𞤭 𞤩𞤫𞤴𞤣𞤢𞥄𞤥𞤢: {0}',
  queued: '𞤋𞤲𞤢 𞤸𞤫𞤦𞤭𞥅',
  uploading: '𞤋𞤲𞤢 𞤩𞤢𞤲𞤼𞤫𞥅',
  uploaded: '𞤇𞤢𞤲𞤼𞤢𞥄𞤥𞤢',
  error: '𞤇𞤢𞤲𞤼𞤵𞤺𞤮𞤤 𞤪𞤮𞤽𞤳𞤭𞥅',
  canceled: '𞤖𞤢𞥄𞤴𞤼𞤢𞥄𞤥𞤢',
  type: '𞤊𞤢𞤲𞥆𞤵 𞤬𞤭𞤧𞤭𞤴𞤫𞥅 𞤮𞥅 𞤶𞤢𞤩𞤢𞥄𞤳𞤢',
  tooSmall: '𞤋𞤲𞤢 𞤬𞤢𞤥𞤯𞤭 {0}',
  tooLarge: '𞤋𞤲𞤢 𞤩𞤵𞤪𞤭 {0}',
  tooMany: '𞤊𞤭𞤧𞤭𞤴𞤫𞥅𞤶𞤭 𞤭𞤲𞤢 𞤩𞤵𞤪𞤭 {0}',
  upload: '𞤇𞤢𞤲𞤼𞤵𞤺𞤮𞤤 𞤪𞤮𞤽𞤳𞤭𞥅',
  remove: '𞤋𞤼𞥆𞤵𞤺𞤮𞤤 𞤪𞤮𞤽𞤳𞤭𞥅',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: '𞤅𞤭𞥅𞤬𞤢𞤲𞥋𞤣𞤫⹁ 𞤥𞤫𞤸𞤮',
  signed: '𞤅𞤭𞥅𞤬𞤢𞤲𞥋𞤣𞤫⹁ 𞤧𞤭𞥅𞤬𞤢𞥄𞤥𞤢',
  typeMode: '𞤏𞤭𞤲𞥋𞤣𞤵 𞤭𞤲𞥋𞤣𞤫 𞤥𞤢𞥄',
  typeLabel: '𞤋𞤲𞥋𞤣𞤫',
  clear: '𞤂𞤢𞤩𞥆𞤭𞤲',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: '𞤐𞤮𞥅𞤲𞤫',
  dialog: '𞤅𞤵𞤩𞤮𞤪𞤣𞤫 𞤲𞤮𞥅𞤲𞤫',
  area: '𞤚𞤭𞥅𞤯𞤲𞥋𞤣𞤫 𞤲𞤮𞥅𞤲𞤫 𞤫 𞤶𞤢𞤤𞤦𞤫𞥅𞤲𞥋𞤣𞤫',
  colors: '𞤐𞤮𞥅𞤲𞤫𞥅𞤶𞤭',
  recentColors: '𞤐𞤮𞥅𞤲𞤫𞥅𞤶𞤭 𞤩𞤵𞤪𞤯𞤭 𞤸𞤫𞤧𞤯𞤵𞤣𞤫',
  noColor: '𞤀𞤤𞤢𞥄 𞤲𞤮𞥅𞤲𞤫',
  apply: '𞤖𞤵𞥅𞤼𞤮𞤪𞤮',
  cancel: '𞤖𞤢𞥄𞤴𞤼𞤵',
  current: '𞤔𞤮𞥅𞤲𞤭',
  previous: '𞤑𞤮 𞤢𞤣𞤭𞥅',
  clear: '𞤂𞤢𞤩𞥆𞤭𞤲',
  hex: 'Hex',
  switchToSwatches: '𞤖𞤮𞤤𞥆𞤵 𞤲𞤮𞥅𞤲𞤫𞥅𞤶𞤭',
  switchToArea: '𞤖𞤮𞤤𞥆𞤵 𞤲𞤮𞤳𞥆𞤵 𞤲𞤮𞥅𞤲𞤫',
  saturation: '𞤚𞤭𞥅𞤯𞤲𞥋𞤣𞤫 𞤲𞤮𞥅𞤲𞤫',
  brightness: '𞤔𞤢𞤤𞤦𞤫𞥅𞤲𞥋𞤣𞤫',
  hue: '𞤐𞤮𞥅𞤲𞤫',
  alpha: '𞤐𞤭𞤩𞥆𞤫𞥅𞤲𞥋𞤣𞤫',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: '𞤐𞤮𞥅𞤲𞤫',
  saturation: '𞤚𞤭𞥅𞤯𞤲𞥋𞤣𞤫 𞤲𞤮𞥅𞤲𞤫',
  brightness: '𞤔𞤢𞤤𞤦𞤫𞥅𞤲𞥋𞤣𞤫',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: '𞤐𞤮𞥅𞤲𞤫',
  alpha: '𞤐𞤭𞤩𞥆𞤫𞥅𞤲𞥋𞤣𞤫',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: '𞤂𞤢𞤩𞥆𞤭𞤲',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: '𞤀𞤤𞤢𞥄 𞤲𞤮𞥅𞤲𞤫',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: '𞤐𞤮𞥅𞤲𞤫𞥅𞤶𞤭',
  noColor: '𞤀𞤤𞤢𞥄 𞤲𞤮𞥅𞤲𞤫',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: '𞤖𞤢𞥄𞤤𞤢 𞤫 𞤦𞤭𞤲𞥋𞤣𞤭',
  start: '𞤊𞤵𞤯𞥆𞤮 𞤸𞤫𞤯𞤢𞥄𞤣𞤫',
  stop: '𞤁𞤢𞤪𞤲𞤵 𞤸𞤫𞤯𞤢𞥄𞤣𞤫',
  unsupported: '𞤖𞤫𞤯𞤢𞤺𞤮𞤤 𞤸𞤢𞥄𞤤𞤢 𞤱𞤢𞥄𞤱𞤢𞥄𞤳𞤢 𞤯𞤮𞥅',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: '𞤐𞤫𞤤𞤣𞤵',
});

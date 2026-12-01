// Nuosu (Liangshan Yi) text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const RED = 'ꀊꅪ';
const ORANGE = 'ꏸꌜ';

const HUES: readonly (readonly [number, string])[] = [
  [15, RED],
  [45, ORANGE],
  [70, 'ꀊꏂ'],
  [100, 'ꀊꏂꀈꆧ'],
  [155, 'ꀈꆧ'],
  [190, 'ꏾꌜ'],
  [250, 'ꀊꃴ'],
  [285, 'ꊪꌜ'],
  [330, 'ꀺꉻ'],
  [345, 'ꃚꉻ'],
  [361, RED],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? RED;

// The words that describe a color follow its name.
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'ꄫꂰ';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'ꏂꏂ' : l < 38 ? 'ꏂ' : l > 85 ? 'ꐂꐂ' : l > 65 ? 'ꐂ' : '';
  let name: string;
  if (l < 6) name = 'ꀉꆈ';
  else if (l > 97) name = 'ꀊꐎ';
  else if (s < 10) name = `ꉷꌜ${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === ORANGE || hue === RED) && l < 38 && s < 85;
    name = `${brown ? 'ꊝꌜ' : hue}${lightness}${s < 35 ? 'ꄒꉷ' : s > 85 ? 'ꑣꑷ' : ''}`;
  }
  return color.alpha < 1 ? `${name}，ꀮꄫꂰꄖ ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ꁦꎴ',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ꁦꎴ',
  incomplete: 'ꍝꐛꁱ。',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'ꀉꑌꃅ',
  decrement: 'ꀁꑌꃅ',
  clear: 'ꁦꎴ',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'ꁱꂷ {0} ꂷꐮꐊꁱ',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{0} / {1} ꃅꏸ',
  clear: 'ꀺꃚꁦꎴ',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'ꊤꑩꍝ',
  end: 'ꊤꄉꍝ',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'ꃲꏦꌋ，ꉷꄧꃓ',
  uploadAll: 'ꎭꍧ',
  clearAll: 'ꁦꎴ',
  removeFile: '{0} ꎭꍲ',
  cancelFile: '{0} ꐎꑩ',
  retryFile: '{0} ꊖꃅ',
  filesAdded: 'ꃲꏦ {0} ꂷꊠꏦꃬꍯ',
  queued: 'ꇁꉚꐥ',
  uploading: 'ꎭꍧꐥ',
  uploaded: 'ꎭꍧꃬꍯ',
  error: 'ꎭꍧꏂꀪ',
  canceled: 'ꐎꑩꃬꍯ',
  type: 'ꃲꏦꇌꑟꀋꌬ',
  tooSmall: 'ꍸꋆ < {0}',
  tooLarge: 'ꍸꋆ > {0}',
  tooMany: 'ꃲꏦ > {0}',
  upload: 'ꎭꍧꏂꀪ',
  remove: 'ꎭꍲꏂꀪ',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'ꐂꂰ，ꀋꁱ',
  signed: 'ꐂꂰ，ꁱꃬꍯ',
  typeMode: 'ꂓꁱ',
  typeLabel: 'ꂓ',
  clear: 'ꁦꎴ',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'ꑷꌜ',
  dialog: 'ꑷꌜꌋ',
  area: 'ꀧꉾꄖ、ꆽꄖ',
  colors: 'ꑷꌜ',
  recentColors: 'ꊤꏢꑷꌜ',
  noColor: 'ꑷꌜꀋꐥ',
  apply: 'ꌬ',
  cancel: 'ꐎꑩ',
  current: 'ꀋꃋ',
  previous: 'ꂴꆽ',
  clear: 'ꁦꎴ',
  hex: 'HEX',
  switchToSwatches: 'ꌜꈄꑣꏂ',
  switchToArea: 'ꑷꌜꐔꑣꏂ',
  saturation: 'ꀧꉾꄖ',
  brightness: 'ꆽꄖ',
  hue: 'ꌜꑣ',
  alpha: 'ꄫꂰꄖ',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'ꑷꌜ',
  saturation: 'ꀧꉾꄖ',
  brightness: 'ꆽꄖ',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'ꌜꑣ',
  alpha: 'ꄫꂰꄖ',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ꁦꎴ',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'ꑷꌜꀋꐥ',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'ꑷꌜ',
  noColor: 'ꑷꌜꀋꐥ',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'ꉉꁱ',
  start: 'ꈁꏂꅲ',
  stop: 'ꅲꆏꄉ',
  unsupported: 'ꆽꇁꏾꋋꉉꁱꀋꌬ',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'ꄜꏮ',
});

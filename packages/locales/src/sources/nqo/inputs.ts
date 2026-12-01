// N'Ko (Manding) text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'ߓߌߟߋ߲'],
  [45, 'ߟߋ߲ߓߙߎ'],
  [70, 'ߣߙߍߡߜߎߡߊ'],
  [100, 'ߣߙߍߡߜߎߡߊ ߓߌ߲ߞߣߍ'],
  [155, 'ߓߌ߲ߞߣߍ'],
  [190, 'ߛߌߦߊ߲'],
  [250, 'ߓߎߟߊ'],
  [285, 'ߥߌߦߏߟߍ'],
  [330, 'ߡߊߖߋ߲ߕߊ'],
  [345, 'ߙߏߛߌ'],
  [361, 'ߓߌߟߋ߲'],
];

const RED = HUES[0]?.[1] ?? '';
const ORANGE = HUES[1]?.[1] ?? '';

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? RED;

// The descriptions follow the color name as short clauses ("it is dark").
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'ߊ߬ ߓߍ ߦߋ߯ߟߋ߲ ߓߌߟߊ';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? '߸ ߊ߬ ߝߌ߲ߡߊ߲ ߞߏߛߓߍ' : l < 38 ? '߸ ߊ߬ ߝߌ߲ߡߊ߲' : l > 85 ? '߸ ߊ߬ ߖߍߡߊ߲ ߞߏߛߓߍ' : l > 65 ? '߸ ߊ߬ ߖߍߡߊ߲' : '';
  let name: string;
  if (l < 6) name = 'ߝߌ߲';
  else if (l > 97) name = 'ߖߍ';
  else if (s < 10) name = `ߓߜߎߙߌ${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === ORANGE || hue === RED) && l < 38 && s < 85;
    name = `${brown ? 'ߓߜߐߡߊ' : hue}${lightness}${s < 35 ? '߸ ߓߜߎߙߌ ߓߍ ߊ߬ ߟߊ' : s > 85 ? '߸ ߊ߬ ߡߣߊߡߣߊ' : ''}`;
  }
  return color.alpha < 1 ? `${name}߸ ߖߍߦߓߊߟߌߦߊ ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ߛߊߣߌߦߊ',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ߛߊߣߌߦߊ',
  incomplete: 'ߤߊߞߍ ߘߝߊ.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'ߊ߬ ߗߦߊ',
  decrement: 'ߊ߬ ߘߜߐߦߊ',
  clear: 'ߛߊߣߌߦߊ',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'ߛߍߓߍ߲ߘߋ߲ ߓߍ߯ ߛߍߓߍ߲: {0}',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'ߘߟߏ: {0} ߞߊ ߓߐ {1} ߟߊ',
  clear: 'ߘߟߏ ߟߎ ߛߊߣߌߦߊ',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'ߤߊߞߍ ߝߕߌߣߌ߲',
  end: 'ߤߊߞߍ ߓߟߋߓߟߋ',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'ߝߛߌߦߋ ߟߎ ߢߣߌ ߥߊߟߌߡߊ ߎ߬ ߓߌߟߊ ߦߊ߲',
  uploadAll: 'ߟߊߦߍߟߍ߲',
  clearAll: 'ߛߊߣߌߦߊ',
  removeFile: 'ߓߐ: {0}',
  cancelFile: 'ߘߊߓߌߟߊ: {0}',
  retryFile: 'ߞߙߐߓߐ ߕߎߜߎ߲: {0}',
  filesAdded: 'ߝߛߌߦߋ ߝߙߊߟߋ߲ ߟߎ: {0}',
  queued: 'ߊ߬ ߟߊߓߍ߲ߣߋ߲',
  uploading: 'ߟߊߦߍߟߍ߲ߕߐ',
  uploaded: 'ߊ߬ ߟߊߦߍߟߍ߲ߣߊ',
  error: 'ߟߊߦߍߟߍ߲ ߡߊ ߢߍ',
  canceled: 'ߊ߬ ߘߊߓߌߟߙߊ',
  type: 'ߝߛߌߦߋ ߣߌ߲ ߛߜߎ ߡߊ ߘߊߜߊ߲',
  tooSmall: 'ߊ߬ ߞߊ ߘߜߐ ߣߌ {0} ߦߋ',
  tooLarge: 'ߊ߬ ߞߊ ߓߏ߲ ߣߌ {0} ߦߋ',
  tooMany: 'ߝߛߌߦߋ ߤߊߞߍ ߞߊ ߗߊ ߣߌ {0} ߦߋ',
  upload: 'ߟߊߦߍߟߍ߲ ߡߊ ߢߍ',
  remove: 'ߓߐߟߌ ߡߊ ߢߍ',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'ߓߟߏߣߐ߸ ߝߍ߲ ߛߌ ߕߍ',
  signed: 'ߓߟߏߣߐ߸ ߊ߬ ߓߌߟߙߊ',
  typeMode: 'ߌ߬ ߕߜߐ ߛߍߓߍ߲',
  typeLabel: 'ߕߜߐ',
  clear: 'ߛߊߣߌߦߊ',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'ߞߎߟߍߙߌ',
  dialog: 'ߞߎߟߍߙߌ ߛߎߜߊ߲ߘߌߟߊ߲',
  area: 'ߞߎߟߍߙߌ ߝߊ߲ߜߊ ߣߌ ߦߋ߯ߟߋ߲',
  colors: 'ߞߎߟߍߙߌ ߟߎ',
  recentColors: 'ߞߎߟߍߙߌ ߞߎߙߊ ߟߎ',
  noColor: 'ߞߎߟߍߙߌ ߛߌ ߕߍ',
  apply: 'ߟߊߓߊ߯ߙߊ',
  cancel: 'ߘߊߓߌߟߊ',
  current: 'ߊ߬ ߛߌߛߊ߲',
  previous: 'ߊ߬ ߝߟߐ',
  clear: 'ߛߊߣߌߦߊ',
  hex: 'Hex',
  switchToSwatches: 'ߞߎߟߍߙߌ ߡߌߛߊߟߌ ߟߎ ߦߌߙߊ',
  switchToArea: 'ߞߎߟߍߙߌ ߦߙߐ ߦߌߙߊ',
  saturation: 'ߞߎߟߍߙߌ ߝߊ߲ߜߊ',
  brightness: 'ߦߋ߯ߟߋ߲',
  hue: 'ߞߎߟߍߙߌ ߛߜߎ',
  alpha: 'ߖߍߦߓߊߟߌߦߊ',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'ߞߎߟߍߙߌ',
  saturation: 'ߞߎߟߍߙߌ ߝߊ߲ߜߊ',
  brightness: 'ߦߋ߯ߟߋ߲',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'ߞߎߟߍߙߌ ߛߜߎ',
  alpha: 'ߖߍߦߓߊߟߌߦߊ',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ߛߊߣߌߦߊ',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'ߞߎߟߍߙߌ ߛߌ ߕߍ',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'ߞߎߟߍߙߌ ߟߎ',
  noColor: 'ߞߎߟߍߙߌ ߛߌ ߕߍ',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'ߞߎߡߊ ߞߊ ߛߍߓߍ߲',
  start: 'ߟߊߡߍ߲ߣߌ ߘߊߡߌߣߍ',
  stop: 'ߟߊߡߍ߲ߣߌ ߟߊߖߐ',
  unsupported: 'ߞߎߡߊ ߘߐ߲ߣߌ ߕߍ ߛߙߐ ߣߌ߲ ߥߍߓߎ ߟߊߖߍߟߊ߲ ߣߊ',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'ߊ߬ ߗߌ',
});

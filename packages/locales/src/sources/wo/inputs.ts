// Wolof text of the @salmonui/inputs families. The `validation*` keys of every
// field are the `validation` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description in @salmonui/inputs (color.ts), in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'xonq'],
  [45, 'oraas'],
  [70, 'mboq'],
  [100, 'mboq-wert'],
  [155, 'wert'],
  [190, 'bulo-wert'],
  [250, 'bulo'],
  [285, 'bissaab'],
  [330, 'bissaab-xonq'],
  [345, 'roos'],
  [361, 'xonq'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'xonq';

/**
 * A Wolof description of a color ("wert, bu jolli, bu lëndëm"): the modifiers
 * follow the color. Not exported: every named export of this file is a
 * catalog family.
 */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'leer-leer';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ', bu lëndëm lool' : l < 38 ? ', bu lëndëm' : l > 85 ? ', bu leer lool' : l > 65 ? ', bu leer' : '';
  let name: string;
  if (l < 6) name = 'ñuul';
  else if (l > 97) name = 'weex';
  else if (s < 10) name = `dóom${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'oraas' || hue === 'xonq') && l < 38 && s < 85;
    name = `${brown ? 'mélow suuf' : hue}${s < 35 ? ', bu niru dóom' : s > 85 ? ', bu jolli' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, feeñaay ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Setal',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Setal',
  incomplete: 'Matalal tolluwaay bi.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Yokk',
  decrement: 'Wàññi',
  clear: 'Setal',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Dugalal araf yépp ({0})',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{0} biddiw ci {1}',
  clear: 'Setal settantal bi',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Gën a tuuti',
  end: 'Gën a bari',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Tànnal fiise walla nga yóbbu leen fii',
  uploadAll: 'Yebal',
  clearAll: 'Setal',
  removeFile: 'Dindi: {0}',
  cancelFile: 'Neenal: {0}',
  retryFile: 'Jéemaat: {0}',
  filesAdded: 'Fiise yu ñu yokk: {0}',
  queued: 'Pare na',
  uploading: 'Mu ngi yebal',
  uploaded: 'Yebal nañu ko',
  error: 'Yebal bi antuwul',
  canceled: 'Neenal nañu ko',
  type: 'Xeetu fiise bii mayuñu ko',
  tooSmall: 'Dafa yées {0}',
  tooLarge: 'Dafa ëpp {0}',
  tooMany: 'Fiise yi dañoo bari (lu ëpp {0})',
  upload: 'Yebal bi antuwul',
  remove: 'Dindi bi antuwul',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Xaatim, amul dara',
  signed: 'Xaatim, xaatim nañu',
  typeMode: 'Bindal sa tur',
  typeLabel: 'Tur',
  clear: 'Setal',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Mélo',
  dialog: 'Tànnukaayu mélo',
  area: 'Xeeñ ak leeraay',
  colors: 'Mélo yi',
  recentColors: 'Mélo yu mujj yi',
  noColor: 'Amul mélo',
  apply: 'Jëfandikoo',
  cancel: 'Neenal',
  current: 'Bi nekk',
  previous: 'Bi jiitu',
  clear: 'Setal',
  hex: 'HEX',
  switchToSwatches: 'Wone mélo yu waajal',
  switchToArea: 'Wone bérabu mélo',
  saturation: 'Xeeñ',
  brightness: 'Leeraay',
  hue: 'Mélo',
  alpha: 'Feeñaay',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Mélo',
  saturation: 'Xeeñ',
  brightness: 'Leeraay',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Mélo',
  alpha: 'Feeñaay',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Setal',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Amul mélo',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Mélo yi',
  noColor: 'Amul mélo',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Wax ngir bind',
  start: 'Tàmbali déglu',
  stop: 'Taxawal déglu',
  unsupported: 'Xàmmee wax jàppandiwul ci brawsër bii',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Yónne',
});

// Southern Sotho (South African orthography) text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description in @salmonui/inputs (color.ts), in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'kgubedu'],
  [45, 'lamunu'],
  [70, 'tshehla'],
  [100, 'tala e tshehla'],
  [155, 'tala'],
  [190, 'tala ya lewatle'],
  [250, 'tala ya lehodimo'],
  [285, 'pherese'],
  [330, 'pherese e kgubedu'],
  [345, 'pinki'],
  [361, 'kgubedu'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'kgubedu';

// The descriptions follow the color word as relative clauses ("tala e lefifi").
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'e bonaletsang';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' e lefifi haholo' : l < 38 ? ' e lefifi' : l > 85 ? ' e kganya haholo' : l > 65 ? ' e kganyang' : '';
  let name: string;
  if (l < 6) name = 'ntsho';
  else if (l > 97) name = 'tshweu';
  else if (s < 10) name = `putswa${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'lamunu' || hue === 'kgubedu') && l < 38 && s < 85;
    name = `${brown ? 'sootho' : hue}${s < 35 ? ' e putswanyana' : s > 85 ? ' e hlakileng' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, ho se bonaletse ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Hlwekisa',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Hlwekisa',
  incomplete: 'Ka kopo, tlatsa boleng bo felletseng.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Eketsa',
  decrement: 'Fokotsa',
  clear: 'Hlwekisa',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Kenya tlhaku e le {0}', other: 'Kenya ditlhaku tsohle tse {0}' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: 'Dinaledi: {0} ho {1}', other: 'Dinaledi: {0} ho {1}' },
  clear: 'Hlwekisa tekanyo',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Bonyane',
  end: 'Boholo',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Batla kapa o lahlele difaele mona',
  uploadAll: 'Kenya',
  clearAll: 'Hlwekisa',
  removeFile: 'Tlosa {0}',
  cancelFile: 'Khansela {0}',
  retryFile: 'Leka hape: {0}',
  filesAdded: { one: 'Faele e le {0} e kentswe', other: 'Difaele tse {0} di kentswe' },
  queued: 'E loketse',
  uploading: 'E a kenngwa',
  uploaded: 'E kentswe',
  error: 'Ho kenya ho hlolehile',
  canceled: 'E khanseletswe',
  type: 'Mofuta ona wa faele ha o dumellwe',
  tooSmall: 'E nyane ho feta {0}',
  tooLarge: 'E kgolo ho feta {0}',
  tooMany: { one: 'Difaele di feta {0}', other: 'Difaele di feta {0}' },
  upload: 'Ho kenya ho hlolehile',
  remove: 'Ho tlosa ho hlolehile',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Motekeno, ha ho letho',
  signed: 'Motekeno, o tekennwe',
  typeMode: 'Ngola lebitso la hao',
  typeLabel: 'Lebitso',
  clear: 'Hlwekisa',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Mmala',
  dialog: 'Sekgethi sa mmala',
  area: 'Botebo le kganya',
  colors: 'Mebala',
  recentColors: 'Mebala ya morao-rao',
  noColor: 'Ha ho mmala',
  apply: 'Sebedisa',
  cancel: 'Khansela',
  current: 'Ya hona jwale',
  previous: 'Ya pele',
  clear: 'Hlwekisa',
  hex: 'Hex',
  switchToSwatches: 'Bontsha disampole tsa mebala',
  switchToArea: 'Bontsha sebaka sa mmala',
  saturation: 'Botebo ba mmala',
  brightness: 'Kganya',
  hue: 'Mofuta wa mmala',
  alpha: 'Alfa',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Mmala',
  saturation: 'Botebo ba mmala',
  brightness: 'Kganya',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Mofuta wa mmala',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Hlwekisa',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Ha ho mmala',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Mebala',
  noColor: 'Ha ho mmala',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Puo ho ya mongolo',
  start: 'Qala ho mamela',
  stop: 'Emisa ho mamela',
  unsupported: 'Ho tseba puo ha ho tshehetswe sebatling sena',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Romela',
});

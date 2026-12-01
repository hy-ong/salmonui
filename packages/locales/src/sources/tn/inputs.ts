// Tswana text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description in @salmonui/inputs (color.ts), in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'khibidu'],
  [45, 'namune'],
  [70, 'serolwana'],
  [100, 'tala e e serolwana'],
  [155, 'tala'],
  [190, 'tala ya lewatle'],
  [250, 'tala ya legodimo'],
  [285, 'phepole'],
  [330, 'phepole e e khibidu'],
  [345, 'pinki'],
  [361, 'khibidu'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'khibidu';

// The descriptions follow the color word as relative clauses ("tala e e lefifi").
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'e e bonaletsang';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' e e lefifi thata' : l < 38 ? ' e e lefifi' : l > 85 ? ' e e phatsimang thata' : l > 65 ? ' e e phatsimang' : '';
  let name: string;
  if (l < 6) name = 'ntsho';
  else if (l > 97) name = 'tshweu';
  else if (s < 10) name = `thokwa${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'namune' || hue === 'khibidu') && l < 38 && s < 85;
    name = `${brown ? 'boraone' : hue}${s < 35 ? ' e e thokwanyana' : s > 85 ? ' e e galalelang' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, go sa bonaletse ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Phepafatsa',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Phepafatsa',
  incomplete: 'Ka kopo tlatsa boleng jotlhe.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Oketsa',
  decrement: 'Fokotsa',
  clear: 'Phepafatsa',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Tsenya tlhaka e le {0}', other: 'Tsenya ditlhaka tsotlhe di le {0}' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: 'Dinaledi: {0} mo go {1}', other: 'Dinaledi: {0} mo go {1}' },
  clear: 'Phepafatsa selekanyo',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Bonnye',
  end: 'Bogolo',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Batla kgotsa o latlhele difaele fa',
  uploadAll: 'Tsenya',
  clearAll: 'Phepafatsa',
  removeFile: 'Tlosa {0}',
  cancelFile: 'Khansela {0}',
  retryFile: 'Leka gape: {0}',
  filesAdded: { one: 'Faele e le {0} e tsentswe', other: 'Difaele di le {0} di tsentswe' },
  queued: 'E siametse',
  uploading: 'Go a tsenngwa',
  uploaded: 'E tsentswe',
  error: 'Go tsenya go paletswe',
  canceled: 'E khanseletswe',
  type: 'Mofuta o wa faele ga o letlelelwe',
  tooSmall: 'E nnye go feta {0}',
  tooLarge: 'E kgolo go feta {0}',
  tooMany: { one: 'Difaele di feta {0}', other: 'Difaele di feta {0}' },
  upload: 'Go tsenya go paletswe',
  remove: 'Go tlosa go paletswe',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Tshaeno, ga go na sepe',
  signed: 'Tshaeno, e saenilwe',
  typeMode: 'Kwala leina la gago',
  typeLabel: 'Leina',
  clear: 'Phepafatsa',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Mmala',
  dialog: 'Setlhophi sa mmala',
  area: 'Boteng le phatsimo',
  colors: 'Mebala',
  recentColors: 'Mebala ya bosheng',
  noColor: 'Ga go na mmala',
  apply: 'Dirisa',
  cancel: 'Khansela',
  current: 'Wa jaanong',
  previous: 'Wa pele',
  clear: 'Phepafatsa',
  hex: 'Hex',
  switchToSwatches: 'Bontsha dikao tsa mebala',
  switchToArea: 'Bontsha lefelo la mmala',
  saturation: 'Boteng jwa mmala',
  brightness: 'Phatsimo',
  hue: 'Mofuta wa mmala',
  alpha: 'Alefa',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Mmala',
  saturation: 'Boteng jwa mmala',
  brightness: 'Phatsimo',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Mofuta wa mmala',
  alpha: 'Alefa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Phepafatsa',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Ga go na mmala',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Mebala',
  noColor: 'Ga go na mmala',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Puo go ya mokwalong',
  start: 'Simolola go reetsa',
  stop: 'Emisa go reetsa',
  unsupported: 'Go lemoga puo ga go tshegediwe mo sebatling se',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Romela',
});

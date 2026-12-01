// Xhosa text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'bomvu'],
  [45, 'orenji'],
  [70, 'mthubi'],
  [100, 'mthubi-luhlaza'],
  [155, 'luhlaza'],
  [190, 'sayani'],
  [250, 'bhlowu'],
  [285, 'mfusa'],
  [330, 'majenta'],
  [345, 'pinki'],
  [361, 'bomvu'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'bomvu';

// The descriptions follow the color name and agree with "umbala" (color).
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'ocacileyo';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' omnyama kakhulu' : l < 38 ? ' omnyama' : l > 85 ? ' okhanya kakhulu' : l > 65 ? ' okhanyayo' : '';
  let name: string;
  if (l < 6) name = 'mnyama';
  else if (l > 97) name = 'mhlophe';
  else if (s < 10) name = `ngwevu${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (color.hue < 45 || color.hue >= 345) && l < 38 && s < 85;
    name = `${brown ? 'mdaka' : hue}${lightness}${s < 35 ? ' onongwevu' : s > 85 ? ' oqaqambileyo' : ''}`;
  }
  return color.alpha < 1 ? `${name}, ukungacaci ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Coca',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Coca',
  incomplete: 'Nceda ugqibezele ixabiso.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Nyusa',
  decrement: 'Thoba',
  clear: 'Coca',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Faka bonke oonobumba: {0}',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: '{0} kwinkwenkwezi enye', other: '{0} kwiinkwenkwezi ezi-{1}' },
  clear: 'Cima umlinganiselo',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Ubuncinane',
  end: 'Ubuninzi',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Khangela okanye ulahle iifayile apha',
  uploadAll: 'Nyusela',
  clearAll: 'Coca',
  removeFile: 'Susa: {0}',
  cancelFile: 'Rhoxisa: {0}',
  retryFile: 'Zama kwakhona: {0}',
  filesAdded: { one: 'Kongezwe ifayile enye', other: 'Kongezwe iifayile ezi-{0}' },
  queued: 'Ilungile',
  uploading: 'Iyanyuselwa',
  uploaded: 'Inyuselwe',
  error: 'Ukunyusela akuphumelelanga',
  canceled: 'Irhoxisiwe',
  type: 'Olu hlobo lwefayile aluvumelekanga',
  tooSmall: 'Incinci kuno-{0}',
  tooLarge: 'Inkulu kuno-{0}',
  tooMany: { one: 'Ngaphezulu kwefayile enye', other: 'Ngaphezulu kweefayile ezi-{0}' },
  upload: 'Ukunyusela akuphumelelanga',
  remove: 'Ukususa akuphumelelanga',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Utyikityo, alukho',
  signed: 'Utyikityo, lutyikityiwe',
  typeMode: 'Chwetheza igama lakho',
  typeLabel: 'Igama',
  clear: 'Coca',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Umbala',
  dialog: 'Isikhethi sombala',
  area: 'Ukuxinana nokukhanya',
  colors: 'Imibala',
  recentColors: 'Imibala yamva nje',
  noColor: 'Akukho mbala',
  apply: 'Sebenzisa',
  cancel: 'Rhoxisa',
  current: 'Okwangoku',
  previous: 'Owangaphambili',
  clear: 'Coca',
  hex: 'Hex',
  switchToSwatches: 'Bonisa iisampuli zemibala',
  switchToArea: 'Bonisa indawo yombala',
  saturation: 'Ukuxinana kombala',
  brightness: 'Ukukhanya',
  hue: 'Umbala-ngqo',
  alpha: 'Ukungacaci',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Umbala',
  saturation: 'Ukuxinana kombala',
  brightness: 'Ukukhanya',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Umbala-ngqo',
  alpha: 'Ukungacaci',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Coca',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Akukho mbala',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Imibala',
  noColor: 'Akukho mbala',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Intetho iye kumbhalo',
  start: 'Qala ukumamela',
  stop: 'Yeka ukumamela',
  unsupported: 'Ukuqondwa kwentetho akuxhaswa kule bhrawuza',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Ngenisa',
});

// Faroese text of the @salmonui/inputs families. Color names are masculine
// adjectives: they agree with "litur" (color).
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'reyður'],
  [45, 'appelsingulur'],
  [70, 'gulur'],
  [100, 'gulgrønur'],
  [155, 'grønur'],
  [190, 'blágrønur'],
  [250, 'bláur'],
  [285, 'fjólubláur'],
  [330, 'reyðfjólubláur'],
  [345, 'rósareyður'],
  [361, 'reyður'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'reyður';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'gjøgnumskygdur';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'sera myrkur ' : l < 38 ? 'myrkur ' : l > 85 ? 'sera ljósur ' : l > 65 ? 'ljósur ' : '';
  let name: string;
  if (l < 6) name = 'svartur';
  else if (l > 97) name = 'hvítur';
  else if (s < 10) name = `${lightness}gráur`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'appelsingulur' || hue === 'reyður') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'gráligur ' : s > 85 ? 'sterkur ' : ''}${brown ? 'brúnur' : hue}`;
  }
  return color.alpha < 1 ? `${name}, ógjøgnumskygni ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Rudda',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Rudda',
  incomplete: 'Fyll virðið heilt út.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Hækka',
  decrement: 'Lækka',
  clear: 'Rudda',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Skriva øll {0} teknini', other: 'Skriva øll {0} teknini' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: '{0} av {1} stjørnu', other: '{0} av {1} stjørnum' },
  clear: 'Rudda meting',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minst',
  end: 'Mest',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Vel ella drag fílur higar',
  uploadAll: 'Legg upp',
  clearAll: 'Rudda',
  removeFile: 'Tak burtur: {0}',
  cancelFile: 'Angra: {0}',
  retryFile: 'Royn aftur: {0}',
  filesAdded: { one: '{0} fíla løgd afturat', other: '{0} fílur lagdar afturat' },
  queued: 'Klárt',
  uploading: 'Leggur upp',
  uploaded: 'Lagt upp',
  error: 'Uppleggingin miseydnaðist',
  canceled: 'Angrað',
  type: 'Fíluslagið er ikki loyvt',
  tooSmall: 'Minni enn {0}',
  tooLarge: 'Størri enn {0}',
  tooMany: { one: 'Fleiri enn {0} fíla', other: 'Fleiri enn {0} fílur' },
  upload: 'Uppleggingin miseydnaðist',
  remove: 'Burturtøkan miseydnaðist',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Undirskrift, tóm',
  signed: 'Undirskrift, undirskrivað',
  typeMode: 'Skriva navn títt',
  typeLabel: 'Navn',
  clear: 'Rudda',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Litur',
  dialog: 'Litaveljari',
  area: 'Mettan og ljósstyrki',
  colors: 'Litir',
  recentColors: 'Nýliga brúktir litir',
  noColor: 'Eingin litur',
  apply: 'Nýt',
  cancel: 'Angra',
  current: 'Núverandi',
  previous: 'Fyrri',
  clear: 'Rudda',
  hex: 'Hex',
  switchToSwatches: 'Vís litaprøvar',
  switchToArea: 'Vís litaøki',
  saturation: 'Mettan',
  brightness: 'Ljósstyrki',
  hue: 'Litblær',
  alpha: 'Alfa',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Litur',
  saturation: 'Mettan',
  brightness: 'Ljósstyrki',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Litblær',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Rudda',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Eingin litur',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Litir',
  noColor: 'Eingin litur',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Tala til tekst',
  start: 'Byrja at lurta',
  stop: 'Steðga at lurta',
  unsupported: 'Talukenning er ikki stuðlað í hesum kaganum',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Send',
});

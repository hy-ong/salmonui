// Turkmen text of the @salmonui/inputs families.

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description, in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'gyzyl'],
  [45, 'mämişi'],
  [70, 'sary'],
  [100, 'sary-ýaşyl'],
  [155, 'ýaşyl'],
  [190, 'gök-ýaşyl'],
  [250, 'gök'],
  [285, 'melewşe'],
  [330, 'gyrmyzy'],
  [345, 'gülgüne'],
  [361, 'gyzyl'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'gyzyl';

/** Adjectives before the color name do not change with it. */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'dury';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'gaty goýy ' : l < 38 ? 'goýy ' : l > 85 ? 'gaty açyk ' : l > 65 ? 'açyk ' : '';
  let name: string;
  if (l < 6) name = 'gara';
  else if (l > 97) name = 'ak';
  else if (s < 10) name = `${lightness}çal`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'mämişi' || hue === 'gyzyl') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'çalymtyl ' : s > 85 ? 'ýiti ' : ''}${brown ? 'goňur' : hue}`;
  }
  return color.alpha < 1 ? `${name}, görünijiligi ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Arassala',
  showPassword: 'Paroly görkez',
  search: 'Gözle',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Arassala',
  incomplete: 'Bahany doly giriziň.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Köpelt',
  decrement: 'Azalt',
  clear: 'Arassala',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: '{0} nyşanyň hemmesini giriziň',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Ýyldyz: {0} / {1}',
  clear: 'Bahalandyrmany arassala',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Iň kiçi',
  end: 'Iň uly',
  thumb: '{0}-nji baha',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Faýl saýlaň ýa-da şu ýere süýräň',
  uploadAll: 'Ýükle',
  clearAll: 'Arassala',
  removeFile: 'Aýyr: {0}',
  cancelFile: 'Ýatyr: {0}',
  retryFile: 'Täzeden synanyş: {0}',
  filesAdded: 'Goşulan faýl: {0}',
  preparing: 'Işlenýär',
  queued: 'Taýýar',
  uploading: 'Ýüklenýär',
  uploaded: 'Ýüklendi',
  error: 'Ýükläp bolmady',
  canceled: 'Ýatyryldy',
  type: 'Bu görnüşli faýla rugsat ýok',
  tooSmall: 'Faýl gaty kiçi. Iň az: {0}',
  tooLarge: 'Faýl gaty uly. Iň köp: {0}',
  tooMany: 'Faýl gaty köp. Iň köp: {0}',
  upload: 'Ýükläp bolmady',
  remove: 'Aýryp bolmady',
  previewFile: 'Deslapky görnüş: {0}',
  downloadFile: 'Göçürip al: {0}',
  rejected: 'Faýl kabul edilmedi',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Gol, boş',
  signed: 'Gol, gol çekildi',
  typeMode: 'Adyňyzy ýazyň',
  typeLabel: 'At',
  clear: 'Arassala',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Reňk',
  dialog: 'Reňk saýlamak',
  area: 'Doýgunlyk we ýagtylyk',
  colors: 'Reňkler',
  recentColors: 'Soňky ulanylan reňkler',
  noColor: 'Reňk ýok',
  apply: 'Ulan',
  cancel: 'Ýatyr',
  current: 'Häzirki',
  previous: 'Öňki',
  clear: 'Arassala',
  hex: 'Hex',
  switchToSwatches: 'Reňk nusgalaryny görkez',
  switchToArea: 'Reňk meýdanyny görkez',
  saturation: 'Doýgunlyk',
  brightness: 'Ýagtylyk',
  hue: 'Reňk öwüşgini',
  alpha: 'Görünijilik',
  format: 'Reňk formaty',
  solid: 'Ýeke reňk',
  gradient: 'Gradiýent',
  stop: '{0}-nji reňk nokady',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Reňk',
  saturation: 'Doýgunlyk',
  brightness: 'Ýagtylyk',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Reňk öwüşgini',
  alpha: 'Görünijilik',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Arassala',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Reňk ýok',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Reňkler',
  noColor: 'Reňk ýok',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Sesden tekste',
  start: 'Diňläp başla',
  stop: 'Diňlemegi togtat',
  unsupported: 'Bu brauzer sesi tanamagy goldamaýar',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Iber',
});

// Quechua text of the @salmonui/inputs families.

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'puka'],
  [45, 'qillu puka'],
  [70, 'qillu'],
  [100, 'qillu qumir'],
  [155, 'qumir'],
  [190, 'qumir anqas'],
  [250, 'anqas'],
  [285, 'kulli'],
  [330, 'panti'],
  [345, 'yuraq puka'],
  [361, 'puka'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'puka';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'chuya';
  const { s, l } = color.toHsl();
  // "Darkened" and "whitened", with "very" before them.
  const lightness = l < 22 ? 'ancha yanayasqa ' : l < 38 ? 'yanayasqa ' : l > 85 ? 'ancha yuraqyasqa ' : l > 65 ? 'yuraqyasqa ' : '';
  let name: string;
  if (l < 6) name = 'yana';
  else if (l > 97) name = 'yuraq';
  else if (s < 10) name = `${lightness}uqi`;
  else {
    const brown = (color.hue < 45 || color.hue >= 345) && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'uqiyasqa ' : s > 85 ? 'kanchaq ' : ''}${brown ? 'chumpi' : hueName(color.hue)}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% mana chuya` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Pichay',
  showPassword: 'Pakasqa simita rikuchiy',
  search: 'Maskay',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Pichay',
  incomplete: 'Chanita huntachiy.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Yapay',
  decrement: 'Pisiyachiy',
  clear: 'Pichay',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Llapan sanampakunata qillqay: {0}',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Quyllurkuna: {0}, llapan {1}',
  clear: 'Chaninchayta pichay',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Aswan pisi',
  end: 'Aswan achka',
  thumb: 'Chanin {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Kipukunata akllay utaq kayman aysamuy',
  uploadAll: 'Wicharichiy',
  clearAll: 'Pichay',
  removeFile: 'Hurquy: {0}',
  cancelFile: 'Saqiy: {0}',
  retryFile: 'Yapamanta kallpachakuy: {0}',
  filesAdded: 'Yapasqa kipukuna: {0}',
  preparing: 'Ruwakuchkan',
  queued: 'Wakichisqa',
  uploading: 'Wicharichkan',
  uploaded: 'Wicharichisqa',
  error: 'Manam wicharirqanchu',
  canceled: 'Saqisqa',
  type: 'Kay laya kipuqa manam chaskisqachu',
  tooSmall: 'Nisyu huchuymi; aswan pisi: {0}',
  tooLarge: 'Nisyu hatunmi; aswan achka: {0}',
  tooMany: 'Nisyu achka kipum; aswan achka: {0}',
  upload: 'Manam wicharirqanchu',
  remove: 'Manam hurqukurqanchu',
  previewFile: 'Ñawpaqta qhaway: {0}',
  downloadFile: 'Uraykachiy: {0}',
  rejected: 'Kipuqa manam chaskisqachu',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Firma, chusaq',
  signed: 'Firma, firmasqa',
  typeMode: 'Sutikita qillqay',
  typeLabel: 'Suti',
  clear: 'Pichay',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Llimpi',
  dialog: 'Llimpi akllana',
  area: 'Llimpipa kallpan, kanchaynin',
  colors: 'Llimpikuna',
  recentColors: 'Chayraq akllasqa llimpikuna',
  noColor: 'Mana llimpiyuq',
  apply: 'Churay',
  cancel: 'Saqiy',
  current: 'Kunan kaq',
  previous: 'Ñawpaq kaq',
  clear: 'Pichay',
  hex: 'Hex',
  switchToSwatches: 'Llimpi listata rikuchiy',
  switchToArea: 'Llimpi pampata rikuchiy',
  saturation: 'Llimpipa kallpan',
  brightness: 'Kanchay',
  hue: 'Llimpipa layan',
  alpha: 'Mana chuya kay',
  format: 'Llimpipa rikchaynin',
  solid: 'Huk llimpi',
  gradient: 'Gradiente',
  stop: 'Llimpi sayana {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Llimpi',
  saturation: 'Llimpipa kallpan',
  brightness: 'Kanchay',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Llimpipa layan',
  alpha: 'Mana chuya kay',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Pichay',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Mana llimpiyuq',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Llimpikuna',
  noColor: 'Mana llimpiyuq',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Rimaymanta qillqaman',
  start: 'Uyariyta qallariy',
  stop: 'Uyariyta sayachiy',
  unsupported: 'Kay nawigadurqa manam rimayta riqsiyta atinchu',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Apachiy',
});

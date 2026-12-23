// Swahili text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'nyekundu'],
  [45, 'rangi ya chungwa'],
  [70, 'manjano'],
  [100, 'kijani manjano'],
  [155, 'kijani'],
  [190, 'samawati'],
  [250, 'buluu'],
  [285, 'zambarau'],
  [330, 'majenta'],
  [345, 'waridi'],
  [361, 'nyekundu'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'nyekundu';

// The descriptions follow the color and agree with "rangi" (color).
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'inayopitisha mwanga';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' iliyokolea sana' : l < 38 ? ' iliyokolea' : l > 85 ? ' hafifu sana' : l > 65 ? ' hafifu' : '';
  let name: string;
  if (l < 6) name = 'nyeusi';
  else if (l > 97) name = 'nyeupe';
  else if (s < 10) name = `kijivu${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (color.hue < 45 || color.hue >= 345) && l < 38 && s < 85;
    name = `${brown ? 'kahawia' : hue}${lightness}${s < 35 ? ' yenye ukijivu' : s > 85 ? ' angavu' : ''}`;
  }
  return color.alpha < 1 ? `${name}, kutopitisha mwanga ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Safisha',
  showPassword: 'Onyesha nenosiri',
  search: 'Tafuta',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Safisha',
  incomplete: 'Tafadhali kamilisha thamani.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Ongeza thamani',
  decrement: 'Punguza thamani',
  clear: 'Safisha',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Weka herufi zote {0}',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Nyota {0} kati ya {1}',
  clear: 'Ondoa ukadiriaji',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Kima cha chini',
  end: 'Kima cha juu',
  thumb: 'Thamani ya {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Chagua faili au uziburute hapa',
  uploadAll: 'Pakia',
  clearAll: 'Ondoa zote',
  removeFile: 'Ondoa {0}',
  cancelFile: 'Ghairi {0}',
  retryFile: 'Jaribu tena: {0}',
  filesAdded: 'Faili zilizoongezwa: {0}',
  preparing: 'Inachakatwa',
  queued: 'Iko tayari',
  uploading: 'Inapakia',
  uploaded: 'Imepakiwa',
  error: 'Imeshindwa kupakia',
  canceled: 'Imeghairiwa',
  type: 'Aina ya faili hairuhusiwi',
  tooSmall: 'Ni ndogo kuliko {0}',
  tooLarge: 'Ni kubwa kuliko {0}',
  tooMany: 'Idadi ya faili imezidi {0}',
  upload: 'Imeshindwa kupakia',
  remove: 'Imeshindwa kuondoa',
  previewFile: 'Hakiki {0}',
  downloadFile: 'Pakua {0}',
  rejected: 'Faili imekataliwa',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Sahihi, bado haijawekwa',
  signed: 'Sahihi, imewekwa',
  typeMode: 'Andika jina lako',
  typeLabel: 'Jina',
  clear: 'Safisha',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Rangi',
  dialog: 'Kichagua rangi',
  area: 'Ukolezaji wa rangi na mwangaza',
  colors: 'Rangi',
  recentColors: 'Rangi za hivi karibuni',
  noColor: 'Bila rangi',
  apply: 'Tumia',
  cancel: 'Ghairi',
  current: 'Ya sasa',
  previous: 'Ya awali',
  clear: 'Safisha',
  hex: 'Hex',
  switchToSwatches: 'Onyesha sampuli za rangi',
  switchToArea: 'Onyesha eneo la kuchagua rangi',
  saturation: 'Ukolezaji wa rangi',
  brightness: 'Mwangaza',
  hue: 'Aina ya rangi',
  alpha: 'Kutopitisha mwanga',
  format: 'Muundo wa rangi',
  solid: 'Rangi moja',
  gradient: 'Mteremko wa rangi',
  stop: 'Kituo cha rangi {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Rangi',
  saturation: 'Ukolezaji wa rangi',
  brightness: 'Mwangaza',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Aina ya rangi',
  alpha: 'Kutopitisha mwanga',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Safisha',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Bila rangi',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Rangi',
  noColor: 'Bila rangi',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Kubadilisha sauti kuwa maandishi',
  start: 'Anza kusikiliza',
  stop: 'Acha kusikiliza',
  unsupported: 'Utambuzi wa matamshi hautumiki kwenye kivinjari hiki',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Wasilisha',
});

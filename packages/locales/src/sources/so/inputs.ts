// Somali text of the @salmonui/inputs families. The `validation*` keys of
// every field are the `validation` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description, in degrees. Magenta and the mixed
// hues are compounds of the basic color names.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'casaan'],
  [45, 'oranji'],
  [70, 'jaalle'],
  [100, 'cagaar-jaalle'],
  [155, 'cagaar'],
  [190, 'buluug-cagaar'],
  [250, 'buluug'],
  [285, 'carwaajiis'],
  [330, 'casaan-carwaajiis'],
  [345, 'casuus'],
  [361, 'casaan'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'casaan';

/** The modifiers follow the color, joined by "oo" ("buluug aad u mugdi ah oo dhalaalaya"). */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'hufan';
  const { s, l } = color.toHsl();
  const modifiers = [l < 22 ? 'aad u mugdi ah' : l < 38 ? 'mugdi ah' : l > 85 ? 'aad u khafiif ah' : l > 65 ? 'khafiif ah' : ''];
  let name: string;
  if (l < 6) name = 'madow';
  else if (l > 97) name = 'caddaan';
  else {
    if (s < 10) name = 'dambas';
    else {
      const hue = hueName(color.hue);
      name = (hue === 'oranji' || hue === 'casaan') && l < 38 && s < 85 ? 'bunni' : hue;
      modifiers.push(s < 35 ? 'dambas u dhow' : s > 85 ? 'dhalaalaya' : '');
    }
    const used = modifiers.filter(Boolean);
    if (used.length) name = `${name} ${used.join(' oo ')}`;
  }
  return color.alpha < 1 ? `${name}, daahnaan ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Nadiifi',
  showPassword: 'Muuji erayga sirta ah',
  search: 'Raadi',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Nadiifi',
  incomplete: 'Fadlan dhammaystir qiimaha.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Kordhi',
  decrement: 'Dhin',
  clear: 'Nadiifi',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Geli xarfaha oo dhan, tiradoodu waa {0}',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Xiddigaha: {0} ee {1}',
  clear: 'Nadiifi qiimaynta',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Ugu yaraan',
  end: 'Ugu badnaan',
  thumb: 'Qiimaha {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Dooro faylal ama halkan ku soo jiid',
  uploadAll: 'Kor u rar',
  clearAll: 'Nadiifi',
  removeFile: 'Ka saar: {0}',
  cancelFile: 'Baaji: {0}',
  retryFile: 'Isku day mar kale: {0}',
  filesAdded: '{0} fayl oo lagu daray',
  preparing: 'Waa la farsameynayaa',
  queued: 'Diyaar',
  uploading: 'Kor ayaa loo rarayaa',
  uploaded: 'Kor waa loo raray',
  error: 'Kor u rariddu way fashilantay',
  canceled: 'Waa la baajiyay',
  type: 'Noocan faylka lama oggola',
  tooSmall: 'Cabbirka ugu yar ee la oggol yahay: {0}',
  tooLarge: 'Cabbirka ugu weyn ee la oggol yahay: {0}',
  tooMany: 'Tirada ugu badan ee faylasha: {0}',
  upload: 'Kor u rariddu way fashilantay',
  remove: 'Ka saariddu way fashilantay',
  previewFile: 'Horu-eeg: {0}',
  downloadFile: 'Soo deji: {0}',
  rejected: 'Faylka waa la diiday',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Saxiix, maran',
  signed: 'Saxiix, waa la saxiixay',
  typeMode: 'Qor magacaaga',
  typeLabel: 'Magac',
  clear: 'Nadiifi',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Midab',
  dialog: 'Doorashada midabka',
  area: 'Buuxnaanta iyo iftiinka',
  colors: 'Midabada',
  recentColors: 'Midabadii dhawaan la isticmaalay',
  noColor: 'Midab la’aan',
  apply: 'Dhaqangeli',
  cancel: 'Baaji',
  current: 'Hadda',
  previous: 'Kii hore',
  clear: 'Nadiifi',
  hex: 'Hex',
  switchToSwatches: 'Muuji midabada diyaarsan',
  switchToArea: 'Muuji aagga midabka',
  saturation: 'Buuxnaanta midabka',
  brightness: 'Iftiin',
  hue: 'Nooca midabka',
  alpha: 'Daahnaan',
  format: 'Qaabka midabka',
  solid: 'Hal midab',
  gradient: 'Midab isbeddel',
  stop: 'Barta midabka {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Midab',
  saturation: 'Buuxnaanta midabka',
  brightness: 'Iftiin',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Nooca midabka',
  alpha: 'Daahnaan',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Nadiifi',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Midab la’aan',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Midabada',
  noColor: 'Midab la’aan',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Codka qoraal u beddel',
  start: 'Bilow dhegaysiga',
  stop: 'Jooji dhegaysiga',
  unsupported: 'Biraawsarkani ma taageero aqoonsiga codka',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Gudbi',
});

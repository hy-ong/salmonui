// Hausa text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'ja'],
  [45, 'ruwan lemo'],
  [70, 'rawaya'],
  [100, 'kore mai ratsin rawaya'],
  [155, 'kore'],
  [190, 'shuɗi mai ratsin kore'],
  [250, 'shuɗi'],
  [285, 'shunayya'],
  [330, 'shunayya mai ratsin ja'],
  [345, 'ruwan hoda'],
  [361, 'ja'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'ja';

// The qualifiers follow the color.
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'garai-garai';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ', mai duhu sosai' : l < 38 ? ', mai duhu' : l > 85 ? ', mai haske sosai' : l > 65 ? ', mai haske' : '';
  let name: string;
  if (l < 6) name = 'baƙi';
  else if (l > 97) name = 'fari';
  else if (s < 10) name = `ruwan toka${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'ruwan lemo' || hue === 'ja') && l < 38 && s < 85;
    name = `${brown ? 'ruwan ƙasa' : hue}${s < 35 ? ', mai ratsin toka' : s > 85 ? ', mai ƙarfi' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, kaurin launi ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Share',
  showPassword: 'Nuna kalmar sirri',
  search: 'Bincika',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Share',
  incomplete: 'Da fatan za a cika ƙimar gaba ɗaya.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Ƙara',
  decrement: 'Rage',
  clear: 'Share',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Shigar da harafi {0}', other: 'Shigar da dukkan haruffa {0}' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Taurari {0} cikin {1}',
  clear: 'Share ƙimantawa',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Mafi ƙaranci',
  end: 'Mafi yawa',
  thumb: 'Ƙima {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Zaɓi fayiloli ko jawo su nan',
  uploadAll: 'Ɗora',
  clearAll: 'Share',
  removeFile: 'Cire {0}',
  cancelFile: 'Soke {0}',
  retryFile: 'Sake gwada {0}',
  filesAdded: { one: 'An ƙara fayil {0}', other: 'An ƙara fayiloli {0}' },
  preparing: 'Ana sarrafawa',
  queued: 'A shirye',
  uploading: 'Ana ɗorawa',
  uploaded: 'An ɗora',
  error: 'An kasa ɗorawa',
  canceled: 'An soke',
  type: 'Ba a yarda da irin wannan fayil ba',
  tooSmall: 'Girman bai kai {0} ba',
  tooLarge: 'Girman ya wuce {0}',
  tooMany: { one: 'Fiye da fayil {0}', other: 'Fiye da fayiloli {0}' },
  upload: 'An kasa ɗorawa',
  remove: 'An kasa cirewa',
  previewFile: 'Samfotin {0}',
  downloadFile: 'Sauke {0}',
  rejected: 'An ƙi fayil',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Sa hannu, babu komai',
  signed: 'Sa hannu, an sa hannu',
  typeMode: 'Rubuta suna',
  typeLabel: 'Suna',
  clear: 'Share',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Launi',
  dialog: 'Zaɓin launi',
  area: 'Cikar launi da haske',
  colors: 'Launuka',
  recentColors: 'Launukan baya-bayan nan',
  noColor: 'Babu launi',
  apply: 'Aiwatar',
  cancel: 'Soke',
  current: 'Na yanzu',
  previous: 'Na baya',
  clear: 'Share',
  hex: 'Lambar hex',
  switchToSwatches: 'Nuna samfuran launi',
  switchToArea: 'Nuna filin launi',
  saturation: 'Cikar launi',
  brightness: 'Haske',
  hue: 'Nauʼin launi',
  alpha: 'Alfa',
  format: 'Tsarin launi',
  solid: 'Launi ɗaya',
  gradient: 'Gauraye',
  stop: 'Matsayar launi {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Launi',
  saturation: 'Cikar launi',
  brightness: 'Haske',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Nauʼin launi',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Share',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Babu launi',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Launuka',
  noColor: 'Babu launi',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Magana zuwa rubutu',
  start: 'Fara sauraro',
  stop: 'Daina sauraro',
  unsupported: 'Wannan burauza ba ta iya gane magana',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Tura',
});

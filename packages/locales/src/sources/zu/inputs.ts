// Zulu text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read. */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'bomvu'],
  [45, 'olintshi'],
  [70, 'phuzi'],
  [100, 'phuzi oluhlaza'],
  [155, 'luhlaza okotshani'],
  [190, 'sayeni'],
  [250, 'luhlaza okwesibhakabhaka'],
  [285, 'nsomi'],
  [330, 'majenta'],
  [345, 'phinki'],
  [361, 'bomvu'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'bomvu';

// The color stem first, its shade and saturation after a comma: no noun class to agree with.
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'kucwebile';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ', kumnyama kakhulu' : l < 38 ? ', kumnyama' : l > 85 ? ', kukhanya kakhulu' : l > 65 ? ', kukhanya' : '';
  let name: string;
  if (l < 6) name = 'mnyama';
  else if (l > 97) name = 'mhlophe';
  else if (s < 10) name = `mpunga${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'olintshi' || hue === 'bomvu') && l < 38 && s < 85;
    name = `${brown ? 'nsundu' : hue}${s < 35 ? ', kunompunga' : s > 85 ? ', kuqhakazile' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, ukungacwebi: ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Sula',
  showPassword: 'Bonisa iphasiwedi',
  search: 'Sesha',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Sula',
  incomplete: 'Sicela uqedele inani.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Khulisa',
  decrement: 'Nciphisa',
  clear: 'Sula',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Faka zonke izinhlamvu (inani: {0})', other: 'Faka zonke izinhlamvu ezingu-{0}' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{0} / {1} izinkanyezi',
  clear: 'Sula isilinganiso',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Okuncane',
  end: 'Okukhulu',
  thumb: 'Inani {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Phequlula noma udonsele amafayela lapha',
  uploadAll: 'Layisha',
  clearAll: 'Sula',
  removeFile: 'Susa: {0}',
  cancelFile: 'Khansela: {0}',
  retryFile: 'Zama futhi: {0}',
  filesAdded: { one: 'Kungezwe {0} ifayela', other: 'Kungezwe {0} amafayela' },
  preparing: 'Iyacutshungulwa',
  queued: 'Kulungile',
  uploading: 'Kuyalayishwa',
  uploaded: 'Kulayishiwe',
  error: 'Ukulayisha kwehlulekile',
  canceled: 'Kukhanseliwe',
  type: 'Uhlobo lwefayela aluvunyelwe',
  tooSmall: 'Lincane kuno-{0}',
  tooLarge: 'Likhulu kuno-{0}',
  tooMany: { one: 'Ngaphezu kuka-{0} ifayela', other: 'Ngaphezu kwamafayela angu-{0}' },
  upload: 'Ukulayisha kwehlulekile',
  remove: 'Ukususa kwehlulekile',
  previewFile: 'Buka kuqala: {0}',
  downloadFile: 'Landa: {0}',
  rejected: 'Ifayela lenqatshiwe',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Isiginesha, akunalutho',
  signed: 'Isiginesha, kusayiniwe',
  typeMode: 'Thayipha igama lakho',
  typeLabel: 'Igama',
  clear: 'Sula',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Umbala',
  dialog: 'Isikhethi sombala',
  area: 'Ukugcwala kombala nokukhanya',
  colors: 'Imibala',
  recentColors: 'Imibala yakamuva',
  noColor: 'Awukho umbala',
  apply: 'Sebenzisa',
  cancel: 'Khansela',
  current: 'Okwamanje',
  previous: 'Okwangaphambili',
  clear: 'Sula',
  hex: 'Hex',
  switchToSwatches: 'Bonisa amasampula emibala',
  switchToArea: 'Bonisa indawo yombala',
  saturation: 'Ukugcwala kombala',
  brightness: 'Ukukhanya',
  hue: 'Umbala oyisisekelo',
  alpha: 'I-alpha',
  format: 'Ifomethi yombala',
  solid: 'Umbala owodwa',
  gradient: 'Igradient',
  stop: 'Isitobhu sombala {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Umbala',
  saturation: 'Ukugcwala kombala',
  brightness: 'Ukukhanya',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Umbala oyisisekelo',
  alpha: 'I-alpha',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Sula',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Awukho umbala',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Imibala',
  noColor: 'Awukho umbala',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Inkulumo iye embhalweni',
  start: 'Qala ukulalela',
  stop: 'Misa ukulalela',
  unsupported: 'Ukubonwa kwenkulumo akusekelwa kulesi siphequluli',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Thumela',
});

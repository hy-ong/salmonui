// Yoruba text of the @salmonui/inputs families. The `validation*` keys of every
// field are the `validation` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description in @salmonui/inputs (color.ts), in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'pupa'],
  [45, 'àwọ̀ ọsàn'],
  [70, 'àwọ̀ ìyeyè'],
  [100, 'àwọ̀ ewé oníyeyè'],
  [155, 'àwọ̀ ewé'],
  [190, 'búlúù aláwọ̀ ewé'],
  [250, 'búlúù'],
  [285, 'àwọ̀ àlùkò'],
  [330, 'pupa aláwọ̀ àlùkò'],
  [345, 'píǹkì'],
  [361, 'pupa'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'pupa';

/**
 * A Yoruba description of a color ("àwọ̀ ewé, tó tàn, tó ṣókùnkùn"): the
 * modifiers follow the color. Not exported: every named export of this file
 * is a catalog family.
 */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'ó hàn gbangba';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ', tó ṣókùnkùn gan-an' : l < 38 ? ', tó ṣókùnkùn' : l > 85 ? ', tó mọ́lẹ̀ gan-an' : l > 65 ? ', tó mọ́lẹ̀' : '';
  let name: string;
  if (l < 6) name = 'dúdú';
  else if (l > 97) name = 'funfun';
  else if (s < 10) name = `àwọ̀ eérú${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'àwọ̀ ọsàn' || hue === 'pupa') && l < 38 && s < 85;
    name = `${brown ? 'àwọ̀ ilẹ̀' : hue}${s < 35 ? ', tó jọ eérú' : s > 85 ? ', tó tàn' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, ìdí ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Nù kúrò',
  showPassword: 'Fi ọ̀rọ̀ aṣínà hàn',
  search: 'Ṣàwárí',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Nù kúrò',
  incomplete: 'Jọ̀wọ́ tẹ iye náà tán.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Fi kún iye',
  decrement: 'Dín iye kù',
  clear: 'Nù kúrò',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Tẹ gbogbo àmì {0}',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Ìràwọ̀ {0} nínú {1}',
  clear: 'Mú ìwọ̀n ìràwọ̀ kúrò',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Iye tó kéré jù',
  end: 'Iye tó pọ̀ jù',
  thumb: 'Iye {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Yan fáìlì tàbí wọ́ ọ wá síbí',
  uploadAll: 'Gbé e sókè',
  clearAll: 'Nù kúrò',
  removeFile: 'Yọ {0} kúrò',
  cancelFile: 'Fagi lé {0}',
  retryFile: 'Tún gbìyànjú {0}',
  filesAdded: 'Iye fáìlì tí a fi kún un: {0}',
  preparing: 'Ń ṣiṣẹ́ lórí rẹ̀',
  queued: 'Ó ti ṣetán',
  uploading: 'Ó ń gbé e sókè',
  uploaded: 'A ti gbé e sókè',
  error: 'Gbígbé sókè kùnà',
  canceled: 'A ti fagi lé e',
  type: 'A kò gba irú fáìlì yìí láàyè',
  tooSmall: 'Ó kéré sí {0}',
  tooLarge: 'Ó tóbi ju {0}',
  tooMany: 'Fáìlì ti ju {0} lọ',
  upload: 'Gbígbé sókè kùnà',
  remove: 'Yíyọ kúrò kùnà',
  previewFile: 'Ṣàyẹ̀wò {0}',
  downloadFile: 'Gba {0} sílẹ̀',
  rejected: 'A kọ fáìlì náà',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Ìbuwọ́lùwé, ó ṣófo',
  signed: 'Ìbuwọ́lùwé, a ti buwọ́ lù ú',
  typeMode: 'Tẹ orúkọ rẹ',
  typeLabel: 'Orúkọ',
  clear: 'Nù kúrò',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Àwọ̀',
  dialog: 'Yíyan àwọ̀',
  area: 'Kíkún àti ìmọ́lẹ̀ àwọ̀',
  colors: 'Àwọn àwọ̀',
  recentColors: 'Àwọn àwọ̀ àìpẹ́',
  noColor: 'Kò sí àwọ̀',
  apply: 'Lò ó',
  cancel: 'Fagi lé e',
  current: 'Ti ìsinsìnyí',
  previous: 'Ti tẹ́lẹ̀',
  clear: 'Nù kúrò',
  hex: 'Hex',
  switchToSwatches: 'Fi àpẹẹrẹ àwọ̀ hàn',
  switchToArea: 'Fi agbègbè àwọ̀ hàn',
  saturation: 'Kíkún àwọ̀',
  brightness: 'Ìmọ́lẹ̀',
  hue: 'Irú àwọ̀',
  alpha: 'Ìdí àwọ̀',
  format: 'Ọ̀nà ìkọ̀wé àwọ̀',
  solid: 'Àwọ̀ kan ṣoṣo',
  gradient: 'Àwọ̀ àdàpọ̀ ìsọ̀kalẹ̀',
  stop: 'Ibi ìdúró àwọ̀ {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Àwọ̀',
  saturation: 'Kíkún àwọ̀',
  brightness: 'Ìmọ́lẹ̀',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Irú àwọ̀',
  alpha: 'Ìdí àwọ̀',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Nù kúrò',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Kò sí àwọ̀',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Àwọn àwọ̀',
  noColor: 'Kò sí àwọ̀',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Sísọ ohùn di ọ̀rọ̀ kíkọ',
  start: 'Bẹ̀rẹ̀ sí í gbọ́',
  stop: 'Dá gbígbọ́ dúró',
  unsupported: 'Aṣàwákiri yìí kò lè dá ọ̀rọ̀ ẹnu mọ̀',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Fi sílẹ̀',
});

// Māori text of the @salmonui/inputs families. Colour words come first and
// their modifiers follow ("kikorangi tino pōuri").
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'whero'],
  [45, 'karaka'],
  [70, 'kōwhai'],
  [100, 'kōwhai kākāriki'],
  [155, 'kākāriki'],
  [190, 'kahurangi'],
  [250, 'kikorangi'],
  [285, 'waiporoporo'],
  [330, 'mākurakura'],
  [345, 'māwhero'],
  [361, 'whero'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'whero';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'pūataata';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' tino pōuri' : l < 38 ? ' pōuri' : l > 85 ? ' tino māmā' : l > 65 ? ' māmā' : '';
  let name: string;
  if (l < 6) name = 'pango';
  else if (l > 97) name = 'mā';
  else if (s < 10) name = `kiwikiwi${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'karaka' || hue === 'whero') && l < 38 && s < 85;
    name = `${brown ? 'parauri' : hue}${s < 35 ? ' kiwikiwi' : s > 85 ? ' kanapa' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% kōpū` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Ūkuia',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Ūkuia',
  incomplete: 'Whakaotia te uara.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Whakanui',
  decrement: 'Whakaiti',
  clear: 'Ūkuia',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { other: 'Tāurutia ngā pūāhua katoa ({0})' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { other: '{0} o {1} whetū' },
  clear: 'Ūkuia te whakatauranga',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Mōkito',
  end: 'Mōrahi',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Tirotiro, tukua iho rānei he kōnae',
  uploadAll: 'Tukuatu',
  clearAll: 'Ūkuia',
  removeFile: 'Tangohia: {0}',
  cancelFile: 'Whakakorea: {0}',
  retryFile: 'Whakamātau anō: {0}',
  filesAdded: { other: 'Kōnae kua tāpiritia: {0}' },
  queued: 'Kua rite',
  uploading: 'E tukuatu ana',
  uploaded: 'Kua tukuatu',
  error: 'I rahua te tukuatu',
  canceled: 'Kua whakakorea',
  type: 'Kāore e whakaaetia te momo kōnae',
  tooSmall: 'He iti iho i te {0}',
  tooLarge: 'He nui ake i te {0}',
  tooMany: { other: 'Nui ake i te {0} kōnae' },
  upload: 'I rahua te tukuatu',
  remove: 'I rahua te tango',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Waitohu, kau',
  signed: 'Waitohu, kua hainatia',
  typeMode: 'Patopatohia tō ingoa',
  typeLabel: 'Ingoa',
  clear: 'Ūkuia',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Tae',
  dialog: 'Kaikōwhiri tae',
  area: 'Kitakita me te pīataata',
  colors: 'Ngā tae',
  recentColors: 'Ngā tae o nā tata nei',
  noColor: 'Kāore he tae',
  apply: 'Whakahāngaia',
  cancel: 'Whakakorea',
  current: 'O nāianei',
  previous: 'O mua',
  clear: 'Ūkuia',
  hex: 'Hex',
  switchToSwatches: 'Whakaaturia ngā tauira tae',
  switchToArea: 'Whakaaturia te papa tae',
  saturation: 'Kitakita',
  brightness: 'Pīataata',
  hue: 'Tae',
  alpha: 'Arapa',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Tae',
  saturation: 'Kitakita',
  brightness: 'Pīataata',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Tae',
  alpha: 'Arapa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Ūkuia',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Kāore he tae',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Ngā tae',
  noColor: 'Kāore he tae',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Kōrero ki te kuputuhi',
  start: 'Tīmata te whakarongo',
  stop: 'Kāti te whakarongo',
  unsupported: 'Kāore te tautohu kōrero e tautokona ana i tēnei pūtirotiro',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Tukua',
});

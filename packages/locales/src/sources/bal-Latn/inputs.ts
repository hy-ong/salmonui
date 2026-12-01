// Balochi (Latin script) text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'sohr'],
  [45, 'nárenji'],
  [70, 'zard'],
  [100, 'zardi sabz'],
  [155, 'sabz'],
  [190, 'pérózai'],
  [250, 'nil'],
  [285, 'banapsh'],
  [330, 'arghawáni'],
  [345, 'goláb'],
  [361, 'sohr'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'sohr';

// Adjectives come before the color word and take "-én" ("tárén sohr").
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'shaffáp';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'báz tárén ' : l < 38 ? 'tárén ' : l > 85 ? 'báz rózhnén ' : l > 65 ? 'rózhnén ' : '';
  let name: string;
  if (l < 6) name = 'siyáh';
  else if (l > 97) name = 'espét';
  else if (s < 10) name = `${lightness}khákestari`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'nárenji' || hue === 'sohr') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'pikkén ' : s > 85 ? 'tézén ' : ''}${brown ? 'kahwai' : hue}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% tahár` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Sáp kanag',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Sáp kanag',
  incomplete: 'Kimatá pura kanét.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Gésh kanag',
  decrement: 'Kamm kanag',
  clear: 'Sáp kanag',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: '{0} harf nebeshét', other: 'Sajjahén {0} harfán nebeshét' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{0} ach {1} estár',
  clear: 'Nambarán sáp kanag',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Kammtarén',
  end: 'Géshtarén',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Fáilán gechén kan yá edá kasshet',
  uploadAll: 'Bár kanag',
  clearAll: 'Sáp kanag',
  removeFile: 'Dur kanag: {0}',
  cancelFile: 'Bátel kanag: {0}',
  retryFile: 'Padá kosh kanag: {0}',
  filesAdded: '{0} fáil gésh but',
  queued: 'Tayár',
  uploading: 'Bár bayagá ent',
  uploaded: 'Bár but',
  error: 'Bár nabut',
  canceled: 'Bátel but',
  type: 'É rawtay fáil manzur naent',
  tooSmall: 'Ach {0} kasántar',
  tooLarge: 'Ach {0} mazantar',
  tooMany: 'Ach {0} fáilá gésh',
  upload: 'Bár nabut',
  remove: 'Dur nabut',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Dastkhat, hálig',
  signed: 'Dastkhat, kortag',
  typeMode: 'Wati námá nebesh',
  typeLabel: 'Nám',
  clear: 'Sáp kanag',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Rang',
  dialog: 'Rangay gechén kanóg',
  area: 'Rangay tond o rózhnái',
  colors: 'Rang',
  recentColors: 'Nókén rang',
  noColor: 'Bé rang',
  apply: 'Kárá bar',
  cancel: 'Bátel kanag',
  current: 'Annun',
  previous: 'Gwastagén',
  clear: 'Sáp kanag',
  hex: 'Héks',
  switchToSwatches: 'Rangay nemuna pésh dár',
  switchToArea: 'Rangay hand pésh dár',
  saturation: 'Rangay tond',
  brightness: 'Rózhnái',
  hue: 'Rangay tón',
  alpha: 'Alpá',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Rang',
  saturation: 'Rangay tond',
  brightness: 'Rózhnái',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Rangay tón',
  alpha: 'Alpá',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Sáp kanag',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Bé rang',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Rang',
  noColor: 'Bé rang',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Gappá nebiská',
  start: 'Gósh dárag bongéj kan',
  stop: 'Gósh dáragá óshtár',
  unsupported: 'É brówzará gappay pahmag nabit',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Ráh dayag',
});

// Welsh text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'coch'],
  [45, 'oren'],
  [70, 'melyn'],
  [100, 'melynwyrdd'],
  [155, 'gwyrdd'],
  [190, 'gwyrddlas'],
  [250, 'glas'],
  [285, 'porffor'],
  [330, 'magenta'],
  [345, 'pinc'],
  [361, 'coch'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'coch';

/** The color names are masculine: the words after them do not mutate. */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'tryloyw';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' tywyll iawn' : l < 38 ? ' tywyll' : l > 85 ? ' golau iawn' : l > 65 ? ' golau' : '';
  let name: string;
  if (l < 6) name = 'du';
  else if (l > 97) name = 'gwyn';
  else if (s < 10) name = `llwyd${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'oren' || hue === 'coch') && l < 38 && s < 85;
    name = `${brown ? 'brown' : hue}${s < 35 ? ' llwydaidd' : s > 85 ? ' llachar' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, didreiddedd: ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Clirio',
  showPassword: 'Dangos cyfrinair',
  search: 'Chwilio',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Clirio',
  incomplete: 'Cwblhewch y gwerth.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Cynyddu',
  decrement: 'Gostwng',
  clear: 'Clirio',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Rhowch bob nod ({0})',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Sêr: {0} o {1}',
  clear: 'Clirio’r sgôr',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Isafswm',
  end: 'Uchafswm',
  thumb: 'Gwerth {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Dewiswch ffeiliau neu eu gollwng yma',
  uploadAll: 'Llwytho i fyny',
  clearAll: 'Clirio',
  removeFile: 'Tynnu {0}',
  cancelFile: 'Canslo {0}',
  retryFile: 'Ceisio eto: {0}',
  // "ffeil" never mutates.
  filesAdded: 'Ychwanegwyd {0} ffeil',
  preparing: 'Yn prosesu',
  queued: 'Yn barod',
  uploading: 'Yn llwytho i fyny',
  uploaded: 'Llwythwyd i fyny',
  error: 'Methodd y llwytho i fyny',
  canceled: 'Canslwyd',
  type: 'Ni chaniateir y math hwn o ffeil',
  tooSmall: 'Yn llai na’r isafswm ({0})',
  tooLarge: 'Yn fwy na’r uchafswm ({0})',
  tooMany: 'Gormod o ffeiliau (uchafswm: {0})',
  upload: 'Methodd y llwytho i fyny',
  remove: 'Methodd y tynnu',
  previewFile: 'Rhagolwg {0}',
  downloadFile: 'Llwytho {0} i lawr',
  rejected: 'Gwrthodwyd y ffeil',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Llofnod, gwag',
  signed: 'Llofnod, wedi’i lofnodi',
  typeMode: 'Teipiwch eich enw',
  typeLabel: 'Enw',
  clear: 'Clirio',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Lliw',
  dialog: 'Dewisydd lliw',
  area: 'Dirlawnder a disgleirdeb',
  colors: 'Lliwiau',
  recentColors: 'Lliwiau diweddar',
  noColor: 'Dim lliw',
  apply: 'Rhoi ar waith',
  cancel: 'Canslo',
  current: 'Cyfredol',
  previous: 'Blaenorol',
  clear: 'Clirio',
  hex: 'Hecs',
  switchToSwatches: 'Dangos y samplau lliw',
  switchToArea: 'Dangos yr ardal liw',
  saturation: 'Dirlawnder',
  brightness: 'Disgleirdeb',
  hue: 'Arlliw',
  alpha: 'Alffa',
  format: 'Fformat lliw',
  solid: 'Solet',
  gradient: 'Graddiant',
  stop: 'Arosfan lliw {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Lliw',
  saturation: 'Dirlawnder',
  brightness: 'Disgleirdeb',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Arlliw',
  alpha: 'Alffa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Clirio',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Dim lliw',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Lliwiau',
  noColor: 'Dim lliw',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Lleferydd i destun',
  start: 'Dechrau gwrando',
  stop: 'Stopio gwrando',
  unsupported: 'Nid yw’r porwr hwn yn cynnal adnabod lleferydd',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Cyflwyno',
});

// Low German text of the @salmonui/inputs families. The `validation*` keys of
// every field are the `validation` family (./core.ts).
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description in @salmonui/inputs (color.ts), in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'root'],
  [45, 'orange'],
  [70, 'geel'],
  [100, 'geelgröön'],
  [155, 'gröön'],
  [190, 'zyan'],
  [250, 'blau'],
  [285, 'lila'],
  [330, 'magenta'],
  [345, 'rosa'],
  [361, 'root'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'root';

/** A Low German description of a color: lightness, saturation, then the hue ("düster knallig gröön"). */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'dörsichtig';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'bannig düster ' : l < 38 ? 'düster ' : l > 85 ? 'bannig hell ' : l > 65 ? 'hell ' : '';
  let name: string;
  if (l < 6) name = 'swart';
  else if (l > 97) name = 'witt';
  else if (s < 10) name = `${lightness}gries`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'orange' || hue === 'root') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'griesig ' : s > 85 ? 'knallig ' : ''}${brown ? 'bruun' : hue}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)} % undörsichtig` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Leddig maken',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Leddig maken',
  incomplete: 'Füll den Weert ganz ut.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Hoochsetten',
  decrement: 'Daalsetten',
  clear: 'Leddig maken',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Geev all Tekens in ({0})',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Steerns: {0} vun {1}',
  clear: 'Bewertung rutnehmen',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minimum',
  end: 'Maximum',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Dateien utwählen oder hierher trecken',
  uploadAll: 'Hoochladen',
  clearAll: 'Leddig maken',
  removeFile: 'Rutnehmen: {0}',
  cancelFile: 'Afbreken: {0}',
  retryFile: 'Nochmaal versöken: {0}',
  filesAdded: 'Dateien toföögt: {0}',
  queued: 'Praat',
  uploading: 'Warrt hoochlaadt',
  uploaded: 'Hoochlaadt',
  error: 'Hoochladen hett nich klappt',
  canceled: 'Afbraken',
  type: 'Dateityp nich verlöövt',
  tooSmall: 'Lütter as {0}',
  tooLarge: 'Grötter as {0}',
  tooMany: 'Mehr Dateien as {0}',
  upload: 'Hoochladen hett nich klappt',
  remove: 'Rutnehmen hett nich klappt',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Ünnerschrift, leddig',
  signed: 'Ünnerschrift, ünnerschreven',
  typeMode: 'Dien Naam tippen',
  typeLabel: 'Naam',
  clear: 'Leddig maken',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Klöör',
  dialog: 'Klöörutwahl',
  area: 'Sättigung un Helligkeit',
  colors: 'Klören',
  recentColors: 'Tolest bruukt Klören',
  noColor: 'Keen Klöör',
  apply: 'Anwennen',
  cancel: 'Afbreken',
  current: 'Aktuell',
  previous: 'Vörig',
  clear: 'Leddig maken',
  hex: 'Hex',
  switchToSwatches: 'Klöörfelder wiesen',
  switchToArea: 'Klöörrebeet wiesen',
  saturation: 'Sättigung',
  brightness: 'Helligkeit',
  hue: 'Klöörton',
  alpha: 'Alpha',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Klöör',
  saturation: 'Sättigung',
  brightness: 'Helligkeit',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Klöörton',
  alpha: 'Alpha',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Leddig maken',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Keen Klöör',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Klören',
  noColor: 'Keen Klöör',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Spraak to Text',
  start: 'Tohören anfangen',
  stop: 'Tohören anhollen',
  unsupported: 'Spraakerkennen geiht in dissen Browser nich',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Afschicken',
});

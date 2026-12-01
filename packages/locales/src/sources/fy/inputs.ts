// West Frisian text of the @salmonui/inputs families.

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description, in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'read'],
  [45, 'oranje'],
  [70, 'giel'],
  [100, 'gielgrien'],
  [155, 'grien'],
  [190, 'syaan'],
  [250, 'blau'],
  [285, 'pears'],
  [330, 'magenta'],
  [345, 'roze'],
  [361, 'read'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'read';

/** Compounds such as "donkerread"; the lightness stands apart before another modifier ("donker felread"). */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'trochsichtich';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'hiel donker' : l < 38 ? 'donker' : l > 85 ? 'hiel ljocht' : l > 65 ? 'ljocht' : '';
  let name: string;
  if (l < 6) name = 'swart';
  else if (l > 97) name = 'wyt';
  else if (s < 10) name = `${lightness}griis`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'oranje' || hue === 'read') && l < 38 && s < 85;
    const tone = s < 35 ? 'griisich ' : s > 85 ? 'fel' : '';
    name = `${lightness}${lightness && tone ? ' ' : ''}${tone}${brown ? 'brún' : hue}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% dekkend` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Wiskje',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Wiskje',
  incomplete: 'Meitsje de wearde folslein.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Ferheegje',
  decrement: 'Ferleegje',
  clear: 'Wiskje',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Fier {0} teken yn', other: 'Fier alle {0} tekens yn' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: '{0} fan {1} stjer', other: '{0} fan {1} stjerren' },
  clear: 'Wurdearring wiskje',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minimum',
  end: 'Maksimum',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Blêdzje of sleep bestannen hjirhinne',
  uploadAll: 'Oplade',
  clearAll: 'Wiskje',
  removeFile: '{0} fuorthelje',
  cancelFile: '{0} annulearje',
  retryFile: '{0} opnij besykje',
  filesAdded: { one: '{0} bestân tafoege', other: '{0} bestannen tafoege' },
  queued: 'Klear',
  uploading: 'Oan it opladen',
  uploaded: 'Opladen',
  error: 'Opladen mislearre',
  canceled: 'Annulearre',
  type: 'Bestânstype net tastien',
  tooSmall: 'Lytser as {0}',
  tooLarge: 'Grutter as {0}',
  tooMany: { one: 'Mear as {0} bestân', other: 'Mear as {0} bestannen' },
  upload: 'Opladen mislearre',
  remove: 'Fuortheljen mislearre',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Hantekening, leech',
  signed: 'Hantekening, tekene',
  typeMode: 'Typ jo namme',
  typeLabel: 'Namme',
  clear: 'Wiskje',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Kleur',
  dialog: 'Kleurkiezer',
  area: 'Sêding en helderheid',
  colors: 'Kleuren',
  recentColors: 'Resinte kleuren',
  noColor: 'Gjin kleur',
  apply: 'Tapasse',
  cancel: 'Annulearje',
  current: 'Aktueel',
  previous: 'Foarich',
  clear: 'Wiskje',
  hex: 'Hex',
  switchToSwatches: 'Kleurstalen sjen litte',
  switchToArea: 'Kleurflak sjen litte',
  saturation: 'Sêding',
  brightness: 'Helderheid',
  hue: 'Kleurtoan',
  alpha: 'Alfa',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Kleur',
  saturation: 'Sêding',
  brightness: 'Helderheid',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Kleurtoan',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Wiskje',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Gjin kleur',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Kleuren',
  noColor: 'Gjin kleur',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Spraak nei tekst',
  start: 'Begjinne mei harkjen',
  stop: 'Ophâlde mei harkjen',
  unsupported: 'Spraakherkenning wurdt net stipe yn dizze browser',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Yntsjinje',
});

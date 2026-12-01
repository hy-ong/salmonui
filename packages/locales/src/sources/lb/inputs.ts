// Luxembourgish (Lëtzebuergesch) text of the @salmonui/inputs families. Colour
// names are uninflected adjectives ("donkel blo"), so no agreement is needed.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'rout'],
  [45, 'orange'],
  [70, 'giel'],
  [100, 'giel-gréng'],
  [155, 'gréng'],
  [190, 'cyan'],
  [250, 'blo'],
  [285, 'mof'],
  [330, 'magenta'],
  [345, 'rosa'],
  [361, 'rout'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'rout';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'transparent';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'ganz donkel ' : l < 38 ? 'donkel ' : l > 85 ? 'ganz hell ' : l > 65 ? 'hell ' : '';
  let name: string;
  if (l < 6) name = 'schwaarz';
  else if (l > 97) name = 'wäiss';
  else if (s < 10) name = `${lightness}gro`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'orange' || hue === 'rout') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'gréilech ' : s > 85 ? 'kräfteg ' : ''}${brown ? 'brong' : hue}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)} % deckend` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Läschen',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Läschen',
  incomplete: 'Fëllt de Wäert w.e.g. komplett aus.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Erhéijen',
  decrement: 'Erofsetzen',
  clear: 'Läschen',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Gitt {0} Zeechen an', other: 'Gitt all {0} Zeechen an' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: '{0} vun {1} Stären', other: '{0} vun {1} Stären' },
  clear: 'Bewäertung läschen',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minimum',
  end: 'Maximum',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Fichieren duerchsichen oder heihinner zéien',
  uploadAll: 'Eroplueden',
  clearAll: 'Läschen',
  removeFile: 'Ewechhuelen: {0}',
  cancelFile: 'Ofbriechen: {0}',
  retryFile: 'Nach eng Kéier probéieren: {0}',
  filesAdded: { one: '{0} Fichier derbäigesat', other: '{0} Fichieren derbäigesat' },
  queued: 'Prett',
  uploading: 'Gëtt eropgelueden',
  uploaded: 'Eropgelueden',
  error: 'Eroplueden ass feelgeschloen',
  canceled: 'Ofgebrach',
  type: 'Fichierstyp net erlaabt',
  tooSmall: 'Méi kleng wéi {0}',
  tooLarge: 'Méi grouss wéi {0}',
  tooMany: { one: 'Méi wéi {0} Fichier', other: 'Méi wéi {0} Fichieren' },
  upload: 'Eroplueden ass feelgeschloen',
  remove: 'Ewechhuelen ass feelgeschloen',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Ënnerschrëft, eidel',
  signed: 'Ënnerschrëft, ënnerschriwwen',
  typeMode: 'Ären Numm tippen',
  typeLabel: 'Numm',
  clear: 'Läschen',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Faarf',
  dialog: 'Faarfauswiel',
  area: 'Sättegung an Hellegkeet',
  colors: 'Faarwen',
  recentColors: 'Lescht benotzte Faarwen',
  noColor: 'Keng Faarf',
  apply: 'Uwenden',
  cancel: 'Ofbriechen',
  current: 'Aktuell',
  previous: 'Vireg',
  clear: 'Läschen',
  hex: 'Hex',
  switchToSwatches: 'Faarffelder weisen',
  switchToArea: 'Faarfberäich weisen',
  saturation: 'Sättegung',
  brightness: 'Hellegkeet',
  hue: 'Faarftoun',
  alpha: 'Alpha',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Faarf',
  saturation: 'Sättegung',
  brightness: 'Hellegkeet',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Faarftoun',
  alpha: 'Alpha',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Läschen',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Keng Faarf',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Faarwen',
  noColor: 'Keng Faarf',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Sprooch an Text',
  start: 'Lauschteren ufänken',
  stop: 'Lauschteren ophalen',
  unsupported: 'Spriecherkennung gëtt an dësem Browser net ënnerstëtzt',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Ofschécken',
});

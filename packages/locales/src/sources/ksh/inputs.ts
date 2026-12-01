// Kölsch (Colognian, Akademie för uns kölsche Sproch spelling) text of the
// @salmonui/inputs families. Colour names stay uninflected: the lightness
// joins the hue ("düsterblau") and the saturation follows ("…, jräulich").
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'rut'],
  [45, 'orange'],
  [70, 'jääl'],
  [100, 'jääljrön'],
  [155, 'jrön'],
  [190, 'zyan'],
  [250, 'blau'],
  [285, 'lila'],
  [330, 'magenta'],
  [345, 'rosa'],
  [361, 'rut'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'rut';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'durchsichtich';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'ärch düster' : l < 38 ? 'düster' : l > 85 ? 'ärch hell' : l > 65 ? 'hell' : '';
  let name: string;
  if (l < 6) name = 'schwatz';
  else if (l > 97) name = 'wieß';
  else if (s < 10) name = `${lightness}jrau`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'orange' || hue === 'rut') && l < 38 && s < 85;
    name = `${lightness}${brown ? 'brung' : hue}${s < 35 ? ', jräulich' : s > 85 ? ', kräftich' : ''}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)} % deckend` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Leddich maache',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Leddich maache',
  incomplete: 'Bitte dä Wäät fäädich enjevve.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Mih',
  decrement: 'Winniger',
  clear: 'Leddich maache',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { zero: 'Bitte all {0} Zeiche enjevve', one: 'Bitte {0} Zeiche enjevve', other: 'Bitte all {0} Zeiche enjevve' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { zero: '{0} vun {1} Stääne', one: '{0} vun {1} Stään', other: '{0} vun {1} Stääne' },
  clear: 'Bewertung fottnemme',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minimum',
  end: 'Maximum',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Dateie söke oder he hin trecke',
  uploadAll: 'Eroplade',
  clearAll: 'Leddich maache',
  removeFile: 'Fottnemme: {0}',
  cancelFile: 'Avbreche: {0}',
  retryFile: 'Noch ens versöke: {0}',
  filesAdded: { zero: '{0} Dateie dozojedon', one: '{0} Datei dozojedon', other: '{0} Dateie dozojedon' },
  queued: 'Parat',
  uploading: 'Weed eropjelade',
  uploaded: 'Eropjelade',
  error: 'Eroplade hät nit jeklapp',
  canceled: 'Avjebroche',
  type: 'Dä Dateityp es nit erlaub',
  tooSmall: 'Kleiner wie {0}',
  tooLarge: 'Jrößer wie {0}',
  tooMany: { zero: 'Mih wie {0} Dateie', one: 'Mih wie {0} Datei', other: 'Mih wie {0} Dateie' },
  upload: 'Eroplade hät nit jeklapp',
  remove: 'Fottnemme hät nit jeklapp',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Ungerschreff, leddich',
  signed: 'Ungerschreff, ungerschrevve',
  typeMode: 'Dinge Name enjevve',
  typeLabel: 'Name',
  clear: 'Leddich maache',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Färv',
  dialog: 'Färvuswahl',
  area: 'Sättijung un Hellichkeit',
  colors: 'Färve',
  recentColors: 'Letzte Färve',
  noColor: 'Kei Färv',
  apply: 'Üvvernemme',
  cancel: 'Avbreche',
  current: 'Jetz',
  previous: 'Vörher',
  clear: 'Leddich maache',
  hex: 'Hex',
  switchToSwatches: 'Färvmuster zeije',
  switchToArea: 'Färvfläch zeije',
  saturation: 'Sättijung',
  brightness: 'Hellichkeit',
  hue: 'Färvton',
  alpha: 'Alpha',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Färv',
  saturation: 'Sättijung',
  brightness: 'Hellichkeit',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Färvton',
  alpha: 'Alpha',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Leddich maache',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Kei Färv',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Färve',
  noColor: 'Kei Färv',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Sproch noh Text',
  start: 'Aanfange met Zohüre',
  stop: 'Ophüre met Zohüre',
  unsupported: 'En dämm Browser jeiht Sprocherkennung nit',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Avschecke',
});

// Kabuverdianu (ALUPEC) text of the @salmonui/inputs families. The `validation*`
// keys of every field are the `validation` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description in @salmonui/inputs (color.ts), in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'burmedju'],
  [45, 'laranja'],
  [70, 'maredu'],
  [100, 'verdi-maredu'],
  [155, 'verdi'],
  [190, 'sianu'],
  [250, 'azul'],
  [285, 'roxu'],
  [330, 'majenta'],
  [345, 'kor-di-roza'],
  [361, 'burmedju'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'burmedju';

/**
 * A Creole description of a color ("verdi vivu klaru"): the modifiers follow
 * the color. Not exported: every named export of this file is a catalog family.
 */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'transparenti';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' mutu sukuru' : l < 38 ? ' sukuru' : l > 85 ? ' mutu klaru' : l > 65 ? ' klaru' : '';
  let name: string;
  if (l < 6) name = 'pretu';
  else if (l > 97) name = 'branku';
  else if (s < 10) name = `sinzentu${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'laranja' || hue === 'burmedju') && l < 38 && s < 85;
    name = `${brown ? 'kastanhu' : hue}${s < 35 ? ' sinzentadu' : s > 85 ? ' vivu' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% opaku` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Linpa',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Linpa',
  incomplete: 'Pur favor, kanpleta valor.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Aumenta',
  decrement: 'Diminui',
  clear: 'Linpa',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Poi tudu {0} karáter',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{0} di {1} strela',
  clear: 'Linpa avaliason',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Mínimu',
  end: 'Máximu',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Skodji o larga fixerus li',
  uploadAll: 'Manda',
  clearAll: 'Linpa',
  removeFile: 'Tra {0}',
  cancelFile: 'Kansela {0}',
  retryFile: 'Torna tenta {0}',
  filesAdded: '{0} fixeru djuntadu',
  queued: 'Prontu',
  uploading: 'Ta manda',
  uploaded: 'Mandadu',
  error: 'Ka da pa manda',
  canceled: 'Kanseladu',
  type: 'Tipu di fixeru ka permitidu',
  tooSmall: 'Más pikinoti di {0}',
  tooLarge: 'Más grandi di {0}',
  tooMany: 'Más di {0} fixeru',
  upload: 'Ka da pa manda',
  remove: 'Ka da pa tra',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Asinatura, bazíu',
  signed: 'Asinatura, asinadu',
  typeMode: 'Skrebe bu nomi',
  typeLabel: 'Nomi',
  clear: 'Linpa',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Kor',
  dialog: 'Seleson di kor',
  area: 'Saturason i brilhu',
  colors: 'Koris',
  recentColors: 'Koris resenti',
  noColor: 'Sen kor',
  apply: 'Aplika',
  cancel: 'Kansela',
  current: 'Atual',
  previous: 'Anterior',
  clear: 'Linpa',
  hex: 'Hex',
  switchToSwatches: 'Mostra amostras',
  switchToArea: 'Mostra área di kor',
  saturation: 'Saturason',
  brightness: 'Brilhu',
  hue: 'Tonalidadi',
  alpha: 'Transparénsia',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Kor',
  saturation: 'Saturason',
  brightness: 'Brilhu',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Tonalidadi',
  alpha: 'Transparénsia',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Linpa',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Sen kor',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Koris',
  noColor: 'Sen kor',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Fala pa testu',
  start: 'Kumesa skuta',
  stop: 'Para di skuta',
  unsupported: 'Es navegador li ka ta rakonhese fala',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Manda',
});

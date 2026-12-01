// Sardinian text of the @salmonui/inputs families. The `validation*` keys of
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
  [15, 'ruju'],
  [45, 'arantzu'],
  [70, 'grogu'],
  [100, 'grogu birde'],
  [155, 'birde'],
  [190, 'tziànu'],
  [250, 'biaitu'],
  [285, 'biola'],
  [330, 'magenta'],
  [345, 'rosa'],
  [361, 'ruju'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'ruju';

/**
 * A Sardinian description of a color ("biaitu bìvidu iscuru", "grisu craru"):
 * the color comes first and the modifiers follow it, in the masculine form
 * that agrees with "colore". Not exported: every named export of this file is
 * a catalog family.
 */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'trasparente';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'iscuru meda' : l < 38 ? 'iscuru' : l > 85 ? 'craru meda' : l > 65 ? 'craru' : '';
  let name: string;
  if (l < 6) name = 'nieddu';
  else if (l > 97) name = 'biancu';
  else if (s < 10) name = ['grisu', lightness].filter(Boolean).join(' ');
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'arantzu' || hue === 'ruju') && l < 38 && s < 85;
    const tone = s < 35 ? 'grisastru' : s > 85 ? 'bìvidu' : '';
    name = [brown ? 'castàngiu' : hue, tone, lightness].filter(Boolean).join(' ');
  }
  return color.alpha < 1 ? `${name}, opatzidade ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Lìmpia',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Lìmpia',
  incomplete: 'Pro praghere, cumpleta su valore.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Aumenta',
  decrement: 'Diminui',
  clear: 'Lìmpia',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Inserta {0} caràtere', other: 'Inserta totu sos {0} caràteres' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: '{0} de {1} isteddu', other: '{0} de {1} isteddos' },
  clear: 'Lìmpia sa valutatzione',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Mìnimu',
  end: 'Màssimu',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Sèbera o tràgina archìvios',
  uploadAll: 'Càrriga',
  clearAll: 'Lìmpia',
  removeFile: 'Boga {0}',
  cancelFile: 'Annulla {0}',
  retryFile: 'Torra a proare {0}',
  filesAdded: { one: '{0} archìviu agiuntu', other: '{0} archìvios agiuntos' },
  queued: 'Prontu',
  uploading: 'Carrighende',
  uploaded: 'Carrigadu',
  error: 'Carrigamentu faddidu',
  canceled: 'Annulladu',
  type: 'Tipu de archìviu non permìtidu',
  tooSmall: 'Prus piticu de {0}',
  tooLarge: 'Prus mannu de {0}',
  tooMany: { one: 'Prus de {0} archìviu', other: 'Prus de {0} archìvios' },
  upload: 'Carrigamentu faddidu',
  remove: 'Bogada faddida',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Firma, bòida',
  signed: 'Firma, fata',
  typeMode: 'Iscrie su nòmine tuo',
  typeLabel: 'Nòmine',
  clear: 'Lìmpia',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Colore',
  dialog: 'Seletore de colores',
  area: 'Saturatzione e lugore',
  colors: 'Colores',
  recentColors: 'Colores reghentes',
  noColor: 'Nissunu colore',
  apply: 'Àplica',
  cancel: 'Annulla',
  current: 'Atuale',
  previous: 'Pretzedente',
  clear: 'Lìmpia',
  hex: 'Esadetzimale',
  switchToSwatches: 'Mustra sa tauledda de colores',
  switchToArea: 'Mustra s\'àrea de colore',
  saturation: 'Saturatzione',
  brightness: 'Lugore',
  hue: 'Tonalidade',
  alpha: 'Alfa',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Colore',
  saturation: 'Saturatzione',
  brightness: 'Lugore',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Tonalidade',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Lìmpia',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Nissunu colore',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Colores',
  noColor: 'Nissunu colore',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Dae boghe a testu',
  start: 'Cumintza a ascurtare',
  stop: 'Firma de ascurtare',
  unsupported: 'Su reconnoschimentu de sa boghe no est disponìbile in custu navigadore',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Imbia',
});

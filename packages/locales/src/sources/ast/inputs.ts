// Asturian text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'bermeyu'],
  [45, 'naranxa'],
  [70, 'mariellu'],
  [100, 'verde mariellu'],
  [155, 'verde'],
  [190, 'cianu'],
  [250, 'azul'],
  [285, 'moráu'],
  [330, 'maxenta'],
  [345, 'rosa'],
  [361, 'bermeyu'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'bermeyu';

/** The color names are masculine ("el bermeyu"), and so are the adjectives after them. */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'tresparente';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' mui escuru' : l < 38 ? ' escuru' : l > 85 ? ' mui claru' : l > 65 ? ' claru' : '';
  let name: string;
  if (l < 6) name = 'prietu';
  else if (l > 97) name = 'blancu';
  else if (s < 10) name = `buxu${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'naranxa' || hue === 'bermeyu') && l < 38 && s < 85;
    name = `${brown ? 'marrón' : hue}${s < 35 ? ' abuxáu' : s > 85 ? ' vivu' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, opacidá: ${Math.round(color.alpha * 100)} %` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Llimpiar',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Llimpiar',
  incomplete: 'Completa’l valor.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Aumentar',
  decrement: 'Amenorgar',
  clear: 'Llimpiar',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Introduz {0} caráuter', other: 'Introduz los {0} caráuteres' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: '{0} de {1} estrella', other: '{0} de {1} estrelles' },
  clear: 'Llimpiar la valoración',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Mínimu',
  end: 'Máximu',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Restola o suelta ficheros',
  uploadAll: 'Xubir',
  clearAll: 'Llimpiar',
  removeFile: 'Quitar {0}',
  cancelFile: 'Encaboxar {0}',
  retryFile: 'Tentar de nueves {0}',
  filesAdded: { one: 'Amestóse {0} ficheru', other: 'Amestáronse {0} ficheros' },
  queued: 'Preparáu',
  uploading: 'Xubiendo',
  uploaded: 'Xubíu',
  error: 'La xuba falló',
  canceled: 'Encaboxáu',
  type: 'La triba de ficheru nun ta permitida',
  tooSmall: 'Más pequeñu que {0}',
  tooLarge: 'Más grande que {0}',
  tooMany: { one: 'Más de {0} ficheru', other: 'Más de {0} ficheros' },
  upload: 'La xuba falló',
  remove: 'Nun se pudo quitar',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Robla, balera',
  signed: 'Robla, robláu',
  typeMode: 'Escribi’l to nome',
  typeLabel: 'Nome',
  clear: 'Llimpiar',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Color',
  dialog: 'Selector de colores',
  area: 'Saturación y rellumu',
  colors: 'Colores',
  recentColors: 'Colores recientes',
  noColor: 'Ensin color',
  apply: 'Aplicar',
  cancel: 'Encaboxar',
  current: 'Actual',
  previous: 'Anterior',
  clear: 'Llimpiar',
  hex: 'Hex',
  switchToSwatches: 'Amosar les muestres',
  switchToArea: 'Amosar l’área de color',
  saturation: 'Saturación',
  brightness: 'Rellumu',
  hue: 'Tonu',
  alpha: 'Alfa',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Color',
  saturation: 'Saturación',
  brightness: 'Rellumu',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Tonu',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Llimpiar',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Ensin color',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Colores',
  noColor: 'Ensin color',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Voz a testu',
  start: 'Comenzar a escuchar',
  stop: 'Dexar d’escuchar',
  unsupported: 'El reconocimientu de voz nun ta sofitáu nesti restolador',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Unviar',
});

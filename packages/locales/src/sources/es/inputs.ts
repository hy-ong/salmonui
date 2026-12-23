// es text of the @salmonui/inputs families (see ../es.ts). The
// `validation*` keys of every field are the `validation` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so core needs no inputs types). */
export interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description in @salmonui/inputs (color.ts), in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'rojo'],
  [45, 'naranja'],
  [70, 'amarillo'],
  [100, 'verde amarillento'],
  [155, 'verde'],
  [190, 'cian'],
  [250, 'azul'],
  [285, 'violeta'],
  [330, 'magenta'],
  [345, 'rosa'],
  [361, 'rojo'],
];

/** The hue's name for the hue slider's `aria-valuetext` ("verde"). Not exported, like `colorName`. */
const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'rojo';

/**
 * The Spanish description of a color for `aria-valuetext` and swatch names
 * ("verde intenso oscuro", "gris claro", "transparente"). Color nouns are all
 * masculine, so the adjectives agree. Not exported: every named export of
 * this file is a catalog family.
 */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'transparente';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' muy oscuro' : l < 38 ? ' oscuro' : l > 85 ? ' muy claro' : l > 65 ? ' claro' : '';
  let name: string;
  if (l < 6) name = 'negro';
  else if (l > 97) name = 'blanco';
  else if (s < 10) name = `gris${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'naranja' || hue === 'rojo') && l < 38 && s < 85;
    name = `${brown ? 'marrón' : hue}${s < 35 ? ' grisáceo' : s > 85 ? ' intenso' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, opacidad: ${Math.round(color.alpha * 100)} %` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Borrar',
  showPassword: 'Mostrar contraseña',
  search: 'Buscar',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Borrar',
  incomplete: 'Complete el valor.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Aumentar',
  decrement: 'Disminuir',
  clear: 'Borrar',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Introduzca {0} carácter', many: 'Introduzca los {0} de caracteres', other: 'Introduzca los {0} caracteres' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: '{0} de {1} estrella', many: '{0} de {1} de estrellas', other: '{0} de {1} estrellas' },
  clear: 'Borrar valoración',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Mínimo',
  end: 'Máximo',
  thumb: 'Valor {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Seleccionar o soltar archivos',
  uploadAll: 'Subir',
  clearAll: 'Borrar',
  removeFile: 'Quitar {0}',
  cancelFile: 'Cancelar {0}',
  retryFile: 'Reintentar {0}',
  filesAdded: { one: '{0} archivo añadido', many: '{0} de archivos añadidos', other: '{0} archivos añadidos' },
  preparing: 'Procesando',
  queued: 'Listo',
  uploading: 'Subiendo',
  uploaded: 'Subido',
  error: 'Error al subir',
  canceled: 'Cancelado',
  type: 'Tipo de archivo no permitido',
  tooSmall: 'Tamaño inferior a {0}',
  tooLarge: 'Tamaño superior a {0}',
  tooMany: { one: 'Más de {0} archivo', many: 'Más de {0} de archivos', other: 'Más de {0} archivos' },
  upload: 'Error al subir',
  remove: 'Error al quitar',
  previewFile: 'Previsualizar {0}',
  downloadFile: 'Descargar {0}',
  rejected: 'Archivo rechazado',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Firma, vacía',
  signed: 'Firma, firmada',
  typeMode: 'Escribir su nombre',
  typeLabel: 'Nombre',
  clear: 'Borrar',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Color',
  dialog: 'Selector de color',
  area: 'Saturación y brillo',
  colors: 'Colores',
  recentColors: 'Colores recientes',
  noColor: 'Sin color',
  apply: 'Aplicar',
  cancel: 'Cancelar',
  current: 'Actual',
  previous: 'Anterior',
  clear: 'Borrar',
  hex: 'Hex',
  switchToSwatches: 'Mostrar muestras de color',
  switchToArea: 'Mostrar área de color',
  saturation: 'Saturación',
  brightness: 'Brillo',
  hue: 'Tono',
  alpha: 'Opacidad',
  format: 'Formato de color',
  solid: 'Sólido',
  gradient: 'Degradado',
  stop: 'Punto de color {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Color',
  saturation: 'Saturación',
  brightness: 'Brillo',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Tono',
  alpha: 'Opacidad',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Borrar',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Sin color',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Colores',
  noColor: 'Sin color',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Dictado por voz',
  start: 'Empezar a escuchar',
  stop: 'Dejar de escuchar',
  unsupported: 'Este navegador no admite el reconocimiento de voz',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Enviar',
});

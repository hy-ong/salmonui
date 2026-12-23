// Galician text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'vermello'],
  [45, 'laranxa'],
  [70, 'amarelo'],
  [100, 'verde amarelado'],
  [155, 'verde'],
  [190, 'cian'],
  [250, 'azul'],
  [285, 'morado'],
  [330, 'maxenta'],
  [345, 'rosa'],
  [361, 'vermello'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'vermello';

/** The color names are masculine ("o vermello"), and so are the adjectives after them. */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'transparente';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' moi escuro' : l < 38 ? ' escuro' : l > 85 ? ' moi claro' : l > 65 ? ' claro' : '';
  let name: string;
  if (l < 6) name = 'negro';
  else if (l > 97) name = 'branco';
  else if (s < 10) name = `gris${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'laranxa' || hue === 'vermello') && l < 38 && s < 85;
    name = `${brown ? 'marrón' : hue}${s < 35 ? ' agrisado' : s > 85 ? ' vivo' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, opacidade: ${Math.round(color.alpha * 100)} %` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Borrar',
  showPassword: 'Amosar o contrasinal',
  search: 'Buscar',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Borrar',
  incomplete: 'Complete o valor.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Aumentar',
  decrement: 'Diminuír',
  clear: 'Borrar',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Introduza todos os caracteres ({0})',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Estrelas: {0} de {1}',
  clear: 'Borrar a valoración',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Mínimo',
  end: 'Máximo',
  thumb: 'Valor {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Examine ou solte os ficheiros aquí',
  uploadAll: 'Cargar',
  clearAll: 'Borrar',
  removeFile: 'Quitar {0}',
  cancelFile: 'Cancelar {0}',
  retryFile: 'Tentar de novo: {0}',
  filesAdded: { one: 'Engadiuse {0} ficheiro', many: 'Engadíronse {0} de ficheiros', other: 'Engadíronse {0} ficheiros' },
  preparing: 'Procesando',
  queued: 'Preparado',
  uploading: 'Cargando',
  uploaded: 'Cargado',
  error: 'Non se puido cargar',
  canceled: 'Cancelado',
  type: 'Tipo de ficheiro non permitido',
  tooSmall: 'Menor ca {0}',
  tooLarge: 'Maior ca {0}',
  tooMany: { one: 'Máis de {0} ficheiro', many: 'Máis de {0} de ficheiros', other: 'Máis de {0} ficheiros' },
  upload: 'Non se puido cargar',
  remove: 'Non se puido quitar',
  previewFile: 'Previsualizar {0}',
  downloadFile: 'Descargar {0}',
  rejected: 'Ficheiro rexeitado',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Sinatura, baleira',
  signed: 'Sinatura, asinada',
  typeMode: 'Escriba o seu nome',
  typeLabel: 'Nome',
  clear: 'Borrar',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Cor',
  dialog: 'Selector de cor',
  area: 'Saturación e brillo',
  colors: 'Cores',
  recentColors: 'Cores recentes',
  noColor: 'Sen cor',
  apply: 'Aplicar',
  cancel: 'Cancelar',
  current: 'Actual',
  previous: 'Anterior',
  clear: 'Borrar',
  hex: 'Hex',
  switchToSwatches: 'Mostrar as mostras de cor',
  switchToArea: 'Mostrar a área de cor',
  saturation: 'Saturación',
  brightness: 'Brillo',
  hue: 'Matiz',
  alpha: 'Opacidade',
  format: 'Formato de cor',
  solid: 'Sólida',
  gradient: 'Degradado',
  stop: 'Punto de cor {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Cor',
  saturation: 'Saturación',
  brightness: 'Brillo',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Matiz',
  alpha: 'Opacidade',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Borrar',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Sen cor',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Cores',
  noColor: 'Sen cor',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Voz a texto',
  start: 'Comezar a escoitar',
  stop: 'Deixar de escoitar',
  unsupported: 'Este navegador non admite o recoñecemento de voz',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Enviar',
});

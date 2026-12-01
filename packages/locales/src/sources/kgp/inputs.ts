// Kaingang text of the @salmonui/inputs families. Only red (kusũg) has a
// Kaingang color word here; the others are Portuguese loans.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read. */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'kusũg'],
  [45, 'laranja'],
  [70, 'amarelo'],
  [100, 'amarelo-verde'],
  [155, 'verde'],
  [190, 'ciano'],
  [250, 'azul'],
  [285, 'roxo'],
  [330, 'magenta'],
  [345, 'rosa'],
  [361, 'kusũg'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'kusũg';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'cor tũ';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ', escuro mág' : l < 38 ? ', escuro' : l > 85 ? ', claro mág' : l > 65 ? ', claro' : '';
  let name: string;
  if (l < 6) name = 'preto';
  else if (l > 97) name = 'branco';
  else if (s < 10) name = `cinza${lightness}`;
  else {
    // Hue ranges below 45 and from 345 are orange and red.
    const brown = (color.hue < 45 || color.hue >= 345) && l < 38 && s < 85;
    name = `${brown ? 'marrom' : hueName(color.hue)}${s < 35 ? ', cinza mré' : s > 85 ? ', forte' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, opacidade ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Limpar',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Limpar',
  incomplete: 'Valor kar rán.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Kri',
  decrement: 'Tirar',
  clear: 'Limpar',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Vẽnhrá {0} kar rán',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Estrela {0} / {1}',
  clear: 'Estrela ag limpar',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Mínimo',
  end: 'Máximo',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Arquivo ag escolher ketũmỹr tá soltar',
  uploadAll: 'Enviar',
  clearAll: 'Limpar',
  removeFile: 'Tirar: {0}',
  cancelFile: 'Cancelar: {0}',
  retryFile: 'Vãsãn: {0}',
  filesAdded: 'Arquivo adicionar ja: {0}',
  queued: 'Há',
  uploading: 'Enviar nĩ',
  uploaded: 'Enviar ja',
  error: 'Enviar há tũ',
  canceled: 'Cancelar ja',
  type: 'Arquivo tipo há tũ',
  tooSmall: '{0} ki sĩ',
  tooLarge: '{0} kri mág',
  tooMany: 'Arquivo {0} kri mág',
  upload: 'Enviar há tũ',
  remove: 'Tirar há tũ',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Assinatura, nén tũ',
  signed: 'Assinatura, rán ja',
  typeMode: 'Ã jyjy rán',
  typeLabel: 'Jyjy',
  clear: 'Limpar',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Cor',
  dialog: 'Cor escolher',
  area: 'Saturação kar brilho',
  colors: 'Cor ag',
  recentColors: 'Cor ag tag',
  noColor: 'Cor tũ',
  apply: 'Aplicar',
  cancel: 'Cancelar',
  current: 'Tag',
  previous: 'Si',
  clear: 'Limpar',
  hex: 'Hex',
  switchToSwatches: 'Cor ag ve',
  switchToArea: 'Cor área ve',
  saturation: 'Saturação',
  brightness: 'Brilho',
  hue: 'Cor',
  alpha: 'Opacidade',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Cor',
  saturation: 'Saturação',
  brightness: 'Brilho',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Cor',
  alpha: 'Opacidade',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Limpar',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Cor tũ',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Cor ag',
  noColor: 'Cor tũ',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Vĩ ke kỹ rán',
  start: 'Vĩ mẽ',
  stop: 'Vĩ mẽ parar',
  unsupported: 'Navegador tag ki vĩ mẽ tũ',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Enviar',
});

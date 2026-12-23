// pt text of the @salmonui/inputs families (see ../pt.ts). The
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
  [15, 'vermelho'],
  [45, 'laranja'],
  [70, 'amarelo'],
  [100, 'verde-amarelado'],
  [155, 'verde'],
  [190, 'ciano'],
  [250, 'azul'],
  [285, 'roxo'],
  [330, 'magenta'],
  [345, 'rosa'],
  [361, 'vermelho'],
];

/** The hue's name for the hue slider's `aria-valuetext` (`'verde'`). Not exported, like `colorName`. */
const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'vermelho';

/**
 * A Portuguese description of a color for `aria-valuetext` and swatch
 * names (`'verde vibrante escuro'`, `'cinza claro'`, `'transparente'`). Not exported:
 * every named export of this file is a catalog family.
 */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'transparente';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' muito escuro' : l < 38 ? ' escuro' : l > 85 ? ' muito claro' : l > 65 ? ' claro' : '';
  let name: string;
  if (l < 6) name = 'preto';
  else if (l > 97) name = 'branco';
  else if (s < 10) name = `cinza${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'laranja' || hue === 'vermelho') && l < 38 && s < 85;
    name = `${brown ? 'marrom' : hue}${s < 35 ? ' acinzentado' : s > 85 ? ' vibrante' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, opacidade de ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Limpar',
  showPassword: 'Mostrar senha',
  search: 'Pesquisar',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Limpar',
  incomplete: 'Preencha o valor completo.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Aumentar',
  decrement: 'Diminuir',
  clear: 'Limpar',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Insira {0} caractere', many: 'Insira todos os {0} de caracteres', other: 'Insira todos os {0} caracteres' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: '{0} de {1} estrela', many: '{0} de {1} de estrelas', other: '{0} de {1} estrelas' },
  clear: 'Limpar avaliação',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Mínimo',
  end: 'Máximo',
  thumb: 'Valor {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Procure ou solte arquivos',
  uploadAll: 'Enviar',
  clearAll: 'Limpar',
  removeFile: 'Remover {0}',
  cancelFile: 'Cancelar {0}',
  retryFile: 'Tentar novamente: {0}',
  filesAdded: { one: '{0} arquivo adicionado', many: '{0} de arquivos adicionados', other: '{0} arquivos adicionados' },
  preparing: 'Processando',
  queued: 'Pronto',
  uploading: 'Enviando',
  uploaded: 'Enviado',
  error: 'Falha no envio',
  canceled: 'Cancelado',
  type: 'Tipo de arquivo não permitido',
  tooSmall: 'Menor que {0}',
  tooLarge: 'Maior que {0}',
  tooMany: { one: 'Mais de {0} arquivo', many: 'Mais de {0} de arquivos', other: 'Mais de {0} arquivos' },
  upload: 'Falha no envio',
  remove: 'Falha ao remover',
  previewFile: 'Visualizar {0}',
  downloadFile: 'Baixar {0}',
  rejected: 'Arquivo rejeitado',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Assinatura, em branco',
  signed: 'Assinatura, assinada',
  typeMode: 'Digitar o nome',
  typeLabel: 'Nome',
  clear: 'Limpar',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Cor',
  dialog: 'Seletor de cores',
  area: 'Saturação e brilho',
  colors: 'Cores',
  recentColors: 'Cores recentes',
  noColor: 'Sem cor',
  apply: 'Aplicar',
  cancel: 'Cancelar',
  current: 'Atual',
  previous: 'Anterior',
  clear: 'Limpar',
  hex: 'Hex',
  switchToSwatches: 'Mostrar amostras de cores',
  switchToArea: 'Mostrar área de cores',
  saturation: 'Saturação',
  brightness: 'Brilho',
  hue: 'Matiz',
  alpha: 'Opacidade',
  format: 'Formato de cor',
  solid: 'Sólida',
  gradient: 'Gradiente',
  stop: 'Ponto de cor {0}',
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
  hue: 'Matiz',
  alpha: 'Opacidade',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Limpar',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Sem cor',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Cores',
  noColor: 'Sem cor',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Fala para texto',
  start: 'Começar a ouvir',
  stop: 'Parar de ouvir',
  unsupported: 'Este navegador não oferece suporte ao reconhecimento de fala',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Enviar',
});

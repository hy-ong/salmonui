// European Portuguese text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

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

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'vermelho';

/** The color names are masculine ("o laranja"), and so are the adjectives after them. */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'transparente';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' muito escuro' : l < 38 ? ' escuro' : l > 85 ? ' muito claro' : l > 65 ? ' claro' : '';
  let name: string;
  if (l < 6) name = 'preto';
  else if (l > 97) name = 'branco';
  else if (s < 10) name = `cinzento${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'laranja' || hue === 'vermelho') && l < 38 && s < 85;
    name = `${brown ? 'castanho' : hue}${s < 35 ? ' acinzentado' : s > 85 ? ' vivo' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, opacidade: ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Limpar',
  showPassword: 'Mostrar palavra-passe',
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
  incomplete: {
    one: 'Introduza o carácter em falta',
    many: 'Introduza todos os caracteres ({0})',
    other: 'Introduza os {0} caracteres',
  },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Estrelas: {0} de {1}',
  clear: 'Limpar classificação',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Mínimo',
  end: 'Máximo',
  thumb: 'Valor {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Procure ou largue ficheiros aqui',
  uploadAll: 'Carregar',
  clearAll: 'Limpar',
  removeFile: 'Remover {0}',
  cancelFile: 'Cancelar {0}',
  retryFile: 'Tentar novamente: {0}',
  filesAdded: { one: '{0} ficheiro adicionado', many: '{0} de ficheiros adicionados', other: '{0} ficheiros adicionados' },
  preparing: 'A processar',
  queued: 'A aguardar',
  uploading: 'A carregar',
  uploaded: 'Carregado',
  error: 'Não foi possível carregar',
  canceled: 'Cancelado',
  type: 'Tipo de ficheiro não permitido',
  tooSmall: 'Inferior a {0}',
  tooLarge: 'Superior a {0}',
  tooMany: { one: 'Mais de {0} ficheiro', many: 'Mais de {0} de ficheiros', other: 'Mais de {0} ficheiros' },
  upload: 'Não foi possível carregar',
  remove: 'Não foi possível remover',
  previewFile: 'Pré-visualizar {0}',
  downloadFile: 'Transferir {0}',
  rejected: 'Ficheiro rejeitado',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Assinatura, por preencher',
  signed: 'Assinatura, preenchida',
  typeMode: 'Escreva o seu nome',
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
  switchToSwatches: 'Mostrar amostras',
  switchToArea: 'Mostrar área de cores',
  saturation: 'Saturação',
  brightness: 'Brilho',
  hue: 'Tonalidade',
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
  hue: 'Tonalidade',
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
  label: 'Voz para texto',
  start: 'Começar a ouvir',
  stop: 'Parar de ouvir',
  unsupported: 'Este navegador não suporta o reconhecimento de voz',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Submeter',
});

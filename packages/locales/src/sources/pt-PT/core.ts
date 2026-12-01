// European Portuguese text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

/** Validation messages of every form field; `{0}` / `{1}` are the rule arguments. */
export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Este campo é obrigatório.',
  validationMin: 'Introduza um valor igual ou superior a {0}.',
  validationMax: 'Introduza um valor igual ou inferior a {0}.',
  validationRange: 'Introduza um valor entre {0} e {1}.',
  validationMinLength: {
    one: 'Introduza, no mínimo, {0} carácter.',
    many: 'Introduza, no mínimo, {0} de caracteres.',
    other: 'Introduza, no mínimo, {0} caracteres.',
  },
  validationMaxLength: {
    one: 'Introduza, no máximo, {0} carácter.',
    many: 'Introduza, no máximo, {0} de caracteres.',
    other: 'Introduza, no máximo, {0} caracteres.',
  },
  validationRangeLength: 'Introduza um valor com um número de caracteres entre {0} e {1}.',
  validationNumber: 'Introduza um número válido.',
  validationDigits: 'Introduza apenas algarismos.',
  validationEmail: 'Introduza um endereço de e-mail válido.',
  validationUrl: 'Introduza um URL válido.',
  validationDate: 'Introduza uma data válida.',
  validationDateIso: 'Introduza uma data válida (ISO).',
  validationCreditcard: 'Introduza um número de cartão de crédito válido.',
  validationTel: 'Introduza um número de telefone válido.',
  validationPattern: 'Introduza um valor correto.',
  validationValidate: 'Introduza um valor correto.',
});

/** Logical edges named for left-to-right text (`start` is the left edge). */
const EDGES: Readonly<Record<string, string>> = {
  top: 'lado superior',
  bottom: 'lado inferior',
  start: 'lado esquerdo',
  end: 'lado direito',
  topStart: 'canto superior esquerdo',
  topEnd: 'canto superior direito',
  bottomStart: 'canto inferior esquerdo',
  bottomEnd: 'canto inferior direito',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Fechar',
  moved: (position: { readonly x: number; readonly y: number }): string => `Nova posição: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Novo tamanho: ${size.width} por ${size.height}`,
  resize: 'Redimensionar',
  resizeEdge: (edge: string): string => `Redimensionar (${EDGES[edge] ?? edge})`,
});

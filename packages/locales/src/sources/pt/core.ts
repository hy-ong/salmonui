// pt text of the @salmonui/core families (see ../pt.ts): the shared
// form field validation messages and the dialog core (Dialog, AlertDialog,
// Drawer).

import type { LocalePack } from '../../locale-pack.js';

/** Validation messages of every form field; `{0}` / `{1}` are the rule arguments. */
export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Este campo é obrigatório.',
  validationMin: 'Insira um valor maior ou igual a {0}.',
  validationMax: 'Insira um valor menor ou igual a {0}.',
  validationRange: 'Insira um valor entre {0} e {1}.',
  validationMinLength: { one: 'Insira pelo menos {0} caractere.', many: 'Insira pelo menos {0} de caracteres.', other: 'Insira pelo menos {0} caracteres.' },
  validationMaxLength: { one: 'Insira no máximo {0} caractere.', many: 'Insira no máximo {0} de caracteres.', other: 'Insira no máximo {0} caracteres.' },
  validationRangeLength: { one: 'Insira de {0} a {1} caractere.', many: 'Insira de {0} a {1} de caracteres.', other: 'Insira de {0} a {1} caracteres.' },
  validationNumber: 'Insira um número válido.',
  validationDigits: 'Insira somente dígitos.',
  validationEmail: 'Insira um endereço de e-mail válido.',
  validationUrl: 'Insira uma URL válida.',
  validationDate: 'Insira uma data válida.',
  validationDateIso: 'Insira uma data válida (ISO).',
  validationCreditcard: 'Insira um número de cartão de crédito válido.',
  validationTel: 'Insira um número de telefone válido.',
  validationPattern: 'Insira um valor correto.',
  validationValidate: 'Insira um valor correto.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Fechar',
  moved: (position: { readonly x: number; readonly y: number }): string => `Nova posição: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Novo tamanho: ${size.width} × ${size.height}`,
  resize: 'Redimensionar',
  // Logical edges named for left-to-right text (`start` is the left edge).
  resizeEdge: (edge: string): string => `Redimensionar (${EDGES[edge] ?? edge})`,
});

const EDGES: Readonly<Record<string, string>> = { top: 'borda superior', bottom: 'borda inferior', start: 'borda esquerda', end: 'borda direita', topStart: 'canto superior esquerdo', topEnd: 'canto superior direito', bottomStart: 'canto inferior esquerdo', bottomEnd: 'canto inferior direito' };

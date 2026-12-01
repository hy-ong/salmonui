// Galician text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Este campo é obrigatorio.',
  validationMin: 'Introduza un valor igual ou maior ca {0}.',
  validationMax: 'Introduza un valor igual ou menor ca {0}.',
  validationRange: 'Introduza un valor entre {0} e {1}.',
  validationMinLength: {
    one: 'Introduza como mínimo {0} carácter.',
    many: 'Introduza como mínimo {0} de caracteres.',
    other: 'Introduza como mínimo {0} caracteres.',
  },
  validationMaxLength: {
    one: 'Introduza como máximo {0} carácter.',
    many: 'Introduza como máximo {0} de caracteres.',
    other: 'Introduza como máximo {0} caracteres.',
  },
  validationRangeLength: {
    one: 'Introduza un valor de entre {0} e {1} carácter.',
    many: 'Introduza un valor de entre {0} e {1} de caracteres.',
    other: 'Introduza un valor de entre {0} e {1} caracteres.',
  },
  validationNumber: 'Introduza un número válido.',
  validationDigits: 'Introduza só díxitos.',
  validationEmail: 'Introduza un enderezo de correo electrónico válido.',
  validationUrl: 'Introduza un URL válido.',
  validationDate: 'Introduza unha data válida.',
  validationDateIso: 'Introduza unha data válida (ISO).',
  validationCreditcard: 'Introduza un número de tarxeta de crédito válido.',
  validationTel: 'Introduza un número de teléfono válido.',
  validationPattern: 'Introduza un valor correcto.',
  validationValidate: 'Introduza un valor correcto.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'bordo superior',
  bottom: 'bordo inferior',
  start: 'bordo esquerdo',
  end: 'bordo dereito',
  topStart: 'esquina superior esquerda',
  topEnd: 'esquina superior dereita',
  bottomStart: 'esquina inferior esquerda',
  bottomEnd: 'esquina inferior dereita',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Pechar',
  moved: (position: { readonly x: number; readonly y: number }): string => `Nova posición: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Novo tamaño: ${size.width} × ${size.height}`,
  resize: 'Cambiar o tamaño',
  // Logical edges named for left-to-right text (`start` is the left edge).
  resizeEdge: (edge: string): string => `Cambiar o tamaño (${EDGES[edge] ?? edge})`,
});

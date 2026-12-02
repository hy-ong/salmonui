// es text of the @salmonui/core families (see ../es.ts): the shared
// form field validation messages and the dialog core (Dialog, AlertDialog,
// Drawer).

import type { LocalePack } from '../../locale-pack.js';

/** Validation messages of every form field; `{0}` / `{1}` are the rule arguments. */
export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Este campo es obligatorio.',
  validationMin: 'Introduzca un valor mayor o igual que {0}.',
  validationMax: 'Introduzca un valor menor o igual que {0}.',
  validationRange: 'Introduzca un valor entre {0} y {1}.',
  validationMinLength: { one: 'Introduzca al menos {0} carácter.', many: 'Introduzca al menos {0} de caracteres.', other: 'Introduzca al menos {0} caracteres.' },
  validationMaxLength: { one: 'Introduzca como máximo {0} carácter.', many: 'Introduzca como máximo {0} de caracteres.', other: 'Introduzca como máximo {0} caracteres.' },
  validationRangeLength: 'Número de caracteres permitido: entre {0} y {1}.',
  validationNumber: 'Introduzca un número válido.',
  validationDigits: 'Introduzca solo dígitos.',
  validationEmail: 'Introduzca una dirección de correo electrónico válida.',
  validationUrl: 'Introduzca una URL válida.',
  validationDate: 'Introduzca una fecha válida.',
  validationDateIso: 'Introduzca una fecha válida (ISO).',
  validationCreditcard: 'Introduzca un número de tarjeta de crédito válido.',
  validationTel: 'Introduzca un número de teléfono válido.',
  validationPattern: 'Introduzca un valor correcto.',
  validationValidate: 'Introduzca un valor correcto.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Cerrar',
  moved: (position: { readonly x: number; readonly y: number }): string => `Nueva posición: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Nuevo tamaño: ${size.width} × ${size.height}`,
  resize: 'Cambiar tamaño',
  // Logical edges named for left-to-right text (`start` is the left edge).
  resizeEdge: (edge: string): string => `Cambiar tamaño (${EDGES[edge] ?? edge})`,
});

const EDGES: Readonly<Record<string, string>> = { top: 'arriba', bottom: 'abajo', start: 'izquierda', end: 'derecha', topStart: 'arriba a la izquierda', topEnd: 'arriba a la derecha', bottomStart: 'abajo a la izquierda', bottomEnd: 'abajo a la derecha' };

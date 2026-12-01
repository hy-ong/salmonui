// Asturian text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Esti campu ye obligatoriu.',
  validationMin: 'Introduz un valor mayor o igual que {0}.',
  validationMax: 'Introduz un valor menor o igual que {0}.',
  validationRange: 'Introduz un valor ente {0} y {1}.',
  validationMinLength: { one: 'Introduz polo menos {0} caráuter.', other: 'Introduz polo menos {0} caráuteres.' },
  validationMaxLength: { one: 'Introduz como muncho {0} caráuter.', other: 'Introduz como muncho {0} caráuteres.' },
  validationRangeLength: { one: 'Introduz un valor d’ente {0} y {1} caráuter.', other: 'Introduz un valor d’ente {0} y {1} caráuteres.' },
  validationNumber: 'Introduz un númberu válidu.',
  validationDigits: 'Introduz namás díxitos.',
  validationEmail: 'Introduz una direición de corréu electrónicu válida.',
  validationUrl: 'Introduz una URL válida.',
  validationDate: 'Introduz una data válida.',
  validationDateIso: 'Introduz una data válida (ISO).',
  validationCreditcard: 'Introduz un númberu de tarxeta de creitu válidu.',
  validationTel: 'Introduz un númberu de teléfonu válidu.',
  validationPattern: 'Introduz un valor correutu.',
  validationValidate: 'Introduz un valor correutu.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'berbesu cimeru',
  bottom: 'berbesu baxeru',
  start: 'berbesu esquierdu',
  end: 'berbesu derechu',
  topStart: 'esquina cimera esquierda',
  topEnd: 'esquina cimera derecha',
  bottomStart: 'esquina baxera esquierda',
  bottomEnd: 'esquina baxera derecha',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Zarrar',
  moved: (position: { readonly x: number; readonly y: number }): string => `Posición nueva: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Tamañu nuevu: ${size.width} × ${size.height}`,
  resize: 'Redimensionar',
  // Logical edges named for left-to-right text (`start` is the left edge).
  resizeEdge: (edge: string): string => `Redimensionar (${EDGES[edge] ?? edge})`,
});

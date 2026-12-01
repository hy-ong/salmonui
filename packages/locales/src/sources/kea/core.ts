// Kabuverdianu (ALUPEC) text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Es kanpu li e obrigatóriu.',
  validationMin: 'Pur favor, poi un valor maior o igual a {0}.',
  validationMax: 'Pur favor, poi un valor menor o igual a {0}.',
  validationRange: 'Pur favor, poi un valor entri {0} i {1}.',
  validationMinLength: 'Pur favor, poi pelu menus {0} karáter.',
  validationMaxLength: 'Pur favor, ka poi más di {0} karáter.',
  validationRangeLength: 'Pur favor, poi un valor ku {0} ti {1} karáter.',
  validationNumber: 'Pur favor, poi un númeru válidu.',
  validationDigits: 'Pur favor, poi só díjitu.',
  validationEmail: 'Pur favor, poi un enderesu di email válidu.',
  validationUrl: 'Pur favor, poi un URL válidu.',
  validationDate: 'Pur favor, poi un data válidu.',
  validationDateIso: 'Pur favor, poi un data válidu (ISO).',
  validationCreditcard: 'Pur favor, poi un númeru di kartãu di kréditu válidu.',
  validationTel: 'Pur favor, poi un númeru di telefoni válidu.',
  validationPattern: 'Pur favor, poi un valor kurétu.',
  validationValidate: 'Pur favor, poi un valor kurétu.',
});

// The edges and corners a dialog is resized from.
const EDGES: Readonly<Record<string, string>> = {
  top: 'riba',
  bottom: 'baxu',
  start: 'kumesu',
  end: 'fin',
  topStart: 'riba, kumesu',
  topEnd: 'riba, fin',
  bottomStart: 'baxu, kumesu',
  bottomEnd: 'baxu, fin',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Fitxa',
  moved: (position: { readonly x: number; readonly y: number }): string => `Mudadu pa ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Tamanhu mudadu pa ${size.width} × ${size.height}`,
  resize: 'Muda tamanhu',
  resizeEdge: (edge: string): string => `Muda tamanhu (${EDGES[edge] ?? edge})`,
});

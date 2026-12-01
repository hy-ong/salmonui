// Sardinian text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Custu campu est obligatòriu.',
  validationMin: 'Pro praghere, inserta unu valore prus mannu o uguale a {0}.',
  validationMax: 'Pro praghere, inserta unu valore prus piticu o uguale a {0}.',
  validationRange: 'Pro praghere, inserta unu valore intre {0} e {1}.',
  validationMinLength: { one: 'Pro praghere, inserta a su mancu {0} caràtere.', other: 'Pro praghere, inserta a su mancu {0} caràteres.' },
  validationMaxLength: { one: 'Pro praghere, non insertes prus de {0} caràtere.', other: 'Pro praghere, non insertes prus de {0} caràteres.' },
  validationRangeLength: { one: 'Pro praghere, inserta unu valore longu dae {0} a {1} caràtere.', other: 'Pro praghere, inserta unu valore longu dae {0} a {1} caràteres.' },
  validationNumber: 'Pro praghere, inserta unu nùmeru vàlidu.',
  validationDigits: 'Pro praghere, inserta isceti cifras.',
  validationEmail: 'Pro praghere, inserta un\'indiritzu de posta eletrònica vàlidu.',
  validationUrl: 'Pro praghere, inserta un\'URL vàlidu.',
  validationDate: 'Pro praghere, inserta una data vàlida.',
  validationDateIso: 'Pro praghere, inserta una data vàlida (ISO).',
  validationCreditcard: 'Pro praghere, inserta unu nùmeru de carta de crèditu vàlidu.',
  validationTel: 'Pro praghere, inserta unu nùmeru de telèfonu vàlidu.',
  validationPattern: 'Pro praghere, inserta unu valore curretu.',
  validationValidate: 'Pro praghere, inserta unu valore curretu.',
});

// The edges and corners a dialog is resized from.
const EDGES: Readonly<Record<string, string>> = {
  top: 'oru de subra',
  bottom: 'oru de giosso',
  start: 'oru de incumintzu',
  end: 'oru de fine',
  topStart: 'cantone de subra a s\'incumintzu',
  topEnd: 'cantone de subra a sa fine',
  bottomStart: 'cantone de giosso a s\'incumintzu',
  bottomEnd: 'cantone de giosso a sa fine',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Serra',
  moved: (position: { readonly x: number; readonly y: number }): string => `Tramudadu a ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Mannària noa: ${size.width} × ${size.height}`,
  resize: 'Muda sa mannària',
  resizeEdge: (edge: string): string => `Muda sa mannària (${EDGES[edge] ?? edge})`,
});

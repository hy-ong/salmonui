// cs text of the @salmonui/core families (see ../cs.ts): the shared
// form field validation messages and the dialog core (Dialog, AlertDialog,
// Drawer).

import type { LocalePack } from '../../locale-pack.js';

/** Validation messages of every form field; `{0}` / `{1}` are the rule arguments. */
export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Toto pole je povinné.',
  validationMin: 'Zadejte hodnotu větší nebo rovnou {0}.',
  validationMax: 'Zadejte hodnotu menší nebo rovnou {0}.',
  validationRange: 'Zadejte hodnotu v rozsahu od {0} do {1}.',
  validationMinLength: 'Minimální počet znaků: {0}.',
  validationMaxLength: 'Maximální počet znaků: {0}.',
  validationRangeLength: 'Povolený počet znaků: od {0} do {1}.',
  validationNumber: 'Zadejte platné číslo.',
  validationDigits: 'Zadejte pouze číslice.',
  validationEmail: 'Zadejte platnou e-mailovou adresu.',
  validationUrl: 'Zadejte platnou adresu URL.',
  validationDate: 'Zadejte platné datum.',
  validationDateIso: 'Zadejte platné datum (ISO).',
  validationCreditcard: 'Zadejte platné číslo platební karty.',
  validationTel: 'Zadejte platné telefonní číslo.',
  validationPattern: 'Zadejte správnou hodnotu.',
  validationValidate: 'Zadejte správnou hodnotu.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Zavřít',
  moved: (position: { readonly x: number; readonly y: number }): string => `Nová pozice: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Nová velikost: ${size.width} × ${size.height}`,
  resize: 'Změnit velikost',
  // Logical edges named for left-to-right text (`start` is the left edge).
  resizeEdge: (edge: string): string => `Změnit velikost (${EDGES[edge] ?? edge})`,
});

const EDGES: Readonly<Record<string, string>> = { top: 'horní okraj', bottom: 'dolní okraj', start: 'levý okraj', end: 'pravý okraj', topStart: 'levý horní roh', topEnd: 'pravý horní roh', bottomStart: 'levý dolní roh', bottomEnd: 'pravý dolní roh' };

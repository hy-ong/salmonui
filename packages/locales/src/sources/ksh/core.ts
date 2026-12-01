// Kölsch (Colognian, Akademie för uns kölsche Sproch spelling) text of the
// @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Dat Feld darf nit leddich blieve.',
  validationMin: 'Bitte ene Wäät vun {0} oder mih enjevve.',
  validationMax: 'Bitte ene Wäät vun {0} oder winniger enjevve.',
  validationRange: 'Bitte ene Wäät zwesche {0} un {1} enjevve.',
  validationMinLength: { zero: 'Bitte winnichstens {0} Zeiche enjevve.', one: 'Bitte winnichstens {0} Zeiche enjevve.', other: 'Bitte winnichstens {0} Zeiche enjevve.' },
  validationMaxLength: { zero: 'Bitte nit mih wie {0} Zeiche enjevve.', one: 'Bitte nit mih wie {0} Zeiche enjevve.', other: 'Bitte nit mih wie {0} Zeiche enjevve.' },
  validationRangeLength: { zero: 'Bitte zwesche {0} un {1} Zeiche enjevve.', one: 'Bitte zwesche {0} un {1} Zeiche enjevve.', other: 'Bitte zwesche {0} un {1} Zeiche enjevve.' },
  validationNumber: 'Bitte en jöltije Zahl enjevve.',
  validationDigits: 'Bitte nor Ziffere enjevve.',
  validationEmail: 'Bitte en jöltije E-Mail-Adress enjevve.',
  validationUrl: 'Bitte en jöltije URL enjevve.',
  validationDate: 'Bitte e jöltich Datum enjevve.',
  validationDateIso: 'Bitte e jöltich Datum (ISO) enjevve.',
  validationCreditcard: 'Bitte en jöltije Kreditkaatenummer enjevve.',
  validationTel: 'Bitte en jöltije Telefonnummer enjevve.',
  validationPattern: 'Bitte ene richtije Wäät enjevve.',
  validationValidate: 'Bitte ene richtije Wäät enjevve.',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'bovve',
  bottom: 'unge',
  start: 'links',
  end: 'rächs',
  topStart: 'bovve links',
  topEnd: 'bovve rächs',
  bottomStart: 'unge links',
  bottomEnd: 'unge rächs',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Zomaache',
  moved: (position: { readonly x: number; readonly y: number }): string => `Verschovve noh ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Jröße jeändert: ${size.width} × ${size.height}`,
  resize: 'Jröße ändere',
  resizeEdge: (edge: string): string => `Jröße ändere (${EDGES[edge] ?? edge})`,
});

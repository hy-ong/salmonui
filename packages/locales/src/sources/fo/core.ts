// Faroese text of the @salmonui/core families. "tekn" (character) has the
// same form in the singular and the plural.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Hesin teigurin er kravdur.',
  validationMin: 'Skriva eitt virði, ið er størri enn ella javnt við {0}.',
  validationMax: 'Skriva eitt virði, ið er minni enn ella javnt við {0}.',
  validationRange: 'Skriva eitt virði millum {0} og {1}.',
  validationMinLength: { one: 'Skriva í minsta lagi {0} tekn.', other: 'Skriva í minsta lagi {0} tekn.' },
  validationMaxLength: { one: 'Skriva í mesta lagi {0} tekn.', other: 'Skriva í mesta lagi {0} tekn.' },
  validationRangeLength: { one: 'Skriva eitt virði við {0} til {1} tekni.', other: 'Skriva eitt virði við {0} til {1} teknum.' },
  validationNumber: 'Skriva eitt gildugt tal.',
  validationDigits: 'Skriva bert tøl (0–9).',
  validationEmail: 'Skriva eina gilduga teldupostadressu.',
  validationUrl: 'Skriva eina gilduga URL-adressu.',
  validationDate: 'Skriva eina gilduga dagfesting.',
  validationDateIso: 'Skriva eina gilduga dagfesting (ISO).',
  validationCreditcard: 'Skriva eitt gildugt kreditkortnummar.',
  validationTel: 'Skriva eitt gildugt telefonnummar.',
  validationPattern: 'Skriva eitt rætt virði.',
  validationValidate: 'Skriva eitt rætt virði.',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'ovast',
  bottom: 'niðast',
  start: 'vinstrumegin',
  end: 'høgrumegin',
  topStart: 'ovast til vinstru',
  topEnd: 'ovast til høgru',
  bottomStart: 'niðast til vinstru',
  bottomEnd: 'niðast til høgru',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Lat aftur',
  moved: (position: { readonly x: number; readonly y: number }): string => `Nýtt støði: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Nýggj stødd: ${size.width} × ${size.height}`,
  resize: 'Broyt stødd',
  resizeEdge: (edge: string): string => `Broyt stødd (${EDGES[edge] ?? edge})`,
});

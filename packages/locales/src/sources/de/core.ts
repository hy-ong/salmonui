// de text of the @salmonui/core families (see ../de.ts): the shared
// form field validation messages and the dialog core (Dialog, AlertDialog,
// Drawer).

import type { LocalePack } from '../../locale-pack.js';

/** Validation messages of every form field; `{0}` / `{1}` are the rule arguments. */
export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Dieses Feld ist erforderlich.',
  validationMin: 'Geben Sie einen Wert größer oder gleich {0} ein.',
  validationMax: 'Geben Sie einen Wert kleiner oder gleich {0} ein.',
  validationRange: 'Geben Sie einen Wert zwischen {0} und {1} ein.',
  validationMinLength: 'Geben Sie mindestens {0} Zeichen ein.',
  validationMaxLength: 'Geben Sie höchstens {0} Zeichen ein.',
  validationRangeLength: 'Geben Sie einen Wert mit einer Länge zwischen {0} und {1} Zeichen ein.',
  validationNumber: 'Geben Sie eine gültige Zahl ein.',
  validationDigits: 'Geben Sie nur Ziffern ein.',
  validationEmail: 'Geben Sie eine gültige E-Mail-Adresse ein.',
  validationUrl: 'Geben Sie eine gültige URL ein.',
  validationDate: 'Geben Sie ein gültiges Datum ein.',
  validationDateIso: 'Geben Sie ein gültiges Datum (ISO) ein.',
  validationCreditcard: 'Geben Sie eine gültige Kreditkartennummer ein.',
  validationTel: 'Geben Sie eine gültige Telefonnummer ein.',
  validationPattern: 'Geben Sie einen korrekten Wert ein.',
  validationValidate: 'Geben Sie einen korrekten Wert ein.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Schließen',
  moved: (position: { readonly x: number; readonly y: number }): string => `Neue Position: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Neue Größe: ${size.width} × ${size.height}`,
  resize: 'Größe ändern',
  // Logical edges named for left-to-right text (`start` is the left edge).
  resizeEdge: (edge: string): string => `Größe ändern (${EDGES[edge] ?? edge})`,
});

const EDGES: Readonly<Record<string, string>> = { top: 'oben', bottom: 'unten', start: 'links', end: 'rechts', topStart: 'oben links', topEnd: 'oben rechts', bottomStart: 'unten links', bottomEnd: 'unten rechts' };

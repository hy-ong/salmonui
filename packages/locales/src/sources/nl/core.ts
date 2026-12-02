// nl text of the @salmonui/core families (see ../nl.ts): the shared
// form field validation messages and the dialog core (Dialog, AlertDialog,
// Drawer).

import type { LocalePack } from '../../locale-pack.js';

/** Validation messages of every form field; `{0}` / `{1}` are the rule arguments. */
export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Dit veld is verplicht.',
  validationMin: 'Voer een waarde in die groter is dan of gelijk is aan {0}.',
  validationMax: 'Voer een waarde in die kleiner is dan of gelijk is aan {0}.',
  validationRange: 'Voer een waarde tussen {0} en {1} in.',
  validationMinLength: { one: 'Voer minimaal {0} teken in.', other: 'Voer minimaal {0} tekens in.' },
  validationMaxLength: { one: 'Voer maximaal {0} teken in.', other: 'Voer maximaal {0} tekens in.' },
  validationRangeLength: { one: 'Voer {0} tot en met {1} teken in.', other: 'Voer {0} tot en met {1} tekens in.' },
  validationNumber: 'Voer een geldig getal in.',
  validationDigits: 'Voer alleen cijfers in.',
  validationEmail: 'Voer een geldig e-mailadres in.',
  validationUrl: 'Voer een geldige URL in.',
  validationDate: 'Voer een geldige datum in.',
  validationDateIso: 'Voer een geldige datum in (ISO).',
  validationCreditcard: 'Voer een geldig creditcardnummer in.',
  validationTel: 'Voer een geldig telefoonnummer in.',
  validationPattern: 'Voer een juiste waarde in.',
  validationValidate: 'Voer een juiste waarde in.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Sluiten',
  moved: (position: { readonly x: number; readonly y: number }): string => `Verplaatst naar ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Nieuw formaat: ${size.width} × ${size.height}`,
  resize: 'Formaat wijzigen',
  // Logical edges named for left-to-right text (`start` is the left edge).
  resizeEdge: (edge: string): string => `Formaat wijzigen (${EDGES[edge] ?? edge})`,
});

const EDGES: Readonly<Record<string, string>> = { top: 'bovenrand', bottom: 'onderrand', start: 'linkerrand', end: 'rechterrand', topStart: 'linkerbovenhoek', topEnd: 'rechterbovenhoek', bottomStart: 'linkerbenedenhoek', bottomEnd: 'rechterbenedenhoek' };

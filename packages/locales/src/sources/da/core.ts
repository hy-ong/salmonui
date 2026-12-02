// da text of the @salmonui/core families (see ../da.ts): the shared
// form field validation messages and the dialog core (Dialog, AlertDialog,
// Drawer).

import type { LocalePack } from '../../locale-pack.js';

/** Validation messages of every form field; `{0}` / `{1}` are the rule arguments. */
export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Feltet er obligatorisk.',
  validationMin: 'Angiv en værdi, der er større end eller lig med {0}.',
  validationMax: 'Angiv en værdi, der er mindre end eller lig med {0}.',
  validationRange: 'Angiv en værdi mellem {0} og {1}.',
  validationMinLength: 'Angiv mindst {0} tegn.',
  validationMaxLength: 'Angiv højst {0} tegn.',
  validationRangeLength: 'Angiv mellem {0} og {1} tegn.',
  validationNumber: 'Angiv et gyldigt tal.',
  validationDigits: 'Angiv kun cifre.',
  validationEmail: 'Angiv en gyldig e-mailadresse.',
  validationUrl: 'Angiv en gyldig URL-adresse.',
  validationDate: 'Angiv en gyldig dato.',
  validationDateIso: 'Angiv en gyldig dato (ISO).',
  validationCreditcard: 'Angiv et gyldigt kreditkortnummer.',
  validationTel: 'Angiv et gyldigt telefonnummer.',
  validationPattern: 'Angiv en korrekt værdi.',
  validationValidate: 'Angiv en korrekt værdi.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Luk',
  moved: (position: { readonly x: number; readonly y: number }): string => `Flyttet til ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Ny størrelse: ${size.width} × ${size.height}`,
  resize: 'Tilpas størrelse',
  // Logical edges named for left-to-right text (`start` is the left edge).
  resizeEdge: (edge: string): string => `Tilpas størrelse (${EDGES[edge] ?? edge})`,
});

const EDGES: Readonly<Record<string, string>> = { top: 'øverste kant', bottom: 'nederste kant', start: 'venstre kant', end: 'højre kant', topStart: 'øverste venstre hjørne', topEnd: 'øverste højre hjørne', bottomStart: 'nederste venstre hjørne', bottomEnd: 'nederste højre hjørne' };

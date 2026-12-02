// sv text of the @salmonui/core families (see ../sv.ts): the shared
// form field validation messages and the dialog core (Dialog, AlertDialog,
// Drawer).

import type { LocalePack } from '../../locale-pack.js';

/** Validation messages of every form field; `{0}` / `{1}` are the rule arguments. */
export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Fältet är obligatoriskt.',
  validationMin: 'Ange ett värde som är större än eller lika med {0}.',
  validationMax: 'Ange ett värde som är mindre än eller lika med {0}.',
  validationRange: 'Ange ett värde mellan {0} och {1}.',
  validationMinLength: 'Ange minst {0} tecken.',
  validationMaxLength: 'Ange högst {0} tecken.',
  validationRangeLength: 'Ange mellan {0} och {1} tecken.',
  validationNumber: 'Ange ett giltigt tal.',
  validationDigits: 'Ange endast siffror.',
  validationEmail: 'Ange en giltig e-postadress.',
  validationUrl: 'Ange en giltig URL.',
  validationDate: 'Ange ett giltigt datum.',
  validationDateIso: 'Ange ett giltigt datum (ISO).',
  validationCreditcard: 'Ange ett giltigt kreditkortsnummer.',
  validationTel: 'Ange ett giltigt telefonnummer.',
  validationPattern: 'Ange ett korrekt värde.',
  validationValidate: 'Ange ett korrekt värde.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Stäng',
  moved: (position: { readonly x: number; readonly y: number }): string => `Ny position: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Ny storlek: ${size.width} × ${size.height}`,
  resize: 'Ändra storlek',
  // Logical edges named for left-to-right text (`start` is the left edge).
  resizeEdge: (edge: string): string => `Ändra storlek (${EDGES[edge] ?? edge})`,
});

const EDGES: Readonly<Record<string, string>> = { top: 'överkant', bottom: 'nederkant', start: 'vänsterkant', end: 'högerkant', topStart: 'övre vänstra hörnet', topEnd: 'övre högra hörnet', bottomStart: 'nedre vänstra hörnet', bottomEnd: 'nedre högra hörnet' };

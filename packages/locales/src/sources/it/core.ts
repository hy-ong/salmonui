// it text of the @salmonui/core families (see ../it.ts): the shared
// form field validation messages and the dialog core (Dialog, AlertDialog,
// Drawer).

import type { LocalePack } from '../../locale-pack.js';

/** Validation messages of every form field; `{0}` / `{1}` are the rule arguments. */
export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Questo campo è obbligatorio.',
  validationMin: 'Inserisci un valore maggiore o uguale a {0}.',
  validationMax: 'Inserisci un valore minore o uguale a {0}.',
  validationRange: 'Inserisci un valore compreso tra {0} e {1}.',
  validationMinLength: { one: 'Inserisci almeno {0} carattere.', many: 'Inserisci almeno {0} di caratteri.', other: 'Inserisci almeno {0} caratteri.' },
  validationMaxLength: { one: 'Inserisci al massimo {0} carattere.', many: 'Inserisci al massimo {0} di caratteri.', other: 'Inserisci al massimo {0} caratteri.' },
  validationRangeLength: 'Numero di caratteri consentito: tra {0} e {1}.',
  validationNumber: 'Inserisci un numero valido.',
  validationDigits: 'Inserisci solo cifre.',
  validationEmail: 'Inserisci un indirizzo e-mail valido.',
  validationUrl: 'Inserisci un URL valido.',
  validationDate: 'Inserisci una data valida.',
  validationDateIso: 'Inserisci una data valida (ISO).',
  validationCreditcard: 'Inserisci un numero di carta di credito valido.',
  validationTel: 'Inserisci un numero di telefono valido.',
  validationPattern: 'Inserisci un valore corretto.',
  validationValidate: 'Inserisci un valore corretto.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Chiudi',
  moved: (position: { readonly x: number; readonly y: number }): string => `Nuova posizione: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Nuove dimensioni: ${size.width} × ${size.height}`,
  resize: 'Ridimensiona',
  // Logical edges named for left-to-right text (`start` is the left edge).
  resizeEdge: (edge: string): string => `Ridimensiona (${EDGES[edge] ?? edge})`,
});

const EDGES: Readonly<Record<string, string>> = { top: 'in alto', bottom: 'in basso', start: 'a sinistra', end: 'a destra', topStart: 'in alto a sinistra', topEnd: 'in alto a destra', bottomStart: 'in basso a sinistra', bottomEnd: 'in basso a destra' };

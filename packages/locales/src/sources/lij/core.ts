// Ligurian (Genoese, official spelling of the Académia Ligùstica do Brénno)
// text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Questo campo o l’é obrigatòio.',
  validationMin: 'Pe piaxei, scrivi un valô ciù grande ò pægio a {0}.',
  validationMax: 'Pe piaxei, scrivi un valô ciù piccin ò pægio a {0}.',
  validationRange: 'Pe piaxei, scrivi un valô tra {0} e {1}.',
  validationMinLength: { one: 'Pe piaxei, scrivi ao manco {0} carattere.', other: 'Pe piaxei, scrivi ao manco {0} caratteri.' },
  validationMaxLength: { one: 'Pe piaxei, no scrive ciù de {0} carattere.', other: 'Pe piaxei, no scrive ciù de {0} caratteri.' },
  validationRangeLength: { one: 'Pe piaxei, scrivi un valô lungo da {0} a {1} carattere.', other: 'Pe piaxei, scrivi un valô lungo da {0} a {1} caratteri.' },
  validationNumber: 'Pe piaxei, scrivi un nummero valido.',
  validationDigits: 'Pe piaxei, scrivi solo cifre.',
  validationEmail: 'Pe piaxei, scrivi un indiriçço e-mail valido.',
  validationUrl: 'Pe piaxei, scrivi un URL valido.',
  validationDate: 'Pe piaxei, scrivi unna dæta valida.',
  validationDateIso: 'Pe piaxei, scrivi unna dæta valida (ISO).',
  validationCreditcard: 'Pe piaxei, scrivi un nummero de carta de credito valido.',
  validationTel: 'Pe piaxei, scrivi un nummero de telefono valido.',
  validationPattern: 'Pe piaxei, scrivi un valô giusto.',
  validationValidate: 'Pe piaxei, scrivi un valô giusto.',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'bordo superiô',
  bottom: 'bordo inferiô',
  start: 'bordo de mancinn-a',
  end: 'bordo de drita',
  topStart: 'canto superiô de mancinn-a',
  topEnd: 'canto superiô de drita',
  bottomStart: 'canto inferiô de mancinn-a',
  bottomEnd: 'canto inferiô de drita',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Særâ',
  moved: (position: { readonly x: number; readonly y: number }): string => `Mesciou a ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Dimenscion cangiâ: ${size.width} × ${size.height}`,
  resize: 'Cangiâ a dimenscion',
  resizeEdge: (edge: string): string => `Cangiâ a dimenscion (${EDGES[edge] ?? edge})`,
});

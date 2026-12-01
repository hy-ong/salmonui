// Luxembourgish (Lëtzebuergesch) text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Dëst Feld ass obligatoresch.',
  validationMin: 'Gitt w.e.g. e Wäert vu mindestens {0} an.',
  validationMax: 'Gitt w.e.g. e Wäert vun héchstens {0} an.',
  validationRange: 'Gitt w.e.g. e Wäert tëscht {0} an {1} an.',
  validationMinLength: { one: 'Gitt w.e.g. mindestens {0} Zeechen an.', other: 'Gitt w.e.g. mindestens {0} Zeechen an.' },
  validationMaxLength: { one: 'Gitt w.e.g. héchstens {0} Zeechen an.', other: 'Gitt w.e.g. héchstens {0} Zeechen an.' },
  validationRangeLength: { one: 'Gitt w.e.g. e Wäert mat {0} bis {1} Zeechen an.', other: 'Gitt w.e.g. e Wäert mat {0} bis {1} Zeechen an.' },
  validationNumber: 'Gitt w.e.g. eng gülteg Zuel an.',
  validationDigits: 'Gitt w.e.g. nëmmen Zifferen an.',
  validationEmail: 'Gitt w.e.g. eng gülteg E-Mail-Adress an.',
  validationUrl: 'Gitt w.e.g. eng gülteg URL an.',
  validationDate: 'Gitt w.e.g. e gültegen Datum an.',
  validationDateIso: 'Gitt w.e.g. e gültegen Datum an (ISO).',
  validationCreditcard: 'Gitt w.e.g. eng gülteg Kreditkaartennummer an.',
  validationTel: 'Gitt w.e.g. eng gülteg Telefonsnummer an.',
  validationPattern: 'Gitt w.e.g. e korrekte Wäert an.',
  validationValidate: 'Gitt w.e.g. e korrekte Wäert an.',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'uewen',
  bottom: 'ënnen',
  start: 'lénks',
  end: 'riets',
  topStart: 'uewe lénks',
  topEnd: 'uewe riets',
  bottomStart: 'ënne lénks',
  bottomEnd: 'ënne riets',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Zoumaachen',
  moved: (position: { readonly x: number; readonly y: number }): string => `Verréckelt op ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Gréisst geännert op ${size.width} × ${size.height}`,
  resize: 'Gréisst änneren',
  resizeEdge: (edge: string): string => `Gréisst änneren (Rand ${EDGES[edge] ?? edge})`,
});

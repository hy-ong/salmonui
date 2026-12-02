// Greek (monotonic) text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Αυτό το πεδίο είναι υποχρεωτικό.',
  validationMin: 'Εισαγάγετε τιμή μεγαλύτερη ή ίση με {0}.',
  validationMax: 'Εισαγάγετε τιμή μικρότερη ή ίση με {0}.',
  validationRange: 'Εισαγάγετε τιμή από {0} έως {1}.',
  validationMinLength: { one: 'Εισαγάγετε τουλάχιστον {0} χαρακτήρα.', other: 'Εισαγάγετε τουλάχιστον {0} χαρακτήρες.' },
  validationMaxLength: { one: 'Εισαγάγετε το πολύ {0} χαρακτήρα.', other: 'Εισαγάγετε το πολύ {0} χαρακτήρες.' },
  validationRangeLength: { one: 'Εισαγάγετε από {0} έως {1} χαρακτήρα.', other: 'Εισαγάγετε από {0} έως {1} χαρακτήρες.' },
  validationNumber: 'Εισαγάγετε έγκυρο αριθμό.',
  validationDigits: 'Εισαγάγετε μόνο ψηφία.',
  validationEmail: 'Εισαγάγετε έγκυρη διεύθυνση email.',
  validationUrl: 'Εισαγάγετε έγκυρη διεύθυνση URL.',
  validationDate: 'Εισαγάγετε έγκυρη ημερομηνία.',
  validationDateIso: 'Εισαγάγετε έγκυρη ημερομηνία (ISO).',
  validationCreditcard: 'Εισαγάγετε έγκυρο αριθμό πιστωτικής κάρτας.',
  validationTel: 'Εισαγάγετε έγκυρο αριθμό τηλεφώνου.',
  validationPattern: 'Εισαγάγετε σωστή τιμή.',
  validationValidate: 'Εισαγάγετε σωστή τιμή.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'επάνω πλευρά',
  bottom: 'κάτω πλευρά',
  start: 'πλευρά αρχής',
  end: 'πλευρά τέλους',
  topStart: 'επάνω γωνία, αρχή',
  topEnd: 'επάνω γωνία, τέλος',
  bottomStart: 'κάτω γωνία, αρχή',
  bottomEnd: 'κάτω γωνία, τέλος',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Κλείσιμο',
  moved: (position: { readonly x: number; readonly y: number }): string => `Νέα θέση: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Νέο μέγεθος: ${size.width} επί ${size.height}`,
  resize: 'Αλλαγή μεγέθους',
  resizeEdge: (edge: string): string => `Αλλαγή μεγέθους (${EDGES[edge] ?? edge})`,
});

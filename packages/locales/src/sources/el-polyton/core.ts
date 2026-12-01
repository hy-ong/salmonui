// Greek (polytonic) text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Αὐτὸ τὸ πεδίο εἶναι ὑποχρεωτικό.',
  validationMin: 'Εἰσαγάγετε τιμὴ μεγαλύτερη ἢ ἴση μὲ {0}.',
  validationMax: 'Εἰσαγάγετε τιμὴ μικρότερη ἢ ἴση μὲ {0}.',
  validationRange: 'Εἰσαγάγετε τιμὴ ἀπὸ {0} ἕως {1}.',
  validationMinLength: { one: 'Εἰσαγάγετε τουλάχιστον {0} χαρακτήρα.', other: 'Εἰσαγάγετε τουλάχιστον {0} χαρακτῆρες.' },
  validationMaxLength: { one: 'Εἰσαγάγετε τὸ πολὺ {0} χαρακτήρα.', other: 'Εἰσαγάγετε τὸ πολὺ {0} χαρακτῆρες.' },
  validationRangeLength: { one: 'Εἰσαγάγετε ἀπὸ {0} ἕως {1} χαρακτήρα.', other: 'Εἰσαγάγετε ἀπὸ {0} ἕως {1} χαρακτῆρες.' },
  validationNumber: 'Εἰσαγάγετε ἔγκυρο ἀριθμό.',
  validationDigits: 'Εἰσαγάγετε μόνο ψηφία.',
  validationEmail: 'Εἰσαγάγετε ἔγκυρη διεύθυνση email.',
  validationUrl: 'Εἰσαγάγετε ἔγκυρη διεύθυνση URL.',
  validationDate: 'Εἰσαγάγετε ἔγκυρη ἡμερομηνία.',
  validationDateIso: 'Εἰσαγάγετε ἔγκυρη ἡμερομηνία (ISO).',
  validationCreditcard: 'Εἰσαγάγετε ἔγκυρο ἀριθμὸ πιστωτικῆς κάρτας.',
  validationTel: 'Εἰσαγάγετε ἔγκυρο ἀριθμὸ τηλεφώνου.',
  validationPattern: 'Εἰσαγάγετε σωστὴ τιμή.',
  validationValidate: 'Εἰσαγάγετε σωστὴ τιμή.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'ἐπάνω πλευρά',
  bottom: 'κάτω πλευρά',
  start: 'πλευρὰ ἀρχῆς',
  end: 'πλευρὰ τέλους',
  topStart: 'ἐπάνω γωνία, ἀρχή',
  topEnd: 'ἐπάνω γωνία, τέλος',
  bottomStart: 'κάτω γωνία, ἀρχή',
  bottomEnd: 'κάτω γωνία, τέλος',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Κλείσιμο',
  moved: (position: { readonly x: number; readonly y: number }): string => `Νέα θέση: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Νέο μέγεθος: ${size.width} ἐπὶ ${size.height}`,
  resize: 'Ἀλλαγὴ μεγέθους',
  resizeEdge: (edge: string): string => `Ἀλλαγὴ μεγέθους (${EDGES[edge] ?? edge})`,
});

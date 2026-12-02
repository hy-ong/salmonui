// Latvian text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Šis lauks ir obligāts.',
  validationMin: 'Ievadiet vērtību, kas ir lielāka par vai vienāda ar {0}.',
  validationMax: 'Ievadiet vērtību, kas ir mazāka par vai vienāda ar {0}.',
  validationRange: 'Ievadiet vērtību no {0} līdz {1}.',
  validationMinLength: {
    zero: 'Ievadiet vismaz {0} rakstzīmes.',
    one: 'Ievadiet vismaz {0} rakstzīmi.',
    other: 'Ievadiet vismaz {0} rakstzīmes.',
  },
  validationMaxLength: {
    zero: 'Ievadiet ne vairāk kā {0} rakstzīmes.',
    one: 'Ievadiet ne vairāk kā {0} rakstzīmi.',
    other: 'Ievadiet ne vairāk kā {0} rakstzīmes.',
  },
  validationRangeLength: 'Ievadiet vērtību, kuras garums rakstzīmēs ir no {0} līdz {1}.',
  validationNumber: 'Ievadiet derīgu skaitli.',
  validationDigits: 'Ievadiet tikai ciparus.',
  validationEmail: 'Ievadiet derīgu e-pasta adresi.',
  validationUrl: 'Ievadiet derīgu URL.',
  validationDate: 'Ievadiet derīgu datumu.',
  validationDateIso: 'Ievadiet derīgu datumu (ISO).',
  validationCreditcard: 'Ievadiet derīgu kredītkartes numuru.',
  validationTel: 'Ievadiet derīgu tālruņa numuru.',
  validationPattern: 'Ievadiet pareizu vērtību.',
  validationValidate: 'Ievadiet pareizu vērtību.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'augšējā mala',
  bottom: 'apakšējā mala',
  start: 'sākuma mala',
  end: 'beigu mala',
  topStart: 'augšējais sākuma stūris',
  topEnd: 'augšējais beigu stūris',
  bottomStart: 'apakšējais sākuma stūris',
  bottomEnd: 'apakšējais beigu stūris',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Aizvērt',
  moved: (position: { readonly x: number; readonly y: number }): string => `Jaunā pozīcija: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Jaunais izmērs: ${size.width} × ${size.height}`,
  resize: 'Mainīt izmērus',
  resizeEdge: (edge: string): string => `Mainīt izmērus (${EDGES[edge] ?? edge})`,
});

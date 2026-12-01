// Upper Sorbian text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Tute polo je trěbne.',
  validationMin: 'Zapodajće hódnotu, kotraž je wjetša hač abo runja {0}.',
  validationMax: 'Zapodajće hódnotu, kotraž je mjeńša hač abo runja {0}.',
  validationRange: 'Zapodajće hódnotu mjez {0} a {1}.',
  validationMinLength: {
    one: 'Zapodajće znajmjeńša {0} znamješko.',
    two: 'Zapodajće znajmjeńša {0} znamješce.',
    few: 'Zapodajće znajmjeńša {0} znamješka.',
    other: 'Zapodajće znajmjeńša {0} znamješkow.',
  },
  validationMaxLength: {
    one: 'Zapodajće maksimalnje {0} znamješko.',
    two: 'Zapodajće maksimalnje {0} znamješce.',
    few: 'Zapodajće maksimalnje {0} znamješka.',
    other: 'Zapodajće maksimalnje {0} znamješkow.',
  },
  validationRangeLength: {
    one: 'Zapodajće wot {0} do {1} znamješka.',
    two: 'Zapodajće wot {0} do {1} znamješkow.',
    few: 'Zapodajće wot {0} do {1} znamješkow.',
    other: 'Zapodajće wot {0} do {1} znamješkow.',
  },
  validationNumber: 'Zapodajće płaćiwu ličbu.',
  validationDigits: 'Zapodajće jenož cyfry.',
  validationEmail: 'Zapodajće płaćiwu e-mejlowu adresu.',
  validationUrl: 'Zapodajće płaćiwy URL.',
  validationDate: 'Zapodajće płaćiwy datum.',
  validationDateIso: 'Zapodajće płaćiwy datum (ISO).',
  validationCreditcard: 'Zapodajće płaćiwe čisło kreditneje karty.',
  validationTel: 'Zapodajće płaćiwe telefonowe čisło.',
  validationPattern: 'Zapodajće korektnu hódnotu.',
  validationValidate: 'Zapodajće korektnu hódnotu.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'horjeka',
  bottom: 'deleka',
  start: 'nalěwo',
  end: 'naprawo',
  topStart: 'horjeka nalěwo',
  topEnd: 'horjeka naprawo',
  bottomStart: 'deleka nalěwo',
  bottomEnd: 'deleka naprawo',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Začinić',
  moved: (position: { readonly x: number; readonly y: number }): string => `Nowa pozicija: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Nowa wulkosć: ${size.width} × ${size.height}`,
  resize: 'Wulkosć změnić',
  resizeEdge: (edge: string): string => `Wulkosć změnić (${EDGES[edge] ?? edge})`,
});

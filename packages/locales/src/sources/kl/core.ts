// Greenlandic (Kalaallisut) text of the @salmonui/core families. Counts
// follow the noun ("naqinnerit 5"), so no suffix follows a placeholder.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Immersugassaq una immersortariaqarpoq.',
  validationMin: 'Naleq allaguk, minnerpaamik {0}.',
  validationMax: 'Naleq allaguk, annerpaamik {0}.',
  validationRange: 'Naleq allaguk, minnerpaamik {0} annerpaamillu {1}.',
  validationMinLength: { one: 'Minnerpaamik naqinneq {0} allaguk.', other: 'Minnerpaamik naqinnerit {0} allakkit.' },
  validationMaxLength: { one: 'Annerpaamik naqinneq {0} allaguk.', other: 'Annerpaamik naqinnerit {0} allakkit.' },
  validationRangeLength: { one: 'Naqinnerit amerlassusissaat: {0} – {1}.', other: 'Naqinnerit amerlassusissaat: {0} – {1}.' },
  validationNumber: 'Kisitsit atorsinnaasoq allaguk.',
  validationDigits: 'Kisitsisinnaat allakkit.',
  validationEmail: 'E-mailip najugaa atorsinnaasoq allaguk.',
  validationUrl: 'URL atorsinnaasoq allaguk.',
  validationDate: 'Ulloq atorsinnaasoq allaguk.',
  validationDateIso: 'Ulloq atorsinnaasoq allaguk (ISO).',
  validationCreditcard: 'Kreditkortip normua atorsinnaasoq allaguk.',
  validationTel: 'Oqarasuaatip normua atorsinnaasoq allaguk.',
  validationPattern: 'Naleq eqqortoq allaguk.',
  validationValidate: 'Naleq eqqortoq allaguk.',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'qulleq',
  bottom: 'alleq',
  start: 'saamerleq',
  end: 'talerperleq',
  topStart: 'qulleq saamerleq',
  topEnd: 'qulleq talerperleq',
  bottomStart: 'alleq saamerleq',
  bottomEnd: 'alleq talerperleq',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Matuguk',
  moved: (position: { readonly x: number; readonly y: number }): string => `Nuunneqarpoq: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Angissusia nutaaq: ${size.width} × ${size.height}`,
  resize: 'Angissusia allanngortiguk',
  resizeEdge: (edge: string): string => `Angissusia allanngortiguk (${EDGES[edge] ?? edge})`,
});

// Fula (Latin) text of the @salmonui/core families. The plural form "one"
// covers 0 and 1, so it keeps the number.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Ko doole windude e nokku oo.',
  validationMin: 'Tiiɗno naatnu limre fotnde e {0} walla ɓurnde ɗum.',
  validationMax: 'Tiiɗno naatnu limre fotnde e {0} walla famɗunde ɗum.',
  validationRange: 'Tiiɗno naatnu limre hakkunde {0} e {1}.',
  validationMinLength: { one: 'Tiiɗno naatnu {0} alkulal, ko famɗi fof.', other: 'Tiiɗno naatnu {0} alkule, ko famɗi fof.' },
  validationMaxLength: { one: 'Tiiɗno wata ɓur {0} alkulal.', other: 'Tiiɗno wata ɓur {0} alkule.' },
  validationRangeLength: { one: 'Tiiɗno naatnu hakkunde {0} e {1} alkulal.', other: 'Tiiɗno naatnu hakkunde {0} e {1} alkule.' },
  validationNumber: 'Tiiɗno naatnu limre potnde.',
  validationDigits: 'Tiiɗno naatnu limooje tan.',
  validationEmail: 'Tiiɗno naatnu ñiiɓirde imeel potnde.',
  validationUrl: 'Tiiɗno naatnu URL potɗo.',
  validationDate: 'Tiiɗno naatnu ñalawma potɗo.',
  validationDateIso: 'Tiiɗno naatnu ñalawma potɗo (ISO).',
  validationCreditcard: 'Tiiɗno naatnu limre kartal ñamaande potnde.',
  validationTel: 'Tiiɗno naatnu limre telefon potnde.',
  validationPattern: 'Tiiɗno naatnu foondu potndu.',
  validationValidate: 'Tiiɗno naatnu foondu potndu.',
});

// The edges and corners a dialog is resized from: start is on the left and
// end on the right (left-to-right script).
const EDGES: Readonly<Record<string, string>> = {
  top: 'dow',
  bottom: 'les',
  start: 'nano',
  end: 'ñaamo',
  topStart: 'dow nano',
  topEnd: 'dow ñaamo',
  bottomStart: 'les nano',
  bottomEnd: 'les ñaamo',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Uddu',
  moved: (position: { readonly x: number; readonly y: number }): string => `Yahraama e ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Ɓetol waylaama: ${size.width} × ${size.height}`,
  resize: 'Waylu ɓetol',
  resizeEdge: (edge: string): string => `Waylu ɓetol (${EDGES[edge] ?? edge})`,
});

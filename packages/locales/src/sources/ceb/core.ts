// Cebuano text of the @salmonui/core families. The Data Grid and the Query
// Builder repeat the same messages.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Gikinahanglan kini nga natad.',
  validationMin: 'Palihug pagsulod og bili nga labaw o parehas sa {0}.',
  validationMax: 'Palihug pagsulod og bili nga ubos o parehas sa {0}.',
  validationRange: 'Palihug pagsulod og bili tali sa {0} ug {1}.',
  validationMinLength: 'Palihug pagsulod og labing menos {0} ka karakter.',
  validationMaxLength: 'Palihug pagsulod og dili molapas sa {0} ka karakter.',
  validationRangeLength: 'Palihug pagsulod og bili nga {0} hangtod {1} ka karakter ang gitas-on.',
  validationNumber: 'Palihug pagsulod og balido nga numero.',
  validationDigits: 'Palihug pagsulod og mga digit lamang.',
  validationEmail: 'Palihug pagsulod og balido nga email address.',
  validationUrl: 'Palihug pagsulod og balido nga URL.',
  validationDate: 'Palihug pagsulod og balido nga petsa.',
  validationDateIso: 'Palihug pagsulod og balido nga petsa (ISO).',
  validationCreditcard: 'Palihug pagsulod og balido nga numero sa credit card.',
  validationTel: 'Palihug pagsulod og balido nga numero sa telepono.',
  validationPattern: 'Palihug pagsulod og hustong bili.',
  validationValidate: 'Palihug pagsulod og hustong bili.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'ibabaw',
  bottom: 'ubos',
  start: 'sinugdanan',
  end: 'kataposan',
  topStart: 'ibabaw, sinugdanan',
  topEnd: 'ibabaw, kataposan',
  bottomStart: 'ubos, sinugdanan',
  bottomEnd: 'ubos, kataposan',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Isira',
  moved: (position: { readonly x: number; readonly y: number }): string => `Gibalhin sa ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Giusab ang gidak-on ngadto sa ${size.width} × ${size.height}`,
  resize: 'Usba ang gidak-on',
  resizeEdge: (edge: string): string => `Usba ang gidak-on (${EDGES[edge] ?? edge})`,
});

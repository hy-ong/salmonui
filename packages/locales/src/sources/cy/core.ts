// Welsh text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

// The Data Grid and the Query Builder repeat the same messages. "nod"
// (character) does not mutate, so the lengths need no plural forms.
export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Mae angen llenwi’r maes hwn.',
  validationMin: 'Rhowch werth sy’n hafal i {0} neu’n fwy.',
  validationMax: 'Rhowch werth sy’n hafal i {0} neu’n llai.',
  validationRange: 'Rhowch werth o {0} i {1}.',
  validationMinLength: 'Rhowch o leiaf {0} nod.',
  validationMaxLength: 'Rhowch uchafswm o {0} nod.',
  validationRangeLength: 'Rhowch werth o {0} i {1} nod o hyd.',
  validationNumber: 'Rhowch rif dilys.',
  validationDigits: 'Rhowch ddigidau yn unig.',
  validationEmail: 'Rhowch gyfeiriad e-bost dilys.',
  validationUrl: 'Rhowch URL dilys.',
  validationDate: 'Rhowch ddyddiad dilys.',
  validationDateIso: 'Rhowch ddyddiad dilys (ISO).',
  validationCreditcard: 'Rhowch rif cerdyn credyd dilys.',
  validationTel: 'Rhowch rif ffôn dilys.',
  validationPattern: 'Rhowch werth cywir.',
  validationValidate: 'Rhowch werth cywir.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'brig',
  bottom: 'gwaelod',
  start: 'dechrau',
  end: 'diwedd',
  topStart: 'brig, dechrau',
  topEnd: 'brig, diwedd',
  bottomStart: 'gwaelod, dechrau',
  bottomEnd: 'gwaelod, diwedd',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Cau',
  moved: (position: { readonly x: number; readonly y: number }): string => `Safle newydd: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Maint newydd: ${size.width} × ${size.height}`,
  resize: 'Newid maint',
  resizeEdge: (edge: string): string => `Newid maint (${EDGES[edge] ?? edge})`,
});

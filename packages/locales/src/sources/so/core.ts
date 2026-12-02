// Somali text of the @salmonui/core families. "Xaraf" keeps one form after
// every number.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Goobtan waa in la buuxiyaa.',
  validationMin: 'Fadlan geli qiime ah {0} ama ka weyn.',
  validationMax: 'Fadlan geli qiime ah {0} ama ka yar.',
  validationRange: 'Fadlan geli qiime u dhexeeya {0} iyo {1}.',
  validationMinLength: 'Fadlan geli ugu yaraan {0} xaraf.',
  validationMaxLength: 'Fadlan geli ugu badnaan {0} xaraf.',
  validationRangeLength: 'Fadlan geli qiime dhererkiisu u dhexeeyo {0} iyo {1} xaraf.',
  validationNumber: 'Fadlan geli tiro sax ah.',
  validationDigits: 'Fadlan geli lambarro oo keliya.',
  validationEmail: 'Fadlan geli cinwaan iimayl oo sax ah.',
  validationUrl: 'Fadlan geli URL sax ah.',
  validationDate: 'Fadlan geli taariikh sax ah.',
  validationDateIso: 'Fadlan geli taariikh sax ah (ISO).',
  validationCreditcard: 'Fadlan geli lambar kaarka deynta oo sax ah.',
  validationTel: 'Fadlan geli lambar taleefan oo sax ah.',
  validationPattern: 'Fadlan geli qiime sax ah.',
  validationValidate: 'Fadlan geli qiime sax ah.',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'kor',
  bottom: 'hoos',
  start: 'bidix',
  end: 'midig',
  topStart: 'kor bidix',
  topEnd: 'kor midig',
  bottomStart: 'hoos bidix',
  bottomEnd: 'hoos midig',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Xir',
  moved: (position: { readonly x: number; readonly y: number }): string => `Booska cusub: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Cabbirka cusub: ${size.width} × ${size.height}`,
  resize: 'Cabbirka beddel',
  resizeEdge: (edge: string): string => `Cabbirka beddel (${EDGES[edge] ?? edge})`,
});

// Konkani (Devanagari) text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'वयली देग',
  bottom: 'सकयली देग',
  start: 'दावी देग',
  end: 'उजवी देग',
  topStart: 'वयलो दावो कोनसो',
  topEnd: 'वयलो उजवो कोनसो',
  bottomStart: 'सकयलो दावो कोनसो',
  bottomEnd: 'सकयलो उजवो कोनसो',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'हें क्षेत्र भरूंक जाय.',
  validationMin: '{0} वा ताचे परस चड मोल बरयात.',
  validationMax: '{0} वा ताचे परस उणें मोल बरयात.',
  validationRange: '{0} आनी {1} हांचे मदलें मोल बरयात.',
  validationMinLength: { one: 'उण्यांत उणें {0} अक्षर बरयात.', other: 'उण्यांत उणीं {0} अक्षरां बरयात.' },
  validationMaxLength: { one: 'चडांत चड {0} अक्षर बरयात.', other: 'चडांत चड {0} अक्षरां बरयात.' },
  validationRangeLength: 'अक्षरांची संख्या {0} आनी {1} हांचे मदीं आसूंक जाय.',
  validationNumber: 'वैध संख्या बरयात.',
  validationDigits: 'फकत आंकडे बरयात.',
  validationEmail: 'वैध ईमेल नामो बरयात.',
  validationUrl: 'वैध URL बरयात.',
  validationDate: 'वैध तारीख बरयात.',
  validationDateIso: 'वैध तारीख (ISO) बरयात.',
  validationCreditcard: 'वैध क्रेडिट कार्ड क्रमांक बरयात.',
  validationTel: 'वैध फोन क्रमांक बरयात.',
  validationPattern: 'योग्य मोल बरयात.',
  validationValidate: 'योग्य मोल बरयात.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'बंद करात',
  moved: (position: { readonly x: number; readonly y: number }): string => `नवी सुवात: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `नवो आकार: ${size.width} × ${size.height}`,
  resize: 'आकार बदलात',
  resizeEdge: (edge: string): string => `आकार बदलात (${EDGES[edge] ?? edge})`,
});

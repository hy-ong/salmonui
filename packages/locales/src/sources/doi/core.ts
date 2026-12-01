// Dogri text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'उप्परला कनारा',
  bottom: 'थल्ला कनारा',
  start: 'खब्बा कनारा',
  end: 'सज्जा कनारा',
  topStart: 'उप्परला खब्बा कोना',
  topEnd: 'उप्परला सज्जा कोना',
  bottomStart: 'थल्ला खब्बा कोना',
  bottomEnd: 'थल्ला सज्जा कोना',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'एह् फील्ड लाजमी ऐ।',
  validationMin: 'किरपा करियै {0} जां उस शा बद्ध मुल्ल दर्ज करो।',
  validationMax: 'किरपा करियै {0} जां उस शा घट्ट मुल्ल दर्ज करो।',
  validationRange: 'किरपा करियै {0} ते {1} दे बिच्च दा मुल्ल दर्ज करो।',
  validationMinLength: 'किरपा करियै घट्टोघट्ट {0} अक्खर दर्ज करो।',
  validationMaxLength: 'किरपा करियै बद्धोबद्ध {0} अक्खर दर्ज करो।',
  validationRangeLength: 'किरपा करियै ऐसा मुल्ल दर्ज करो जिसदी लंबाई {0} थमां {1} अक्खर होऐ।',
  validationNumber: 'किरपा करियै सेही नंबर दर्ज करो।',
  validationDigits: 'किरपा करियै सिर्फ अंक दर्ज करो।',
  validationEmail: 'किरपा करियै सेही ईमेल पता दर्ज करो।',
  validationUrl: 'किरपा करियै सेही URL दर्ज करो।',
  validationDate: 'किरपा करियै सेही तरीक दर्ज करो।',
  validationDateIso: 'किरपा करियै सेही तरीक (ISO) दर्ज करो।',
  validationCreditcard: 'किरपा करियै सेही क्रेडिट कार्ड नंबर दर्ज करो।',
  validationTel: 'किरपा करियै सेही फोन नंबर दर्ज करो।',
  validationPattern: 'किरपा करियै सेही मुल्ल दर्ज करो।',
  validationValidate: 'किरपा करियै सेही मुल्ल दर्ज करो।',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'बंद करो',
  moved: (position: { readonly x: number; readonly y: number }): string => `नमीं थाह्र: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `नमां आकार: ${size.width} × ${size.height}`,
  resize: 'आकार बदलो',
  resizeEdge: (edge: string): string => `आकार बदलो (${EDGES[edge] ?? edge})`,
});

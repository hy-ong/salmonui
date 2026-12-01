// Sindhi (Devanagari script) text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'हीउ फ़ील्डु ज़रूरी आहे.',
  validationMin: 'अहिड़ो क़दुरु लिखो जेको {0} या उन खां वधीक हुजे.',
  validationMax: 'अहिड़ो क़दुरु लिखो जेको {0} या उन खां घटि हुजे.',
  validationRange: '{0} खां {1} ताईं क़दुरु लिखो.',
  validationMinLength: 'घटि में घटि {0} अखर लिखो.',
  validationMaxLength: 'वधि में वधि {0} अखर लिखो.',
  validationRangeLength: 'अखरनि जो तादादु {0} खां {1} ताईं हुअणु घुरिजे.',
  validationNumber: 'सही अददु लिखो.',
  validationDigits: 'रुॻो अंग लिखो.',
  validationEmail: 'सही ई-मेल पतो लिखो.',
  validationUrl: 'सही URL लिखो.',
  validationDate: 'सही तारीख़ लिखो.',
  validationDateIso: 'सही तारीख़ (ISO) लिखो.',
  validationCreditcard: 'क्रेडिट कार्ड जो सही नंबरु लिखो.',
  validationTel: 'सही फ़ोन नंबरु लिखो.',
  validationPattern: 'सही क़दुरु लिखो.',
  validationValidate: 'सही क़दुरु लिखो.',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'मथियों किनारो',
  bottom: 'हेठियों किनारो',
  start: 'खाॿो किनारो',
  end: 'सॼो किनारो',
  topStart: 'मथीं खाॿी कुंड',
  topEnd: 'मथीं सॼी कुंड',
  bottomStart: 'हेठीं खाॿी कुंड',
  bottomEnd: 'हेठीं सॼी कुंड',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'बंद करियो',
  moved: (position: { readonly x: number; readonly y: number }): string => `नईं जाइ: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `नईं साइज़: ${size.width} × ${size.height}`,
  resize: 'साइज़ तब्दील करियो',
  resizeEdge: (edge: string): string => `साइज़ तब्दील करियो (${EDGES[edge] ?? edge})`,
});

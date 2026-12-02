// Kangri text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

// Names of the dialog edges in the resize handle label.
const EDGES: Readonly<Record<string, string>> = {
  top: 'उप्पर',
  bottom: 'थल्ले',
  start: 'शुरू',
  end: 'अंत',
  topStart: 'उप्पर, शुरू',
  topEnd: 'उप्पर, अंत',
  bottomStart: 'थल्ले, शुरू',
  bottomEnd: 'थल्ले, अंत',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'एह खाना भरना जरूरी है।',
  validationMin: 'मुल्ल भरा (घट्टो-घट्ट {0})।',
  validationMax: 'मुल्ल भरा (बद्धो-बद्ध {0})।',
  validationRange: 'मुल्ल भरा (घट्टो-घट्ट {0}, बद्धो-बद्ध {1})।',
  validationMinLength: { other: 'घट्टो-घट्ट {0} अक्खर भरा।' },
  validationMaxLength: { other: 'बद्धो-बद्ध {0} अक्खर भरा।' },
  validationRangeLength: { other: 'मुल्ल दी लंबाई {0}–{1} अक्खर होणी चाहिदी।' },
  validationNumber: 'सही नंबर भरा।',
  validationDigits: 'सिर्फ अंक भरा।',
  validationEmail: 'सही ईमेल पता भरा।',
  validationUrl: 'सही URL भरा।',
  validationDate: 'सही तरीक भरा।',
  validationDateIso: 'सही तरीक (ISO) भरा।',
  validationCreditcard: 'सही क्रेडिट कार्ड नंबर भरा।',
  validationTel: 'सही फोन नंबर भरा।',
  validationPattern: 'ठीक मुल्ल भरा।',
  validationValidate: 'ठीक मुल्ल भरा।',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'बंद करा',
  moved: (position: { readonly x: number; readonly y: number }): string => `नौईं जगह: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `नौआं साइज़: ${size.width} × ${size.height}`,
  resize: 'साइज़ बदला',
  resizeEdge: (edge: string): string => `साइज़ बदला (${EDGES[edge] ?? edge})`,
});

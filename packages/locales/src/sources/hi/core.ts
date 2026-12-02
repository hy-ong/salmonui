// Hindi text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

const EDGES: Readonly<Record<string, string>> = {
  top: 'ऊपर',
  bottom: 'नीचे',
  start: 'शुरुआत',
  end: 'अंत',
  topStart: 'ऊपर, शुरुआत की ओर',
  topEnd: 'ऊपर, अंत की ओर',
  bottomStart: 'नीचे, शुरुआत की ओर',
  bottomEnd: 'नीचे, अंत की ओर',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'यह फ़ील्ड ज़रूरी है।',
  validationMin: '{0} या उससे बड़ा मान दर्ज करें।',
  validationMax: '{0} या उससे छोटा मान दर्ज करें।',
  validationRange: '{0} और {1} के बीच का मान दर्ज करें।',
  validationMinLength: 'कम से कम {0} वर्ण दर्ज करें।',
  validationMaxLength: 'ज़्यादा से ज़्यादा {0} वर्ण दर्ज करें।',
  validationRangeLength: 'ऐसा मान दर्ज करें जिसकी लंबाई {0} से {1} वर्ण हो।',
  validationNumber: 'मान्य संख्या दर्ज करें।',
  validationDigits: 'केवल अंक दर्ज करें।',
  validationEmail: 'मान्य ईमेल पता दर्ज करें।',
  validationUrl: 'मान्य URL दर्ज करें।',
  validationDate: 'मान्य तारीख दर्ज करें।',
  validationDateIso: 'मान्य तारीख (ISO) दर्ज करें।',
  validationCreditcard: 'मान्य क्रेडिट कार्ड नंबर दर्ज करें।',
  validationTel: 'मान्य फ़ोन नंबर दर्ज करें।',
  validationPattern: 'सही मान दर्ज करें।',
  validationValidate: 'सही मान दर्ज करें।',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'बंद करें',
  moved: (position: { readonly x: number; readonly y: number }): string => `नया स्थान: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `नया आकार: ${size.width} × ${size.height}`,
  resize: 'आकार बदलें',
  resizeEdge: (edge: string): string => `आकार बदलें (${EDGES[edge] ?? edge})`,
});

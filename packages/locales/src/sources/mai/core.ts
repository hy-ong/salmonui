// Maithili text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'ई फील्ड आवश्यक अछि।',
  validationMin: 'मान {0} वा ओहिसँ बेसी हेबाक चाही।',
  validationMax: 'मान {0} वा ओहिसँ कम हेबाक चाही।',
  validationRange: 'मान न्यूनतम {0} आ अधिकतम {1} हेबाक चाही।',
  validationMinLength: 'कम सँ कम {0} अक्षर दर्ज करू।',
  validationMaxLength: 'बेसी सँ बेसी {0} अक्षर दर्ज करू।',
  validationRangeLength: 'मानक लम्बाइ न्यूनतम {0} आ अधिकतम {1} अक्षर हेबाक चाही।',
  validationNumber: 'एकटा मान्य संख्या दर्ज करू।',
  validationDigits: 'केवल अंक दर्ज करू।',
  validationEmail: 'एकटा मान्य ईमेल पता दर्ज करू।',
  validationUrl: 'एकटा मान्य URL दर्ज करू।',
  validationDate: 'एकटा मान्य तिथि दर्ज करू।',
  validationDateIso: 'एकटा मान्य तिथि (ISO) दर्ज करू।',
  validationCreditcard: 'एकटा मान्य क्रेडिट कार्ड नम्बर दर्ज करू।',
  validationTel: 'एकटा मान्य फोन नम्बर दर्ज करू।',
  validationPattern: 'सही मान दर्ज करू।',
  validationValidate: 'सही मान दर्ज करू।',
});

// The edges and corners a dialog is resized from.
const EDGES: Readonly<Record<string, string>> = {
  top: 'ऊपर',
  bottom: 'नीचाँ',
  start: 'आरम्भ',
  end: 'अन्त',
  topStart: 'ऊपर, आरम्भ',
  topEnd: 'ऊपर, अन्त',
  bottomStart: 'नीचाँ, आरम्भ',
  bottomEnd: 'नीचाँ, अन्त',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'बन्न करू',
  moved: (position: { readonly x: number; readonly y: number }): string => `नव स्थान: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `नव आकार: ${size.width} × ${size.height}`,
  resize: 'आकार बदलू',
  resizeEdge: (edge: string): string => `आकार बदलू (${EDGES[edge] ?? edge})`,
});

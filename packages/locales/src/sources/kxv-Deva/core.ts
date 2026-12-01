// Kuvi (Devanagari script) text of the @salmonui/core families.
// Transcribed word by word from the Latin-script kxv pack.
import type { LocalePack } from '../../locale-pack.js';

// "start" and "end" are logical edges: Kuvi in Devanagari script is left to right.
const EDGES: Readonly<Record<string, string>> = {
  top: 'उपर धार',
  bottom: 'तल धार',
  start: 'बाम धार',
  end: 'डाहान धार',
  topStart: 'उपर बाम कोण',
  topEnd: 'उपर डाहान कोण',
  bottomStart: 'तल बाम कोण',
  bottomEnd: 'तल डाहान कोण',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'ई क्षेत्रा जरुरी.',
  validationMin: 'दयाकरि मुल्या लेखा किमु: न्युंतम {0}.',
  validationMax: 'दयाकरि मुल्या लेखा किमु: अधिकतम {0}.',
  validationRange: 'दयाकरि मुल्या लेखा किमु: {0} – {1}.',
  validationMinLength: 'दयाकरि न्युंतम {0} अख्यर लेखा किमु.',
  validationMaxLength: 'दयाकरि अधिकतम {0} अख्यर लेखा किमु.',
  validationRangeLength: 'दयाकरि {0} – {1} अख्यर लेखा किमु.',
  validationNumber: 'दयाकरि सठिक संख्या लेखा किमु.',
  validationDigits: 'दयाकरि केबल अंक लेखा किमु.',
  validationEmail: 'दयाकरि सठिक इमेल ठिकना लेखा किमु.',
  validationUrl: 'दयाकरि सठिक URL लेखा किमु.',
  validationDate: 'दयाकरि सठिक तारिख लेखा किमु.',
  validationDateIso: 'दयाकरि सठिक तारिख (ISO) लेखा किमु.',
  validationCreditcard: 'दयाकरि सठिक क्रेडिट कार्ड संख्या लेखा किमु.',
  validationTel: 'दयाकरि सठिक फोन संख्या लेखा किमु.',
  validationPattern: 'दयाकरि सठिक मुल्या लेखा किमु.',
  validationValidate: 'दयाकरि सठिक मुल्या लेखा किमु.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'बंद किमु',
  moved: (position: { readonly x: number; readonly y: number }): string => `नुआ स्थान: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `नुआ आकार: ${size.width} × ${size.height}`,
  resize: 'आकार बदल किमु',
  resizeEdge: (edge: string): string => `आकार बदल किमु (${EDGES[edge] ?? edge})`,
});

// Sanskrit text of the @salmonui/core families: the shared form field
// validation messages and the dialog core. Counts read as "अक्षरसंख्या"
// (the number of characters), which fits every number.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'इदं क्षेत्रमनिवार्यम्।',
  validationMin: 'मूल्यम् {0} अथवा ततोऽधिकं भवेत्।',
  validationMax: 'मूल्यम् {0} अथवा ततो न्यूनं भवेत्।',
  validationRange: 'मूल्यम् {0} तथा {1} इत्येतयोर्मध्ये भवेत्।',
  validationMinLength: { other: 'अक्षरसंख्या न्यूनातिन्यूनम् {0} भवेत्।' },
  validationMaxLength: { other: 'अक्षरसंख्या परमम् {0} भवेत्।' },
  validationRangeLength: { other: 'अक्षरसंख्या {0} तथा {1} इत्येतयोर्मध्ये भवेत्।' },
  validationNumber: 'कृपया मान्या संख्या लिख्यताम्।',
  validationDigits: 'कृपया केवलमङ्का लिख्यन्ताम्।',
  validationEmail: 'कृपया मान्य ई-पत्रसङ्केतो लिख्यताम्।',
  validationUrl: 'कृपया मान्यो जालसङ्केतो (URL) लिख्यताम्।',
  validationDate: 'कृपया मान्यो दिनाङ्को लिख्यताम्।',
  validationDateIso: 'कृपया मान्यो दिनाङ्को (ISO) लिख्यताम्।',
  validationCreditcard: 'कृपया मान्या ऋणपत्रिकासंख्या लिख्यताम्।',
  validationTel: 'कृपया मान्या दूरवाणीसंख्या लिख्यताम्।',
  validationPattern: 'कृपया समीचीनं मूल्यं लिख्यताम्।',
  validationValidate: 'कृपया समीचीनं मूल्यं लिख्यताम्।',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'उपरितनः प्रान्तः',
  bottom: 'अधस्तनः प्रान्तः',
  start: 'वामप्रान्तः',
  end: 'दक्षिणप्रान्तः',
  topStart: 'उपरि वामकोणः',
  topEnd: 'उपरि दक्षिणकोणः',
  bottomStart: 'अधो वामकोणः',
  bottomEnd: 'अधो दक्षिणकोणः',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'पिधानम्',
  moved: (position: { readonly x: number; readonly y: number }): string => `नूतनं स्थानम्: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `नूतनाकारः ${size.width} × ${size.height}`,
  resize: 'आकारपरिवर्तनम्',
  resizeEdge: (edge: string): string => `आकारपरिवर्तनम् (${EDGES[edge] ?? edge})`,
});

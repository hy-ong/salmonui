// Marathi text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'हे फील्ड आवश्यक आहे.',
  validationMin: 'कृपया {0} किंवा त्यापेक्षा मोठे मूल्य एंटर करा.',
  validationMax: 'कृपया {0} किंवा त्यापेक्षा लहान मूल्य एंटर करा.',
  validationRange: 'कृपया {0} ते {1} या दरम्यानचे मूल्य एंटर करा.',
  validationMinLength: 'कृपया किमान {0} वर्ण एंटर करा.',
  validationMaxLength: 'कृपया कमाल {0} वर्ण एंटर करा.',
  validationRangeLength: 'कृपया {0} ते {1} वर्ण असलेले मूल्य एंटर करा.',
  validationNumber: 'कृपया वैध संख्या एंटर करा.',
  validationDigits: 'कृपया फक्त अंक एंटर करा.',
  validationEmail: 'कृपया वैध ईमेल पत्ता एंटर करा.',
  validationUrl: 'कृपया वैध URL एंटर करा.',
  validationDate: 'कृपया वैध तारीख एंटर करा.',
  validationDateIso: 'कृपया वैध तारीख (ISO) एंटर करा.',
  validationCreditcard: 'कृपया वैध क्रेडिट कार्ड क्रमांक एंटर करा.',
  validationTel: 'कृपया वैध फोन क्रमांक एंटर करा.',
  validationPattern: 'कृपया योग्य मूल्य एंटर करा.',
  validationValidate: 'कृपया योग्य मूल्य एंटर करा.',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'वरची कड',
  bottom: 'खालची कड',
  start: 'डावी कड',
  end: 'उजवी कड',
  topStart: 'वरचा डावा कोपरा',
  topEnd: 'वरचा उजवा कोपरा',
  bottomStart: 'खालचा डावा कोपरा',
  bottomEnd: 'खालचा उजवा कोपरा',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'बंद करा',
  moved: (position: { readonly x: number; readonly y: number }): string => `नवीन स्थान: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `नवीन आकार: ${size.width} × ${size.height}`,
  resize: 'आकार बदला',
  resizeEdge: (edge: string): string => `आकार बदला (${EDGES[edge] ?? edge})`,
});

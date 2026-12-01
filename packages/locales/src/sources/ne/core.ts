// Nepali text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'यो फिल्ड भर्नु आवश्यक छ।',
  validationMin: 'कृपया अनुमति दिइएको मान प्रविष्ट गर्नुहोस्। न्यूनतम मान: {0}।',
  validationMax: 'कृपया अनुमति दिइएको मान प्रविष्ट गर्नुहोस्। अधिकतम मान: {0}।',
  validationRange: 'कृपया अनुमति दिइएको मान प्रविष्ट गर्नुहोस्। न्यूनतम: {0}, अधिकतम: {1}।',
  validationMinLength: 'कृपया कम्तीमा {0} वर्ण प्रविष्ट गर्नुहोस्।',
  validationMaxLength: 'कृपया बढीमा {0} वर्ण प्रविष्ट गर्नुहोस्।',
  validationRangeLength: 'कृपया कम्तीमा {0} र बढीमा {1} वर्ण प्रविष्ट गर्नुहोस्।',
  validationNumber: 'कृपया मान्य सङ्ख्या प्रविष्ट गर्नुहोस्।',
  validationDigits: 'कृपया अङ्कहरू मात्र प्रविष्ट गर्नुहोस्।',
  validationEmail: 'कृपया मान्य इमेल ठेगाना प्रविष्ट गर्नुहोस्।',
  validationUrl: 'कृपया मान्य URL प्रविष्ट गर्नुहोस्।',
  validationDate: 'कृपया मान्य मिति प्रविष्ट गर्नुहोस्।',
  validationDateIso: 'कृपया मान्य मिति (ISO) प्रविष्ट गर्नुहोस्।',
  validationCreditcard: 'कृपया मान्य क्रेडिट कार्ड नम्बर प्रविष्ट गर्नुहोस्।',
  validationTel: 'कृपया मान्य फोन नम्बर प्रविष्ट गर्नुहोस्।',
  validationPattern: 'कृपया सही मान प्रविष्ट गर्नुहोस्।',
  validationValidate: 'कृपया सही मान प्रविष्ट गर्नुहोस्।',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'माथिल्लो किनारा',
  bottom: 'तल्लो किनारा',
  start: 'बायाँ किनारा',
  end: 'दायाँ किनारा',
  topStart: 'माथिल्लो बायाँ कुना',
  topEnd: 'माथिल्लो दायाँ कुना',
  bottomStart: 'तल्लो बायाँ कुना',
  bottomEnd: 'तल्लो दायाँ कुना',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'बन्द गर्नुहोस्',
  moved: (position: { readonly x: number; readonly y: number }): string => `सारियो, नयाँ स्थान: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `आकार बदलियो: ${size.width} × ${size.height}`,
  resize: 'आकार बदल्नुहोस्',
  resizeEdge: (edge: string): string => `आकार बदल्नुहोस् (${EDGES[edge] ?? edge})`,
});

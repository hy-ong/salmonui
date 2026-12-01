// Kashmiri (Devanagari script) text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'यि फ़ील्ड छु लाज़मी।',
  validationMin: '{0} या तमि खॊतॖ ज़्यादॖ क़ीमत दर्ज करिव।',
  validationMax: '{0} या तमि खॊतॖ कम क़ीमत दर्ज करिव।',
  validationRange: '{0} तॖ {1} दरमियान क़ीमत दर्ज करिव।',
  validationMinLength: { one: 'कम अज़ कम {0} हरफ़ दर्ज करिव।', other: 'कम अज़ कम {0} हरफ़ दर्ज करिव।' },
  validationMaxLength: { one: 'ज़्यादॖ खॊतॖ ज़्यादॖ {0} हरफ़ दर्ज करिव।', other: 'ज़्यादॖ खॊतॖ ज़्यादॖ {0} हरफ़ दर्ज करिव।' },
  validationRangeLength: { one: '{0} तॖ {1} हरफ़ दरमियान क़ीमत दर्ज करिव।', other: '{0} तॖ {1} हरफ़ दरमियान क़ीमत दर्ज करिव।' },
  validationNumber: 'सही नंबर दर्ज करिव।',
  validationDigits: 'सिर्फ़ हिंदसॖ दर्ज करिव।',
  validationEmail: 'सही ई-मेल पतॖ दर्ज करिव।',
  validationUrl: 'सही URL दर्ज करिव।',
  validationDate: 'सही तारीख़ दर्ज करिव।',
  validationDateIso: 'सही तारीख़ (ISO) दर्ज करिव।',
  validationCreditcard: 'सही क्रेडिट कार्ड नंबर दर्ज करिव।',
  validationTel: 'सही फ़ोन नंबर दर्ज करिव।',
  validationPattern: 'सही क़ीमत दर्ज करिव।',
  validationValidate: 'सही क़ीमत दर्ज करिव।',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'प्यठ',
  bottom: 'तल',
  start: 'खोवुर',
  end: 'दॆछुन',
  topStart: 'प्यठ, खोवुर',
  topEnd: 'प्यठ, दॆछुन',
  bottomStart: 'तल, खोवुर',
  bottomEnd: 'तल, दॆछुन',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'बंद करुन',
  moved: (position: { readonly x: number; readonly y: number }): string => `जाय बदलेयि: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `नॊव नाप: ${size.width} × ${size.height}`,
  resize: 'नाप बदलावुन',
  resizeEdge: (edge: string): string => `नाप बदलावुन (${EDGES[edge] ?? edge})`,
});

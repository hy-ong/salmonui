// Khmer text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'ត្រូវបំពេញវាលនេះ។',
  validationMin: 'សូមបញ្ចូលតម្លៃដែលធំជាង ឬស្មើ {0}។',
  validationMax: 'សូមបញ្ចូលតម្លៃដែលតូចជាង ឬស្មើ {0}។',
  validationRange: 'សូមបញ្ចូលតម្លៃពី {0} ដល់ {1}។',
  validationMinLength: 'សូមបញ្ចូលយ៉ាងតិច {0} តួអក្សរ។',
  validationMaxLength: 'សូមបញ្ចូលមិនឱ្យលើសពី {0} តួអក្សរ។',
  validationRangeLength: 'សូមបញ្ចូលពី {0} ដល់ {1} តួអក្សរ។',
  validationNumber: 'សូមបញ្ចូលចំនួនដែលត្រឹមត្រូវ។',
  validationDigits: 'សូមបញ្ចូលតែលេខប៉ុណ្ណោះ។',
  validationEmail: 'សូមបញ្ចូលអាសយដ្ឋានអ៊ីមែលដែលត្រឹមត្រូវ។',
  validationUrl: 'សូមបញ្ចូល URL ដែលត្រឹមត្រូវ។',
  validationDate: 'សូមបញ្ចូលកាលបរិច្ឆេទដែលត្រឹមត្រូវ។',
  validationDateIso: 'សូមបញ្ចូលកាលបរិច្ឆេទដែលត្រឹមត្រូវ (ISO)។',
  validationCreditcard: 'សូមបញ្ចូលលេខប័ណ្ណឥណទានដែលត្រឹមត្រូវ។',
  validationTel: 'សូមបញ្ចូលលេខទូរសព្ទដែលត្រឹមត្រូវ។',
  validationPattern: 'សូមបញ្ចូលតម្លៃដែលត្រឹមត្រូវ។',
  validationValidate: 'សូមបញ្ចូលតម្លៃដែលត្រឹមត្រូវ។',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'គែមលើ',
  bottom: 'គែមក្រោម',
  start: 'គែមឆ្វេង',
  end: 'គែមស្ដាំ',
  topStart: 'ជ្រុងលើខាងឆ្វេង',
  topEnd: 'ជ្រុងលើខាងស្ដាំ',
  bottomStart: 'ជ្រុងក្រោមខាងឆ្វេង',
  bottomEnd: 'ជ្រុងក្រោមខាងស្ដាំ',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'បិទ',
  moved: (position: { readonly x: number; readonly y: number }): string => `បានផ្លាស់ទីទៅ ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `បានប្ដូរទំហំទៅ ${size.width} × ${size.height}`,
  resize: 'ប្ដូរទំហំ',
  resizeEdge: (edge: string): string => `ប្ដូរទំហំ (${EDGES[edge] ?? edge})`,
});

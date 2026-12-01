// Manipuri (Meitei, Bengali script) text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'ফিল্ড অসি মথৌ তাই।',
  validationMin: 'মমল {0} নত্রগা মসিদগী হেনবা ওইগদবনি।',
  validationMax: 'মমল {0} নত্রগা মসিদগী হন্থবা ওইগদবনি।',
  validationRange: 'মমল খ্বাইদগী হন্থবদা {0}, খ্বাইদগী হেনবদা {1} ওইগদবনি।',
  validationMinLength: 'খ্বাইদগী হন্থবদা ময়েক {0} ইবিয়ু।',
  validationMaxLength: 'খ্বাইদগী হেনবদা ময়েক {0} ইবিয়ু।',
  validationRangeLength: 'মমলগী শাংবা খ্বাইদগী হন্থবদা ময়েক {0}, খ্বাইদগী হেনবদা ময়েক {1} ওইগদবনি।',
  validationNumber: 'অচুম্বা মশিং অমা ইবিয়ু।',
  validationDigits: 'মশিং খক্তমক ইবিয়ু।',
  validationEmail: 'অচুম্বা ইমেইল এড্রেস অমা ইবিয়ু।',
  validationUrl: 'অচুম্বা URL অমা ইবিয়ু।',
  validationDate: 'অচুম্বা তারিখ অমা ইবিয়ু।',
  validationDateIso: 'অচুম্বা তারিখ (ISO) অমা ইবিয়ু।',
  validationCreditcard: 'অচুম্বা ক্রেডিট কার্ড নম্বর অমা ইবিয়ু।',
  validationTel: 'অচুম্বা ফোন নম্বর অমা ইবিয়ু।',
  validationPattern: 'অচুম্বা মমল অমা ইবিয়ু।',
  validationValidate: 'অচুম্বা মমল অমা ইবিয়ু।',
});

// The edges and corners a dialog is resized from.
const EDGES: Readonly<Record<string, string>> = {
  top: 'মথক',
  bottom: 'মখা',
  start: 'হৌরকফম',
  end: 'লোইশিনফম',
  topStart: 'মথক, হৌরকফম',
  topEnd: 'মথক, লোইশিনফম',
  bottomStart: 'মখা, হৌরকফম',
  bottomEnd: 'মখা, লোইশিনফম',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'থিংজিনবা',
  moved: (position: { readonly x: number; readonly y: number }): string => `অনৌবা মফম: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `অনৌবা চাং: ${size.width} × ${size.height}`,
  resize: 'চাং হোংদোকপা',
  resizeEdge: (edge: string): string => `চাং হোংদোকপা (${EDGES[edge] ?? edge})`,
});

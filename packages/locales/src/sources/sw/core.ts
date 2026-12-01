// Swahili text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Sehemu hii inahitajika.',
  validationMin: 'Tafadhali weka thamani iliyo kubwa kuliko au sawa na {0}.',
  validationMax: 'Tafadhali weka thamani iliyo ndogo kuliko au sawa na {0}.',
  validationRange: 'Tafadhali weka thamani iliyo kati ya {0} na {1}.',
  validationMinLength: 'Tafadhali weka angalau herufi {0}.',
  validationMaxLength: 'Tafadhali weka herufi zisizozidi {0}.',
  validationRangeLength: 'Tafadhali weka thamani yenye urefu wa herufi kati ya {0} na {1}.',
  validationNumber: 'Tafadhali weka nambari sahihi.',
  validationDigits: 'Tafadhali weka tarakimu pekee.',
  validationEmail: 'Tafadhali weka anwani sahihi ya barua pepe.',
  validationUrl: 'Tafadhali weka URL sahihi.',
  validationDate: 'Tafadhali weka tarehe sahihi.',
  validationDateIso: 'Tafadhali weka tarehe sahihi (ISO).',
  validationCreditcard: 'Tafadhali weka nambari sahihi ya kadi ya mkopo.',
  validationTel: 'Tafadhali weka nambari sahihi ya simu.',
  validationPattern: 'Tafadhali weka thamani sahihi.',
  validationValidate: 'Tafadhali weka thamani sahihi.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'juu',
  bottom: 'chini',
  start: 'mwanzo',
  end: 'mwisho',
  topStart: 'juu, mwanzo',
  topEnd: 'juu, mwisho',
  bottomStart: 'chini, mwanzo',
  bottomEnd: 'chini, mwisho',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Funga',
  moved: (position: { readonly x: number; readonly y: number }): string => `Mahali papya: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Ukubwa mpya: ${size.width} kwa ${size.height}`,
  resize: 'Badilisha ukubwa',
  resizeEdge: (edge: string): string => `Badilisha ukubwa (${EDGES[edge] ?? edge})`,
});

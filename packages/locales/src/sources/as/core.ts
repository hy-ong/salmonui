// Assamese text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'এই ক্ষেত্ৰখন পূৰণ কৰাটো বাধ্যতামূলক।',
  validationMin: 'অনুগ্ৰহ কৰি {0} বা তাতকৈ ডাঙৰ মান দিয়ক।',
  validationMax: 'অনুগ্ৰহ কৰি {0} বা তাতকৈ সৰু মান দিয়ক।',
  validationRange: 'অনুগ্ৰহ কৰি {0}ৰ পৰা {1}ৰ ভিতৰৰ মান দিয়ক।',
  validationMinLength: 'অনুগ্ৰহ কৰি অতি কমেও {0}টা বৰ্ণ দিয়ক।',
  validationMaxLength: 'অনুগ্ৰহ কৰি {0}টাতকৈ বেছি বৰ্ণ নিদিব।',
  validationRangeLength: 'অনুগ্ৰহ কৰি {0}ৰ পৰা {1}টা বৰ্ণৰ ভিতৰৰ মান দিয়ক।',
  validationNumber: 'অনুগ্ৰহ কৰি এটা মান্য সংখ্যা দিয়ক।',
  validationDigits: 'অনুগ্ৰহ কৰি কেৱল অংক দিয়ক।',
  validationEmail: 'অনুগ্ৰহ কৰি এটা মান্য ইমেইল ঠিকনা দিয়ক।',
  validationUrl: 'অনুগ্ৰহ কৰি এটা মান্য URL দিয়ক।',
  validationDate: 'অনুগ্ৰহ কৰি এটা মান্য তাৰিখ দিয়ক।',
  validationDateIso: 'অনুগ্ৰহ কৰি এটা মান্য তাৰিখ (ISO) দিয়ক।',
  validationCreditcard: 'অনুগ্ৰহ কৰি এটা মান্য ক্ৰেডিট কাৰ্ডৰ নম্বৰ দিয়ক।',
  validationTel: 'অনুগ্ৰহ কৰি এটা মান্য ফ’ন নম্বৰ দিয়ক।',
  validationPattern: 'অনুগ্ৰহ কৰি এটা শুদ্ধ মান দিয়ক।',
  validationValidate: 'অনুগ্ৰহ কৰি এটা শুদ্ধ মান দিয়ক।',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'ওপৰৰ প্ৰান্ত',
  bottom: 'তলৰ প্ৰান্ত',
  start: 'বাওঁ প্ৰান্ত',
  end: 'সোঁ প্ৰান্ত',
  topStart: 'ওপৰৰ বাওঁ কোণ',
  topEnd: 'ওপৰৰ সোঁ কোণ',
  bottomStart: 'তলৰ বাওঁ কোণ',
  bottomEnd: 'তলৰ সোঁ কোণ',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'বন্ধ কৰক',
  moved: (position: { readonly x: number; readonly y: number }): string => `${position.x}, ${position.y} লৈ স্থানান্তৰ কৰা হ’ল`,
  resized: (size: { readonly width: number; readonly height: number }): string => `আকাৰ সলনি কৰি ${size.width} × ${size.height} কৰা হ’ল`,
  resize: 'আকাৰ সলনি কৰক',
  resizeEdge: (edge: string): string => `আকাৰ সলনি কৰক (${EDGES[edge] ?? edge})`,
});

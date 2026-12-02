// Bengali text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'এই ফিল্ডটি আবশ্যক।',
  validationMin: 'অনুগ্রহ করে {0} বা তার বেশি একটি মান লিখুন।',
  validationMax: 'অনুগ্রহ করে {0} বা তার কম একটি মান লিখুন।',
  validationRange: 'অনুগ্রহ করে {0} থেকে {1} পর্যন্ত একটি মান লিখুন।',
  validationMinLength: 'অনুগ্রহ করে কমপক্ষে {0}টি অক্ষর লিখুন।',
  validationMaxLength: 'অনুগ্রহ করে সর্বোচ্চ {0}টি অক্ষর লিখুন।',
  validationRangeLength: 'অনুগ্রহ করে {0} থেকে {1}টি অক্ষরের একটি মান লিখুন।',
  validationNumber: 'অনুগ্রহ করে একটি সঠিক সংখ্যা লিখুন।',
  validationDigits: 'অনুগ্রহ করে শুধু অঙ্ক লিখুন।',
  validationEmail: 'অনুগ্রহ করে একটি সঠিক ইমেল ঠিকানা লিখুন।',
  validationUrl: 'অনুগ্রহ করে একটি সঠিক URL লিখুন।',
  validationDate: 'অনুগ্রহ করে একটি সঠিক তারিখ লিখুন।',
  validationDateIso: 'অনুগ্রহ করে একটি সঠিক তারিখ (ISO) লিখুন।',
  validationCreditcard: 'অনুগ্রহ করে একটি সঠিক ক্রেডিট কার্ড নম্বর লিখুন।',
  validationTel: 'অনুগ্রহ করে একটি সঠিক ফোন নম্বর লিখুন।',
  validationPattern: 'অনুগ্রহ করে একটি সঠিক মান লিখুন।',
  validationValidate: 'অনুগ্রহ করে একটি সঠিক মান লিখুন।',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'উপরের প্রান্ত',
  bottom: 'নিচের প্রান্ত',
  start: 'বাম প্রান্ত',
  end: 'ডান প্রান্ত',
  topStart: 'উপরের বাম কোণ',
  topEnd: 'উপরের ডান কোণ',
  bottomStart: 'নিচের বাম কোণ',
  bottomEnd: 'নিচের ডান কোণ',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'বন্ধ করুন',
  moved: (position: { readonly x: number; readonly y: number }): string => `নতুন অবস্থান: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `নতুন আকার: ${size.width} × ${size.height}`,
  resize: 'আকার পরিবর্তন করুন',
  resizeEdge: (edge: string): string => `আকার পরিবর্তন করুন (${EDGES[edge] ?? edge})`,
});

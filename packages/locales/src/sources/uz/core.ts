// Uzbek (Latin) text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Bu maydon toʻldirilishi shart.',
  validationMin: 'Qiymat kamida {0} boʻlishi kerak.',
  validationMax: 'Qiymat koʻpi bilan {0} boʻlishi kerak.',
  validationRange: 'Qiymat {0} va {1} oraligʻida boʻlishi kerak.',
  validationMinLength: 'Kamida {0} ta belgi kiriting.',
  validationMaxLength: 'Koʻpi bilan {0} ta belgi kiriting.',
  validationRangeLength: 'Belgilar soni {0} va {1} oraligʻida boʻlishi kerak.',
  validationNumber: 'Toʻgʻri son kiriting.',
  validationDigits: 'Faqat raqamlar kiriting.',
  validationEmail: 'Toʻgʻri elektron pochta manzilini kiriting.',
  validationUrl: 'Toʻgʻri URL kiriting.',
  validationDate: 'Toʻgʻri sana kiriting.',
  validationDateIso: 'Toʻgʻri sana kiriting (ISO).',
  validationCreditcard: 'Toʻgʻri kredit karta raqamini kiriting.',
  validationTel: 'Toʻgʻri telefon raqamini kiriting.',
  validationPattern: 'Toʻgʻri qiymat kiriting.',
  validationValidate: 'Toʻgʻri qiymat kiriting.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'yuqori chet',
  bottom: 'pastki chet',
  start: 'chap chet',
  end: 'oʻng chet',
  topStart: 'yuqori chap burchak',
  topEnd: 'yuqori oʻng burchak',
  bottomStart: 'pastki chap burchak',
  bottomEnd: 'pastki oʻng burchak',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Yopish',
  moved: (position: { readonly x: number; readonly y: number }): string => `Yangi joylashuv: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Yangi oʻlcham: ${size.width} × ${size.height}`,
  resize: 'Oʻlchamini oʻzgartirish',
  // Logical edges named for left-to-right text (`start` is the left edge).
  resizeEdge: (edge: string): string => `Oʻlchamini oʻzgartirish (${EDGES[edge] ?? edge})`,
});

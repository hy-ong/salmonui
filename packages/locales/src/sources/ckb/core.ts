// Central Kurdish (Sorani) text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'ئەم کێڵگەیە پێویستە.',
  validationMin: 'تکایە بەھایەک بنووسە کە گەورەتر یان یەکسان بێت بە {0}.',
  validationMax: 'تکایە بەھایەک بنووسە کە بچووکتر یان یەکسان بێت بە {0}.',
  validationRange: 'تکایە بەھایەک لە نێوان {0} و {1} بنووسە.',
  validationMinLength: 'تکایە لانیکەم {0} پیت بنووسە.',
  validationMaxLength: 'تکایە لە {0} پیت زیاتر مەنووسە.',
  validationRangeLength: 'تکایە بەھایەک بنووسە کە درێژییەکەی لە نێوان {0} و {1} پیت بێت.',
  validationNumber: 'تکایە ژمارەیەکی دروست بنووسە.',
  validationDigits: 'تکایە تەنھا ژمارە بنووسە.',
  validationEmail: 'تکایە ناونیشانێکی ئیمەیڵی دروست بنووسە.',
  validationUrl: 'تکایە URLێکی دروست بنووسە.',
  validationDate: 'تکایە بەروارێکی دروست بنووسە.',
  validationDateIso: 'تکایە بەروارێکی دروست بنووسە (ISO).',
  validationCreditcard: 'تکایە ژمارەی کارتێکی بانکیی دروست بنووسە.',
  validationTel: 'تکایە ژمارە تەلەفۆنێکی دروست بنووسە.',
  validationPattern: 'تکایە بەھایەکی دروست بنووسە.',
  validationValidate: 'تکایە بەھایەکی دروست بنووسە.',
});

// Kurdish is written from right to left: start is the right edge, end the left one.
const EDGES: Readonly<Record<string, string>> = {
  top: 'لێواری سەرەوە',
  bottom: 'لێواری خوارەوە',
  start: 'لێواری ڕاست',
  end: 'لێواری چەپ',
  topStart: 'گۆشەی سەرەوەی ڕاست',
  topEnd: 'گۆشەی سەرەوەی چەپ',
  bottomStart: 'گۆشەی خوارەوەی ڕاست',
  bottomEnd: 'گۆشەی خوارەوەی چەپ',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'داخستن',
  moved: (position: { readonly x: number; readonly y: number }): string => `گوازرایەوە بۆ ${position.x}، ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `قەبارەی نوێ: ${size.width} × ${size.height}`,
  resize: 'گۆڕینی قەبارە',
  resizeEdge: (edge: string): string => `گۆڕینی قەبارە (${EDGES[edge] ?? edge})`,
});

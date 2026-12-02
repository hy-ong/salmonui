// Punjabi (Gurmukhi) text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'ਇਹ ਫ਼ੀਲਡ ਭਰਨਾ ਜ਼ਰੂਰੀ ਹੈ।',
  validationMin: 'ਕਿਰਪਾ ਕਰਕੇ {0} ਜਾਂ ਇਸ ਤੋਂ ਵੱਧ ਮੁੱਲ ਦਰਜ ਕਰੋ।',
  validationMax: 'ਕਿਰਪਾ ਕਰਕੇ {0} ਜਾਂ ਇਸ ਤੋਂ ਘੱਟ ਮੁੱਲ ਦਰਜ ਕਰੋ।',
  validationRange: 'ਕਿਰਪਾ ਕਰਕੇ {0} ਤੋਂ {1} ਤੱਕ ਦਾ ਮੁੱਲ ਦਰਜ ਕਰੋ।',
  validationMinLength: 'ਕਿਰਪਾ ਕਰਕੇ ਘੱਟੋ-ਘੱਟ {0} ਅੱਖਰ ਦਰਜ ਕਰੋ।',
  validationMaxLength: 'ਕਿਰਪਾ ਕਰਕੇ ਵੱਧ ਤੋਂ ਵੱਧ {0} ਅੱਖਰ ਦਰਜ ਕਰੋ।',
  validationRangeLength: 'ਕਿਰਪਾ ਕਰਕੇ {0} ਤੋਂ {1} ਅੱਖਰਾਂ ਤੱਕ ਦਾ ਮੁੱਲ ਦਰਜ ਕਰੋ।',
  validationNumber: 'ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ ਨੰਬਰ ਦਰਜ ਕਰੋ।',
  validationDigits: 'ਕਿਰਪਾ ਕਰਕੇ ਸਿਰਫ਼ ਅੰਕ ਦਰਜ ਕਰੋ।',
  validationEmail: 'ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ ਈਮੇਲ ਪਤਾ ਦਰਜ ਕਰੋ।',
  validationUrl: 'ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ URL ਦਰਜ ਕਰੋ।',
  validationDate: 'ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ ਤਾਰੀਖ ਦਰਜ ਕਰੋ।',
  validationDateIso: 'ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ ਤਾਰੀਖ (ISO) ਦਰਜ ਕਰੋ।',
  validationCreditcard: 'ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ ਕ੍ਰੈਡਿਟ ਕਾਰਡ ਨੰਬਰ ਦਰਜ ਕਰੋ।',
  validationTel: 'ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ ਫ਼ੋਨ ਨੰਬਰ ਦਰਜ ਕਰੋ।',
  validationPattern: 'ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ ਮੁੱਲ ਦਰਜ ਕਰੋ।',
  validationValidate: 'ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ ਮੁੱਲ ਦਰਜ ਕਰੋ।',
});

// `start` and `end` follow the text direction, so they are not left and right.
const EDGES: Readonly<Record<string, string>> = {
  top: 'ਉੱਪਰਲਾ ਕਿਨਾਰਾ',
  bottom: 'ਹੇਠਲਾ ਕਿਨਾਰਾ',
  start: 'ਸ਼ੁਰੂ ਵਾਲਾ ਕਿਨਾਰਾ',
  end: 'ਅੰਤ ਵਾਲਾ ਕਿਨਾਰਾ',
  topStart: 'ਸ਼ੁਰੂ ਵਾਲਾ ਉੱਪਰਲਾ ਕੋਨਾ',
  topEnd: 'ਅੰਤ ਵਾਲਾ ਉੱਪਰਲਾ ਕੋਨਾ',
  bottomStart: 'ਸ਼ੁਰੂ ਵਾਲਾ ਹੇਠਲਾ ਕੋਨਾ',
  bottomEnd: 'ਅੰਤ ਵਾਲਾ ਹੇਠਲਾ ਕੋਨਾ',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'ਬੰਦ ਕਰੋ',
  moved: (position: { readonly x: number; readonly y: number }): string => `ਨਵੀਂ ਸਥਿਤੀ: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `ਨਵਾਂ ਆਕਾਰ: ${size.width} × ${size.height}`,
  resize: 'ਆਕਾਰ ਬਦਲੋ',
  resizeEdge: (edge: string): string => `ਆਕਾਰ ਬਦਲੋ (${EDGES[edge] ?? edge})`,
});

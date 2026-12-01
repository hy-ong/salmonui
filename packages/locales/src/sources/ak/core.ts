// Akan (Twi) text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Ɛsɛ sɛ wohyɛ beaeɛ yi ma.',
  validationMin: 'Yɛsrɛ wo, fa boɔ a ɛyɛ {0} anaa ɛboro saa hyɛ mu.',
  validationMax: 'Yɛsrɛ wo, fa boɔ a ɛyɛ {0} anaa ennuru saa hyɛ mu.',
  validationRange: 'Yɛsrɛ wo, fa boɔ a ɛda {0} ne {1} ntam hyɛ mu.',
  validationMinLength: 'Yɛsrɛ wo, twerɛ atwerɛdeɛ {0} anaa deɛ ɛboro saa.',
  validationMaxLength: 'Yɛsrɛ wo, mma atwerɛdeɛ no mmoro {0}.',
  validationRangeLength: 'Yɛsrɛ wo, ma atwerɛdeɛ no dodoɔ nna {0} ne {1} ntam.',
  validationNumber: 'Yɛsrɛ wo, twerɛ nɔma a ɛfata.',
  validationDigits: 'Yɛsrɛ wo, twerɛ nɔma nko ara.',
  validationEmail: 'Yɛsrɛ wo, twerɛ email adrɛse a ɛfata.',
  validationUrl: 'Yɛsrɛ wo, twerɛ URL a ɛfata.',
  validationDate: 'Yɛsrɛ wo, twerɛ da a ɛfata.',
  validationDateIso: 'Yɛsrɛ wo, twerɛ da a ɛfata (ISO).',
  validationCreditcard: 'Yɛsrɛ wo, twerɛ kredit kaade nɔma a ɛfata.',
  validationTel: 'Yɛsrɛ wo, twerɛ fon nɔma a ɛfata.',
  validationPattern: 'Yɛsrɛ wo, twerɛ deɛ ɛfata.',
  validationValidate: 'Yɛsrɛ wo, twerɛ deɛ ɛfata.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'soro',
  bottom: 'fam',
  start: 'benkum',
  end: 'nifa',
  topStart: 'soro benkum',
  topEnd: 'soro nifa',
  bottomStart: 'fam benkum',
  bottomEnd: 'fam nifa',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'To mu',
  moved: (position: { readonly x: number; readonly y: number }): string => `Wɔde akɔ ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Wɔasesa kɛseɛ no ayɛ no ${size.width} × ${size.height}`,
  resize: 'Sesa kɛseɛ',
  // Logical edges named for left-to-right text (`start` is the left edge).
  resizeEdge: (edge: string): string => `Sesa kɛseɛ (${EDGES[edge] ?? edge})`,
});

// Basaa (Ɓàsàa) text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Hɔma ini i nlama tilba.',
  validationMin: 'Tila ntel i yé {0} tɔlɛ ŋgii.',
  validationMax: 'Tila ntel i yé {0} tɔlɛ isi.',
  validationRange: 'Tila ntel ikēdē {0} ni {1}.',
  validationMinLength: 'Tila bitilga {0} tɔlɛ ŋgandak.',
  validationMaxLength: 'Tila bitilga {0} tɔlɛ ndèk.',
  validationRangeLength: 'Ntel i nlama ba ni bitilga ikēdē {0} ni {1}.',
  validationNumber: 'Tila nɔmba i i yé lam.',
  validationDigits: 'Tila manɔmba ŋgɔ̂ŋ.',
  validationEmail: 'Tila adrɛs i email i i yé lam.',
  validationUrl: 'Tila URL i i yé lam.',
  validationDate: 'Tila kɛl i i yé lam.',
  validationDateIso: 'Tila kɛl i i yé lam (ISO).',
  validationCreditcard: 'Tila nɔmba i kart banki i i yé lam.',
  validationTel: 'Tila nɔmba i hɔŋ i i yé lam.',
  validationPattern: 'Tila ntel i i yé lam.',
  validationValidate: 'Tila ntel i i yé lam.',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'ŋgii',
  bottom: 'isi',
  start: 'lɛ̂ɛ',
  end: 'walɛ',
  topStart: 'ŋgii, lɛ̂ɛ',
  topEnd: 'ŋgii, walɛ',
  bottomStart: 'isi, lɛ̂ɛ',
  bottomEnd: 'isi, walɛ',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Yip',
  moved: (position: { readonly x: number; readonly y: number }): string => `Hɔma i mondo: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Ŋkɛŋi u mondo: ${size.width} × ${size.height}`,
  resize: 'Hɛŋha ŋkɛŋi',
  resizeEdge: (edge: string): string => `Hɛŋha ŋkɛŋi (${EDGES[edge] ?? edge})`,
});

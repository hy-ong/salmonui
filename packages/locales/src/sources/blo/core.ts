// Anii text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Ŋɔn gǝdu ŋgǝɖe.',
  validationMin: 'Ŋɔn ŋkɔnta ŋkǝ ma faa {0} na.',
  validationMax: 'Ŋɔn ŋkɔnta ŋkǝ ma wu {0} na.',
  validationRange: 'Ŋɔn ŋkɔnta: {0} – {1}.',
  validationMinLength: 'Ʊŋɔn kǝ ma faa {0} na.',
  validationMaxLength: 'Ʊŋɔn kǝ ma wu {0} na.',
  validationRangeLength: 'Ʊŋɔn: {0} – {1}.',
  validationNumber: 'Ŋɔn ŋkɔnta afaná.',
  validationDigits: 'Ŋɔn ŋkɔnta 0–9.',
  validationEmail: 'Ŋɔn imɛɛl kagǝdu afaná.',
  validationUrl: 'Ŋɔn URL afaná.',
  validationDate: 'Ŋɔn ʊshilé afaná.',
  validationDateIso: 'Ŋɔn ʊshilé afaná (ISO).',
  validationCreditcard: 'Ŋɔn kaat kagɩtánɩ́ kaŋkɔnta afaná.',
  validationTel: 'Ŋɔn telefɔɔn kaŋkɔnta afaná.',
  validationPattern: 'Ŋɔn ŋkɔnta afaná.',
  validationValidate: 'Ŋɔn ŋkɔnta afaná.',
});

// The edges and corners a dialog is resized from.
const EDGES: Readonly<Record<string, string>> = {
  top: 'gʊsaʊ kabodo',
  bottom: 'gʊsaʊ katɩ',
  start: 'ʊsǝbʊ',
  end: 'gajala',
  topStart: 'gʊsaʊ kabodo, ʊsǝbʊ',
  topEnd: 'gʊsaʊ kabodo, gajala',
  bottomStart: 'gʊsaʊ katɩ, ʊsǝbʊ',
  bottomEnd: 'gʊsaʊ katɩ, gajala',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Rǝŋ',
  moved: (position: { readonly x: number; readonly y: number }): string => `Ba toŋo ka: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Gʊlɔ afɔlɩ: ${size.width} × ${size.height}`,
  resize: 'Fʊba gʊlɔ',
  resizeEdge: (edge: string): string => `Fʊba gʊlɔ (${EDGES[edge] ?? edge})`,
});

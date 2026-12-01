// Filipino text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Kinakailangan ang field na ito.',
  validationMin: 'Maglagay ng value na {0} o mas mataas.',
  validationMax: 'Maglagay ng value na {0} o mas mababa.',
  validationRange: 'Maglagay ng value mula {0} hanggang {1}.',
  validationMinLength: { one: 'Maglagay ng hindi bababa sa {0} character.', other: 'Maglagay ng hindi bababa sa {0} na character.' },
  validationMaxLength: { one: 'Maglagay ng hindi hihigit sa {0} character.', other: 'Maglagay ng hindi hihigit sa {0} na character.' },
  validationRangeLength: { one: 'Maglagay ng value na may haba na {0} hanggang {1} character.', other: 'Maglagay ng value na may haba na {0} hanggang {1} na character.' },
  validationNumber: 'Maglagay ng wastong numero.',
  validationDigits: 'Mga digit lang ang ilagay.',
  validationEmail: 'Maglagay ng wastong email address.',
  validationUrl: 'Maglagay ng wastong URL.',
  validationDate: 'Maglagay ng wastong petsa.',
  validationDateIso: 'Maglagay ng wastong petsa (ISO).',
  validationCreditcard: 'Maglagay ng wastong numero ng credit card.',
  validationTel: 'Maglagay ng wastong numero ng telepono.',
  validationPattern: 'Maglagay ng tamang value.',
  validationValidate: 'Maglagay ng tamang value.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Isara',
  moved: (position: { readonly x: number; readonly y: number }): string => `Inilipat sa ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Binago ang laki sa ${size.width} × ${size.height}`,
  resize: 'Baguhin ang laki',
  resizeEdge: (edge: string): string => `Baguhin ang laki (${EDGES[edge] ?? edge})`,
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'itaas',
  bottom: 'ibaba',
  start: 'kaliwa',
  end: 'kanan',
  topStart: 'kaliwang itaas',
  topEnd: 'kanang itaas',
  bottomStart: 'kaliwang ibaba',
  bottomEnd: 'kanang ibaba',
};

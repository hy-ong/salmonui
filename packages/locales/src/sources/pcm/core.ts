// Nigerian Pidgin text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'You must put sometin for dis field.',
  validationMin: 'Abeg put value wey be {0} or wey pass am.',
  validationMax: 'Abeg put value wey be {0} or wey no reach am.',
  validationRange: 'Abeg put value wey dey between {0} and {1}.',
  validationMinLength: 'Abeg put {0} character or pass dat.',
  validationMaxLength: 'Abeg no put pass {0} character.',
  validationRangeLength: 'Abeg put value wey get from {0} reach {1} character.',
  validationNumber: 'Abeg put number wey correct.',
  validationDigits: 'Na only digit you fit put.',
  validationEmail: 'Abeg put email address wey correct.',
  validationUrl: 'Abeg put URL wey correct.',
  validationDate: 'Abeg put date wey correct.',
  validationDateIso: 'Abeg put date (ISO) wey correct.',
  validationCreditcard: 'Abeg put credit card number wey correct.',
  validationTel: 'Abeg put phone number wey correct.',
  validationPattern: 'Abeg put value wey correct.',
  validationValidate: 'Abeg put value wey correct.',
});

// `start` and `end` follow the text direction, so they are not left and right.
const EDGES: Readonly<Record<string, string>> = {
  top: 'for top',
  bottom: 'for bottom',
  start: 'for where e start',
  end: 'for where e end',
  topStart: 'for top, where e start',
  topEnd: 'for top, where e end',
  bottomStart: 'for bottom, where e start',
  bottomEnd: 'for bottom, where e end',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Close am',
  moved: (position: { readonly x: number; readonly y: number }): string => `E don move go ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Di size don change to ${size.width} by ${size.height}`,
  resize: 'Change di size',
  resizeEdge: (edge: string): string => `Change di size (${EDGES[edge] ?? edge})`,
});

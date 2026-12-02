// Bambara text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Nin yɔrɔ ka kan ka fa.',
  validationMin: 'Aw ye hakɛ sɛbɛn min man dɔgɔ ni {0} ye.',
  validationMax: 'Aw ye hakɛ sɛbɛn min man bon ni {0} ye.',
  validationRange: 'Aw ye hakɛ sɛbɛn {0} ni {1} cɛ.',
  validationMinLength: 'Aw ye sɛbɛnden {0} sɛbɛn walima ka tɛmɛ o kan.',
  validationMaxLength: 'Aw kana tɛmɛ sɛbɛnden {0} kan.',
  validationRangeLength: 'Sɛbɛnden hakɛ ka kan ka kɛ {0} ni {1} cɛ.',
  validationNumber: 'Aw ye jate bɛnnen sɛbɛn.',
  validationDigits: 'Aw ye jatedenw dɔrɔn sɛbɛn.',
  validationEmail: 'Aw ye imeli adiresi bɛnnen sɛbɛn.',
  validationUrl: 'Aw ye URL bɛnnen sɛbɛn.',
  validationDate: 'Aw ye don bɛnnen sɛbɛn.',
  validationDateIso: 'Aw ye don bɛnnen sɛbɛn (ISO).',
  validationCreditcard: 'Aw ye kredi kariti nimɔrɔ bɛnnen sɛbɛn.',
  validationTel: 'Aw ye telefɔni nimɔrɔ bɛnnen sɛbɛn.',
  validationPattern: 'Aw ye hakɛ tilennen sɛbɛn.',
  validationValidate: 'Aw ye hakɛ tilennen sɛbɛn.',
});

// The edges and corners a dialog is resized from.
const EDGES: Readonly<Record<string, string>> = {
  top: 'sanfɛ',
  bottom: 'duguma',
  start: 'daminɛ',
  end: 'laban',
  topStart: 'sanfɛ, daminɛ',
  topEnd: 'sanfɛ, laban',
  bottomStart: 'duguma, daminɛ',
  bottomEnd: 'duguma, laban',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Datugu',
  moved: (position: { readonly x: number; readonly y: number }): string => `A yɔrɔ yɛlɛmana: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `A bonya kura: ${size.width} × ${size.height}`,
  resize: 'Bonya yɛlɛma',
  resizeEdge: (edge: string): string => `Bonya yɛlɛma (${EDGES[edge] ?? edge})`,
});

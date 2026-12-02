// Santali (Ol Chiki) text of the @salmonui/core families: the shared form field
// validation messages and the dialog core. Santali plural categories are one,
// two and other; counted nouns do not change.

import type { LocalePack } from '../../locale-pack.js';

/** Validation messages of every form field; `{0}` / `{1}` are the rule arguments. */
export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'ᱱᱚᱶᱟ ᱯᱷᱤᱞᱰ ᱫᱚ ᱞᱟᱹᱠᱛᱤᱜ ᱠᱟᱱᱟ ᱾',
  validationMin: 'ᱫᱟᱭᱟ ᱠᱟᱛᱮ {0} ᱥᱮ ᱚᱱᱟ ᱠᱷᱚᱱ ᱢᱟᱨᱟᱝ ᱜᱚᱱᱚᱝ ᱟᱫᱮᱨ ᱢᱮ ᱾',
  validationMax: 'ᱫᱟᱭᱟ ᱠᱟᱛᱮ {0} ᱥᱮ ᱚᱱᱟ ᱠᱷᱚᱱ ᱦᱩᱰᱤᱧ ᱜᱚᱱᱚᱝ ᱟᱫᱮᱨ ᱢᱮ ᱾',
  validationRange: 'ᱫᱟᱭᱟ ᱠᱟᱛᱮ {0} ᱟᱨ {1} ᱛᱟᱞᱟ ᱨᱮᱭᱟᱜ ᱜᱚᱱᱚᱝ ᱟᱫᱮᱨ ᱢᱮ ᱾',
  validationMinLength: { one: 'ᱫᱟᱭᱟ ᱠᱟᱛᱮ ᱠᱚᱢ ᱠᱷᱚᱱ ᱠᱚᱢ {0} ᱟᱠᱷᱚᱨ ᱟᱫᱮᱨ ᱢᱮ ᱾', two: 'ᱫᱟᱭᱟ ᱠᱟᱛᱮ ᱠᱚᱢ ᱠᱷᱚᱱ ᱠᱚᱢ {0} ᱟᱠᱷᱚᱨ ᱟᱫᱮᱨ ᱢᱮ ᱾', other: 'ᱫᱟᱭᱟ ᱠᱟᱛᱮ ᱠᱚᱢ ᱠᱷᱚᱱ ᱠᱚᱢ {0} ᱟᱠᱷᱚᱨ ᱟᱫᱮᱨ ᱢᱮ ᱾' },
  validationMaxLength: { one: 'ᱫᱟᱭᱟ ᱠᱟᱛᱮ {0} ᱟᱠᱷᱚᱨ ᱠᱷᱚᱱ ᱵᱮᱥᱤ ᱟᱫᱮᱨ ᱟᱞᱚᱢ ᱾', two: 'ᱫᱟᱭᱟ ᱠᱟᱛᱮ {0} ᱟᱠᱷᱚᱨ ᱠᱷᱚᱱ ᱵᱮᱥᱤ ᱟᱫᱮᱨ ᱟᱞᱚᱢ ᱾', other: 'ᱫᱟᱭᱟ ᱠᱟᱛᱮ {0} ᱟᱠᱷᱚᱨ ᱠᱷᱚᱱ ᱵᱮᱥᱤ ᱟᱫᱮᱨ ᱟᱞᱚᱢ ᱾' },
  validationRangeLength: { one: 'ᱫᱟᱭᱟ ᱠᱟᱛᱮ {0} ᱠᱷᱚᱱ {1} ᱟᱠᱷᱚᱨ ᱦᱟᱹᱵᱤᱡ ᱜᱚᱱᱚᱝ ᱟᱫᱮᱨ ᱢᱮ ᱾', two: 'ᱫᱟᱭᱟ ᱠᱟᱛᱮ {0} ᱠᱷᱚᱱ {1} ᱟᱠᱷᱚᱨ ᱦᱟᱹᱵᱤᱡ ᱜᱚᱱᱚᱝ ᱟᱫᱮᱨ ᱢᱮ ᱾', other: 'ᱫᱟᱭᱟ ᱠᱟᱛᱮ {0} ᱠᱷᱚᱱ {1} ᱟᱠᱷᱚᱨ ᱦᱟᱹᱵᱤᱡ ᱜᱚᱱᱚᱝ ᱟᱫᱮᱨ ᱢᱮ ᱾' },
  validationNumber: 'ᱫᱟᱭᱟ ᱠᱟᱛᱮ ᱢᱤᱫ ᱴᱷᱤᱠ ᱮᱞ ᱟᱫᱮᱨ ᱢᱮ ᱾',
  validationDigits: 'ᱫᱟᱭᱟ ᱠᱟᱛᱮ ᱥᱩᱢᱩᱝ ᱮᱞ ᱟᱫᱮᱨ ᱢᱮ ᱾',
  validationEmail: 'ᱫᱟᱭᱟ ᱠᱟᱛᱮ ᱢᱤᱫ ᱴᱷᱤᱠ ᱤᱢᱮᱞ ᱴᱷᱤᱠᱟᱹᱱᱟ ᱟᱫᱮᱨ ᱢᱮ ᱾',
  validationUrl: 'ᱫᱟᱭᱟ ᱠᱟᱛᱮ ᱢᱤᱫ ᱴᱷᱤᱠ URL ᱟᱫᱮᱨ ᱢᱮ ᱾',
  validationDate: 'ᱫᱟᱭᱟ ᱠᱟᱛᱮ ᱢᱤᱫ ᱴᱷᱤᱠ ᱢᱟᱦᱟ ᱟᱫᱮᱨ ᱢᱮ ᱾',
  validationDateIso: 'ᱫᱟᱭᱟ ᱠᱟᱛᱮ ᱢᱤᱫ ᱴᱷᱤᱠ ᱢᱟᱦᱟ (ISO) ᱟᱫᱮᱨ ᱢᱮ ᱾',
  validationCreditcard: 'ᱫᱟᱭᱟ ᱠᱟᱛᱮ ᱢᱤᱫ ᱴᱷᱤᱠ ᱠᱨᱮᱰᱤᱴ ᱠᱟᱨᱰ ᱮᱞ ᱟᱫᱮᱨ ᱢᱮ ᱾',
  validationTel: 'ᱫᱟᱭᱟ ᱠᱟᱛᱮ ᱢᱤᱫ ᱴᱷᱤᱠ ᱯᱷᱚᱱ ᱮᱞ ᱟᱫᱮᱨ ᱢᱮ ᱾',
  validationPattern: 'ᱫᱟᱭᱟ ᱠᱟᱛᱮ ᱢᱤᱫ ᱴᱷᱤᱠ ᱜᱚᱱᱚᱝ ᱟᱫᱮᱨ ᱢᱮ ᱾',
  validationValidate: 'ᱫᱟᱭᱟ ᱠᱟᱛᱮ ᱢᱤᱫ ᱴᱷᱤᱠ ᱜᱚᱱᱚᱝ ᱟᱫᱮᱨ ᱢᱮ ᱾',
});

// The dialog edges, by the names the component passes.
const EDGES: Readonly<Record<string, string>> = {
  top: 'ᱪᱮᱛᱟᱱ',
  bottom: 'ᱞᱟᱛᱟᱨ',
  start: 'ᱮᱛᱦᱚᱵ ᱥᱮᱫ',
  end: 'ᱢᱩᱪᱟᱹᱫ ᱥᱮᱫ',
  topStart: 'ᱪᱮᱛᱟᱱ ᱮᱛᱦᱚᱵ ᱥᱮᱫ',
  topEnd: 'ᱪᱮᱛᱟᱱ ᱢᱩᱪᱟᱹᱫ ᱥᱮᱫ',
  bottomStart: 'ᱞᱟᱛᱟᱨ ᱮᱛᱦᱚᱵ ᱥᱮᱫ',
  bottomEnd: 'ᱞᱟᱛᱟᱨ ᱢᱩᱪᱟᱹᱫ ᱥᱮᱫ',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'ᱵᱚᱸᱫᱚ',
  moved: (position: { readonly x: number; readonly y: number }): string => `ᱩᱪᱟᱹᱲ ᱮᱱᱟ: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `ᱢᱟᱯ ᱵᱚᱫᱚᱞ ᱮᱱᱟ: ${size.width} × ${size.height}`,
  resize: 'ᱢᱟᱯ ᱵᱚᱫᱚᱞ',
  resizeEdge: (edge: string): string => `ᱢᱟᱯ ᱵᱚᱫᱚᱞ (${EDGES[edge] ?? edge})`,
});

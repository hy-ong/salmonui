// Swampy Cree (syllabics) text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'ᐆᒪ ᑭᐦᒋᓂᑕᐍᓂᐦᑖᑲᐧᐣ᙮',
  validationMin: 'ᒪᓯᓇᐦᐊ ᐊᑭᐦᑖᓱᐣ {0} ᐊᐦᐴ ᐊᔨᐚᐠ᙮',
  validationMax: 'ᒪᓯᓇᐦᐊ ᐊᑭᐦᑖᓱᐣ {0} ᐊᐦᐴ ᓇᐘᐨ ᐊᐱᓰᐢ᙮',
  validationRange: 'ᒪᓯᓇᐦᐊ ᐊᑭᐦᑖᓱᐣ ᑖᐚᔨᕽ {0} ᐁᑲᐧ {1}᙮',
  validationMinLength: { one: 'ᒪᓯᓇᐦᐊ {0} ᒪᓯᓇᐦᐃᑫᐏᓂᐢ ᐊᐦᐴ ᐊᔨᐚᐠ᙮', other: 'ᒪᓯᓇᐦᐊ {0} ᒪᓯᓇᐦᐃᑫᐏᓂᓴ ᐊᐦᐴ ᐊᔨᐚᐠ᙮' },
  validationMaxLength: { one: 'ᒨᓇ ᐊᔨᐚᐠ {0} ᒪᓯᓇᐦᐃᑫᐏᓂᐢ ᒪᓯᓇᐦᐊ᙮', other: 'ᒨᓇ ᐊᔨᐚᐠ {0} ᒪᓯᓇᐦᐃᑫᐏᓂᓴ ᒪᓯᓇᐦᐊ᙮' },
  validationRangeLength: { one: 'ᒪᓯᓇᐦᐊ ᑖᐚᔨᕽ {0} ᐁᑲᐧ {1} ᒪᓯᓇᐦᐃᑫᐏᓂᐢ᙮', other: 'ᒪᓯᓇᐦᐊ ᑖᐚᔨᕽ {0} ᐁᑲᐧ {1} ᒪᓯᓇᐦᐃᑫᐏᓂᓴ᙮' },
  validationNumber: 'ᒪᓯᓇᐦᐊ ᑲᐧᔭᐢᐠ ᐊᑭᐦᑖᓱᐣ᙮',
  validationDigits: 'ᐊᑭᐦᑖᓱᓇ ᐱᑯ ᒪᓯᓇᐦᐊ᙮',
  validationEmail: 'ᒪᓯᓇᐦᐊ ᑲᐧᔭᐢᐠ ᐄᒣᓪ᙮',
  validationUrl: 'ᒪᓯᓇᐦᐊ ᑲᐧᔭᐢᐠ URL᙮',
  validationDate: 'ᒪᓯᓇᐦᐊ ᑲᐧᔭᐢᐠ ᑮᓯᑳᐤ᙮',
  validationDateIso: 'ᒪᓯᓇᐦᐊ ᑲᐧᔭᐢᐠ ᑮᓯᑳᐤ (ISO)᙮',
  validationCreditcard: 'ᒪᓯᓇᐦᐊ ᑲᐧᔭᐢᐠ ᐊᐏᐦᐃᐍᐏᒪᓯᓇᐦᐃᑲᐣ ᐊᑭᐦᑖᓱᐣ᙮',
  validationTel: 'ᒪᓯᓇᐦᐊ ᑲᐧᔭᐢᐠ ᓭᐍᐱᒋᑲᐣ ᐊᑭᐦᑖᓱᐣ᙮',
  validationPattern: 'ᒪᓯᓇᐦᐊ ᑲᐧᔭᐢᐠ ᑮᑲᐧᕀ᙮',
  validationValidate: 'ᒪᓯᓇᐦᐊ ᑲᐧᔭᐢᐠ ᑮᑲᐧᕀ᙮',
});

// The edges and corners a dialog is resized from. The text runs left to
// right, so the start edge is on the left and the end edge on the right.
const EDGES: Readonly<Record<string, string>> = {
  top: 'ᐃᐢᐱᒥᕽ',
  bottom: 'ᑕᐸᓯᕽ',
  start: 'ᓇᒪᐦᒌᕽ',
  end: 'ᑭᐦᒋᓂᐢᑭᕽ',
  topStart: 'ᐃᐢᐱᒥᕽ ᓇᒪᐦᒌᕽ',
  topEnd: 'ᐃᐢᐱᒥᕽ ᑭᐦᒋᓂᐢᑭᕽ',
  bottomStart: 'ᑕᐸᓯᕽ ᓇᒪᐦᒌᕽ',
  bottomEnd: 'ᑕᐸᓯᕽ ᑭᐦᒋᓂᐢᑭᕽ',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'ᑭᐸᐦᐊ',
  moved: (position: { readonly x: number; readonly y: number }): string => `ᐋᐦᑕᐢᑖᐤ ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `ᐃᐢᐲᐦᒑᐤ ᒣᐢᑯᑕᐢᑖᐤ: ${size.width} × ${size.height}`,
  resize: 'ᒣᐢᑯᑕᐢᑖ ᐃᐢᐲᐦᒑᐤ',
  resizeEdge: (edge: string): string => `ᒣᐢᑯᑕᐢᑖ ᐃᐢᐲᐦᒑᐤ (${EDGES[edge] ?? edge})`,
});

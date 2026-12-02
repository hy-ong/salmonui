// Hawaiian text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Pono e hoʻopiha ʻia kēia kahua.',
  validationMin: 'E hoʻokomo i ka waiwai i ʻoi aku ma mua o {0} a i ʻole like me ia.',
  validationMax: 'E hoʻokomo i ka waiwai i emi iho ma lalo o {0} a i ʻole like me ia.',
  validationRange: 'E hoʻokomo i ka waiwai ma waena o {0} a me {1}.',
  validationMinLength: { one: 'E hoʻokomo i {0} hua ma ka liʻiliʻi loa.', other: 'E hoʻokomo i {0} hua ma ka liʻiliʻi loa.' },
  validationMaxLength: { one: 'E hoʻokomo i {0} hua ma ka nui loa.', other: 'E hoʻokomo i {0} hua ma ka nui loa.' },
  validationRangeLength: { one: 'E hoʻokomo i ka waiwai ma waena o {0} a me {1} hua ka lōʻihi.', other: 'E hoʻokomo i ka waiwai ma waena o {0} a me {1} hua ka lōʻihi.' },
  validationNumber: 'E hoʻokomo i ka helu kūpono.',
  validationDigits: 'E hoʻokomo i nā huahelu wale nō.',
  validationEmail: 'E hoʻokomo i ka helu wahi leka uila kūpono.',
  validationUrl: 'E hoʻokomo i ka URL kūpono.',
  validationDate: 'E hoʻokomo i ka lā kūpono.',
  validationDateIso: 'E hoʻokomo i ka lā kūpono (ISO).',
  validationCreditcard: 'E hoʻokomo i ka helu kāleka hōʻaiʻē kūpono.',
  validationTel: 'E hoʻokomo i ka helu kelepona kūpono.',
  validationPattern: 'E hoʻokomo i ka waiwai pololei.',
  validationValidate: 'E hoʻokomo i ka waiwai pololei.',
});

// Edges of the dialog frame, as the resize handles name them.
const EDGES: Readonly<Record<string, string>> = {
  top: 'luna',
  bottom: 'lalo',
  start: 'ʻaoʻao mua',
  end: 'ʻaoʻao hope',
  topStart: 'luna, ʻaoʻao mua',
  topEnd: 'luna, ʻaoʻao hope',
  bottomStart: 'lalo, ʻaoʻao mua',
  bottomEnd: 'lalo, ʻaoʻao hope',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Pani',
  moved: (position: { readonly x: number; readonly y: number }): string => `Ua hoʻoneʻe ʻia i ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Ua hoʻololi ʻia ka nui i ${size.width} × ${size.height}`,
  resize: 'Hoʻololi i ka nui',
  resizeEdge: (edge: string): string => `Hoʻololi i ka nui (${EDGES[edge] ?? edge})`,
});

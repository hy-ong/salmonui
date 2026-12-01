// Southern Sotho (South African orthography) text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Lebala lena le a hlokahala.',
  validationMin: 'Ka kopo, kenya boleng bo seng ka tlase ho {0}.',
  validationMax: 'Ka kopo, kenya boleng bo sa feteng {0}.',
  validationRange: 'Ka kopo, kenya boleng pakeng tsa {0} le {1}.',
  validationMinLength: { one: 'Ka kopo, kenya bonyane tlhaku e le {0}.', other: 'Ka kopo, kenya bonyane ditlhaku tse {0}.' },
  validationMaxLength: { one: 'Ka kopo, o se kenye ho feta tlhaku e le {0}.', other: 'Ka kopo, o se kenye ditlhaku tse fetang {0}.' },
  validationRangeLength: {
    one: 'Ka kopo, kenya boleng bo nang le palo ya ditlhaku pakeng tsa {0} le {1}.',
    other: 'Ka kopo, kenya boleng bo nang le palo ya ditlhaku pakeng tsa {0} le {1}.',
  },
  validationNumber: 'Ka kopo, kenya nomoro e nepahetseng.',
  validationDigits: 'Ka kopo, kenya dinomoro feela.',
  validationEmail: 'Ka kopo, kenya aterese ya imeile e nepahetseng.',
  validationUrl: 'Ka kopo, kenya URL e nepahetseng.',
  validationDate: 'Ka kopo, kenya letsatsi le nepahetseng.',
  validationDateIso: 'Ka kopo, kenya letsatsi le nepahetseng (ISO).',
  validationCreditcard: 'Ka kopo, kenya nomoro e nepahetseng ya karete ya mokitlane.',
  validationTel: 'Ka kopo, kenya nomoro e nepahetseng ya mohala.',
  validationPattern: 'Ka kopo, kenya boleng bo nepahetseng.',
  validationValidate: 'Ka kopo, kenya boleng bo nepahetseng.',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'ka hodimo',
  bottom: 'ka tlase',
  start: 'ka letsohong le letshehadi',
  end: 'ka letsohong le letona',
  topStart: 'hukung e ka hodimo ka letshehadi',
  topEnd: 'hukung e ka hodimo ka letona',
  bottomStart: 'hukung e ka tlase ka letshehadi',
  bottomEnd: 'hukung e ka tlase ka letona',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Kwala',
  moved: (position: { readonly x: number; readonly y: number }): string => `Boemo bo botjha: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Boholo bo botjha: ${size.width} × ${size.height}`,
  resize: 'Fetola boholo',
  resizeEdge: (edge: string): string => `Fetola boholo (${EDGES[edge] ?? edge})`,
});

// Tswana text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Lebala le le a tlhokega.',
  validationMin: 'Ka kopo tsenya boleng jo bo sa leng kwa tlase ga {0}.',
  validationMax: 'Ka kopo tsenya boleng jo bo sa feteng {0}.',
  validationRange: 'Ka kopo tsenya boleng fa gare ga {0} le {1}.',
  validationMinLength: { one: 'Ka kopo tsenya bonnye tlhaka e le {0}.', other: 'Ka kopo tsenya bonnye ditlhaka di le {0}.' },
  validationMaxLength: { one: 'Ka kopo o se ka wa tsenya go feta tlhaka e le {0}.', other: 'Ka kopo o se ka wa tsenya ditlhaka tse di fetang {0}.' },
  validationRangeLength: {
    one: 'Ka kopo tsenya boleng jo bo nang le ditlhaka fa gare ga {0} le {1}.',
    other: 'Ka kopo tsenya boleng jo bo nang le ditlhaka fa gare ga {0} le {1}.',
  },
  validationNumber: 'Ka kopo tsenya nomore e e siameng.',
  validationDigits: 'Ka kopo tsenya dinomore fela.',
  validationEmail: 'Ka kopo tsenya aterese ya imeile e e siameng.',
  validationUrl: 'Ka kopo tsenya URL e e siameng.',
  validationDate: 'Ka kopo tsenya letlha le le siameng.',
  validationDateIso: 'Ka kopo tsenya letlha le le siameng (ISO).',
  validationCreditcard: 'Ka kopo tsenya nomore e e siameng ya karata ya sekoloto.',
  validationTel: 'Ka kopo tsenya nomore e e siameng ya mogala.',
  validationPattern: 'Ka kopo tsenya boleng jo bo siameng.',
  validationValidate: 'Ka kopo tsenya boleng jo bo siameng.',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'kwa godimo',
  bottom: 'kwa tlase',
  start: 'ka fa molemeng',
  end: 'ka fa mojeng',
  topStart: 'sekhutlong sa godimo ka fa molemeng',
  topEnd: 'sekhutlong sa godimo ka fa mojeng',
  bottomStart: 'sekhutlong sa tlase ka fa molemeng',
  bottomEnd: 'sekhutlong sa tlase ka fa mojeng',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Tswala',
  moved: (position: { readonly x: number; readonly y: number }): string => `Lefelo le lešwa: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Bogolo jo bošwa: ${size.width} × ${size.height}`,
  resize: 'Fetola bogolo',
  resizeEdge: (edge: string): string => `Fetola bogolo (${EDGES[edge] ?? edge})`,
});

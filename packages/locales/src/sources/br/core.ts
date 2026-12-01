// Breton text of the @salmonui/core families (peurunvan spelling). The Data
// Grid and the Query Builder repeat the same messages. "arouezenn"
// (character) never mutates: only `many` (millions) differs.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Ret eo leuniañ ar vaezienn-mañ.',
  validationMin: 'Roit un talvoud brasoc’h pe par da {0}.',
  validationMax: 'Roit un talvoud bihanoc’h pe par da {0}.',
  validationRange: 'Roit un talvoud etre {0} ha {1}.',
  validationMinLength: {
    one: 'Roit {0} arouezenn da nebeutañ.',
    two: 'Roit {0} arouezenn da nebeutañ.',
    few: 'Roit {0} arouezenn da nebeutañ.',
    many: 'Roit {0} a arouezennoù da nebeutañ.',
    other: 'Roit {0} arouezenn da nebeutañ.',
  },
  validationMaxLength: {
    one: 'Roit {0} arouezenn d’ar muiañ.',
    two: 'Roit {0} arouezenn d’ar muiañ.',
    few: 'Roit {0} arouezenn d’ar muiañ.',
    many: 'Roit {0} a arouezennoù d’ar muiañ.',
    other: 'Roit {0} arouezenn d’ar muiañ.',
  },
  validationRangeLength: {
    one: 'Roit un talvoud etre {0} ha {1} arouezenn.',
    two: 'Roit un talvoud etre {0} ha {1} arouezenn.',
    few: 'Roit un talvoud etre {0} ha {1} arouezenn.',
    many: 'Roit un talvoud etre {0} ha {1} a arouezennoù.',
    other: 'Roit un talvoud etre {0} ha {1} arouezenn.',
  },
  validationNumber: 'Roit un niver reizh.',
  validationDigits: 'Roit sifroù hepken.',
  validationEmail: 'Roit ur chomlec’h postel reizh.',
  validationUrl: 'Roit un URL reizh.',
  validationDate: 'Roit un deiziad reizh.',
  validationDateIso: 'Roit un deiziad reizh (ISO).',
  validationCreditcard: 'Roit un niverenn gartenn-gred reizh.',
  validationTel: 'Roit un niverenn bellgomz reizh.',
  validationPattern: 'Roit un talvoud reizh.',
  validationValidate: 'Roit un talvoud reizh.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'krec’h',
  bottom: 'traoñ',
  start: 'penn kentañ',
  end: 'penn diwezhañ',
  topStart: 'krec’h, penn kentañ',
  topEnd: 'krec’h, penn diwezhañ',
  bottomStart: 'traoñ, penn kentañ',
  bottomEnd: 'traoñ, penn diwezhañ',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Serriñ',
  moved: (position: { readonly x: number; readonly y: number }): string => `Lec’hiadur nevez: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Ment nevez: ${size.width} × ${size.height}`,
  resize: 'Cheñch ar vent',
  resizeEdge: (edge: string): string => `Cheñch ar vent (${EDGES[edge] ?? edge})`,
});

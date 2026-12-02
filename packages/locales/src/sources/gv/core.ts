// Manx (Gaelg) text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

// The edges of a resizable dialog (start is the left edge, end the right one).
const EDGES: Readonly<Record<string, string>> = {
  top: 'oirr heose',
  bottom: 'oirr heese',
  start: 'oirr chiare',
  end: 'oirr yesh',
  topStart: 'corneil heose chiare',
  topEnd: 'corneil heose yesh',
  bottomStart: 'corneil heese chiare',
  bottomEnd: 'corneil heese yesh',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Ta feme er y magher shoh.',
  validationMin: 'Cur stiagh feeuid ta {0} ny ny smoo.',
  validationMax: 'Cur stiagh feeuid ta {0} ny ny sloo.',
  validationRange: 'Cur stiagh feeuid eddyr {0} as {1}.',
  validationMinLength: 'Cur stiagh lettyryn er y chooid sloo: {0}.',
  validationMaxLength: 'Cur stiagh lettyryn er y chooid smoo: {0}.',
  validationRangeLength: 'Cur stiagh feeuid lesh lettyryn eddyr {0} as {1}.',
  validationNumber: 'Cur stiagh earroo kiart.',
  validationDigits: 'Cur stiagh figgaryn ynrican.',
  validationEmail: 'Cur stiagh enmys post-l kiart.',
  validationUrl: 'Cur stiagh URL kiart.',
  validationDate: 'Cur stiagh laa kiart.',
  validationDateIso: 'Cur stiagh laa kiart (ISO).',
  validationCreditcard: 'Cur stiagh earroo kaart credjit kiart.',
  validationTel: 'Cur stiagh earroo çhellvane kiart.',
  validationPattern: 'Cur stiagh feeuid kiart.',
  validationValidate: 'Cur stiagh feeuid kiart.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Dooney',
  moved: (position: { readonly x: number; readonly y: number }): string => `Gleashit gys ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Mooadys noa: ${size.width} x ${size.height}`,
  resize: 'Caghlaa mooadys',
  resizeEdge: (edge: string): string => `Caghlaa mooadys (${EDGES[edge] ?? edge})`,
});

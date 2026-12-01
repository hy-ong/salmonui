// Piedmontese text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Ës camp a l’é obligatòri.',
  validationMin: 'Buté un valor pì grand o ugual a {0}.',
  validationMax: 'Buté un valor pì cit o ugual a {0}.',
  validationRange: 'Buté un valor tra {0} e {1}.',
  validationMinLength: { other: 'Buté almanch {0} caràter.' },
  validationMaxLength: { other: 'Buté al pì {0} caràter.' },
  validationRangeLength: { other: 'Buté un valor longh tra {0} e {1} caràter.' },
  validationNumber: 'Buté un nùmer vàlid.',
  validationDigits: 'Buté mach dle sifre.',
  validationEmail: 'Buté n’adrëssa e-mail vàlida.',
  validationUrl: 'Buté n’adrëssa URL vàlida.',
  validationDate: 'Buté na data vàlida.',
  validationDateIso: 'Buté na data vàlida (ISO).',
  validationCreditcard: 'Buté un nùmer ëd carta ëd crédit vàlid.',
  validationTel: 'Buté un nùmer ëd telèfon vàlid.',
  validationPattern: 'Buté un valor giust.',
  validationValidate: 'Buté un valor giust.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'bòrd dzora',
  bottom: 'bòrd sota',
  start: 'bòrd a snistra',
  end: 'bòrd a drita',
  topStart: 'canton dzora a snistra',
  topEnd: 'canton dzora a drita',
  bottomStart: 'canton sota a snistra',
  bottomEnd: 'canton sota a drita',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Saré',
  moved: (position: { readonly x: number; readonly y: number }): string => `Bogià a ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Dimension neuva: ${size.width} × ${size.height}`,
  resize: 'Cambié dimension',
  // Logical edges named for left-to-right text (`start` is the left edge).
  resizeEdge: (edge: string): string => `Cambié dimension (${EDGES[edge] ?? edge})`,
});

// Makhuwa text of the @salmonui/core families. The validation messages are
// repeated word for word in dataGrid and queryBuilder.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Ekampu ela enaphaveleya.',
  validationMin: 'Mulepe evalori eri {0} wala ovikana.',
  validationMax: 'Mulepe evalori eri {0} wala vakhaani.',
  validationRange: 'Mulepe evalori eri {0} mpakha {1}.',
  validationMinLength: { other: 'Mulepe iletra {0} wala ovikana.' },
  validationMaxLength: { other: 'Mulepe iletra {0} wala vakhaani.' },
  validationRangeLength: { other: 'Mulepe iletra {0} mpakha {1}.' },
  validationNumber: 'Mulepe enuumero yookhalela.',
  validationDigits: 'Mulepe inuumero paahi.',
  validationEmail: 'Mulepe e-mail yookhalela.',
  validationUrl: 'Mulepe URL yookhalela.',
  validationDate: 'Mulepe edata yookhalela.',
  validationDateIso: 'Mulepe edata yookhalela (ISO).',
  validationCreditcard: 'Mulepe enuumero ya ekartau ya krediitu yookhalela.',
  validationTel: 'Mulepe enuumero ya etelefoni yookhalela.',
  validationPattern: 'Mulepe evalori yookhalela.',
  validationValidate: 'Mulepe evalori yookhalela.',
});

// The edges of `resizeEdge`.
const EDGES: Readonly<Record<string, string>> = {
  top: 'wirimu',
  bottom: 'vathi',
  start: 'opacerya',
  end: 'omaliherya',
  topStart: 'wirimu, opacerya',
  topEnd: 'wirimu, omaliherya',
  bottomStart: 'vathi, opacerya',
  bottomEnd: 'vathi, omaliherya',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Otthuka',
  moved: (position: { readonly x: number; readonly y: number }): string => `Othaamihiwa: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Etamaanyu: ${size.width} × ${size.height}`,
  resize: 'Otoroka etamaanyu',
  resizeEdge: (edge: string): string => `Otoroka etamaanyu (${EDGES[edge] ?? edge})`,
});

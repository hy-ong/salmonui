// Venetian text of the @salmonui/core families. The validation messages are
// repeated word for word in dataGrid and queryBuilder.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Sto canpo el xe obligatorio.',
  validationMin: 'Meti un valor mazor o conpagno de {0}.',
  validationMax: 'Meti un valor minor o conpagno de {0}.',
  validationRange: 'Meti un valor tra {0} e {1}.',
  validationMinLength: { one: 'Meti almanco {0} caràtere.', many: 'Meti almanco {0} de caràteri.', other: 'Meti almanco {0} caràteri.' },
  validationMaxLength: { one: 'Meti no pì de {0} caràtere.', many: 'Meti no pì de {0} de caràteri.', other: 'Meti no pì de {0} caràteri.' },
  validationRangeLength: { one: 'Meti un valor longo tra {0} e {1} caràtere.', many: 'Meti un valor longo tra {0} e {1} de caràteri.', other: 'Meti un valor longo tra {0} e {1} caràteri.' },
  validationNumber: 'Meti un nùmaro vàlido.',
  validationDigits: 'Meti solo sifre.',
  validationEmail: 'Meti un indiriso e-mail vàlido.',
  validationUrl: 'Meti un URL vàlido.',
  validationDate: 'Meti na data vàlida.',
  validationDateIso: 'Meti na data vàlida (ISO).',
  validationCreditcard: 'Meti un nùmaro de carta de crèdito vàlido.',
  validationTel: 'Meti un nùmaro de telèfono vàlido.',
  validationPattern: 'Meti un valor coreto.',
  validationValidate: 'Meti un valor coreto.',
});

// The edges of `resizeEdge`.
const EDGES: Readonly<Record<string, string>> = {
  top: 'sora',
  bottom: 'soto',
  start: 'inisio',
  end: 'fine',
  topStart: 'sora, inisio',
  topEnd: 'sora, fine',
  bottomStart: 'soto, inisio',
  bottomEnd: 'soto, fine',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Sara',
  moved: (position: { readonly x: number; readonly y: number }): string => `Spostà a ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Grandesa nova: ${size.width} × ${size.height}`,
  resize: 'Canbia grandesa',
  resizeEdge: (edge: string): string => `Canbia grandesa (${EDGES[edge] ?? edge})`,
});

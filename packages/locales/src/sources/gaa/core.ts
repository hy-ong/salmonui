// Ga text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Esa akɛ oŋma nɔ ko yɛ he nɛɛ.',
  validationMin: 'Ofainɛ ŋma {0} loo nɔ ni da fe no.',
  validationMax: 'Ofainɛ ŋma {0} loo nɔ ni fioo fe no.',
  validationRange: 'Ofainɛ ŋma nɔ ko kɛjɛ {0} kɛyashi {1}.',
  validationMinLength: 'Ofainɛ ŋma niŋmaa okadii {0} loo fe nakai.',
  validationMaxLength: 'Ofainɛ okaŋma niŋmaa okadii ni fa fe {0}.',
  validationRangeLength: 'Ofainɛ ŋma niŋmaa okadii kɛjɛ {0} kɛyashi {1}.',
  validationNumber: 'Ofainɛ ŋma namba ni ja.',
  validationDigits: 'Ofainɛ ŋma namba okadii pɛ.',
  validationEmail: 'Ofainɛ ŋma email adrɛs ni ja.',
  validationUrl: 'Ofainɛ ŋma URL ni ja.',
  validationDate: 'Ofainɛ ŋma gbi ni ja.',
  validationDateIso: 'Ofainɛ ŋma gbi ni ja (ISO).',
  validationCreditcard: 'Ofainɛ ŋma krɛdit kaad namba ni ja.',
  validationTel: 'Ofainɛ ŋma tɛlifoŋ namba ni ja.',
  validationPattern: 'Ofainɛ ŋma nɔ ni ja.',
  validationValidate: 'Ofainɛ ŋma nɔ ni ja.',
});

// The edges and corners a dialog is resized from.
const EDGES: Readonly<Record<string, string>> = {
  top: 'yiteŋ',
  bottom: 'shishi',
  start: 'shishijee',
  end: 'naagbee',
  topStart: 'yiteŋ, shishijee',
  topEnd: 'yiteŋ, naagbee',
  bottomStart: 'shishi, shishijee',
  bottomEnd: 'shishi, naagbee',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Ŋmɛ naa',
  moved: (position: { readonly x: number; readonly y: number }): string => `Atsi kɛtee ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Atsake bɔ ni eda ehaa ${size.width} × ${size.height}`,
  resize: 'Tsake bɔ ni eda',
  resizeEdge: (edge: string): string => `Tsake bɔ ni eda (${EDGES[edge] ?? edge})`,
});

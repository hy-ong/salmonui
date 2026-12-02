// Slovak text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Toto pole je povinné.',
  validationMin: 'Zadajte hodnotu {0} alebo vyššiu.',
  validationMax: 'Zadajte hodnotu {0} alebo nižšiu.',
  validationRange: 'Zadajte hodnotu v rozsahu {0} až {1}.',
  validationMinLength: { one: 'Zadajte aspoň {0} znak.', few: 'Zadajte aspoň {0} znaky.', other: 'Zadajte aspoň {0} znakov.' },
  validationMaxLength: { one: 'Zadajte najviac {0} znak.', few: 'Zadajte najviac {0} znaky.', other: 'Zadajte najviac {0} znakov.' },
  validationRangeLength: 'Počet znakov musí byť v rozsahu {0} až {1}.',
  validationNumber: 'Zadajte platné číslo.',
  validationDigits: 'Zadajte iba číslice.',
  validationEmail: 'Zadajte platnú e-mailovú adresu.',
  validationUrl: 'Zadajte platnú adresu URL.',
  validationDate: 'Zadajte platný dátum.',
  validationDateIso: 'Zadajte platný dátum (ISO).',
  validationCreditcard: 'Zadajte platné číslo kreditnej karty.',
  validationTel: 'Zadajte platné telefónne číslo.',
  validationPattern: 'Zadajte správnu hodnotu.',
  validationValidate: 'Zadajte správnu hodnotu.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'horný okraj',
  bottom: 'dolný okraj',
  start: 'začiatočný okraj',
  end: 'koncový okraj',
  topStart: 'horný začiatočný roh',
  topEnd: 'horný koncový roh',
  bottomStart: 'dolný začiatočný roh',
  bottomEnd: 'dolný koncový roh',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Zavrieť',
  moved: (position: { readonly x: number; readonly y: number }): string => `Nová pozícia: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Nová veľkosť: ${size.width} × ${size.height}`,
  resize: 'Zmeniť veľkosť',
  resizeEdge: (edge: string): string => `Zmeniť veľkosť (${EDGES[edge] ?? edge})`,
});

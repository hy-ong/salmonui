// Albanian text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Kjo fushë është e detyrueshme.',
  validationMin: 'Shkruani një vlerë jo më të vogël se {0}.',
  validationMax: 'Shkruani një vlerë jo më të madhe se {0}.',
  validationRange: 'Shkruani një vlerë midis {0} dhe {1}.',
  validationMinLength: { one: 'Shkruani të paktën {0} karakter.', other: 'Shkruani të paktën {0} karaktere.' },
  validationMaxLength: { one: 'Shkruani jo më shumë se {0} karakter.', other: 'Shkruani jo më shumë se {0} karaktere.' },
  validationRangeLength: {
    one: 'Shkruani një vlerë të gjatë nga {0} deri në {1} karakter.',
    other: 'Shkruani një vlerë të gjatë nga {0} deri në {1} karaktere.',
  },
  validationNumber: 'Shkruani një numër të vlefshëm.',
  validationDigits: 'Shkruani vetëm shifra.',
  validationEmail: 'Shkruani një adresë të vlefshme emaili.',
  validationUrl: 'Shkruani një URL të vlefshme.',
  validationDate: 'Shkruani një datë të vlefshme.',
  validationDateIso: 'Shkruani një datë të vlefshme (ISO).',
  validationCreditcard: 'Shkruani një numër të vlefshëm karte krediti.',
  validationTel: 'Shkruani një numër të vlefshëm telefoni.',
  validationPattern: 'Shkruani një vlerë të saktë.',
  validationValidate: 'Shkruani një vlerë të saktë.',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'lart',
  bottom: 'poshtë',
  start: 'majtas',
  end: 'djathtas',
  topStart: 'lart majtas',
  topEnd: 'lart djathtas',
  bottomStart: 'poshtë majtas',
  bottomEnd: 'poshtë djathtas',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Mbyll',
  moved: (position: { readonly x: number; readonly y: number }): string => `Pozicioni i ri: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Madhësia e re: ${size.width} × ${size.height}`,
  resize: 'Ndrysho madhësinë',
  resizeEdge: (edge: string): string => `Ndrysho madhësinë (${EDGES[edge] ?? edge})`,
});

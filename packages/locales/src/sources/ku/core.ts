// Northern Kurdish (Kurmanji) text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

// "start" and "end" are logical edges: Kurmanji in Latin script is left to right.
const EDGES: Readonly<Record<string, string>> = {
  top: 'kêleka jorîn',
  bottom: 'kêleka jêrîn',
  start: 'kêleka çepê',
  end: 'kêleka rastê',
  topStart: 'goşeya jor û çepê',
  topEnd: 'goşeya jor û rastê',
  bottomStart: 'goşeya jêr û çepê',
  bottomEnd: 'goşeya jêr û rastê',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Ev qad pêwîst e.',
  validationMin: 'Ji kerema xwe nirxekî herî kêm {0} binivîse.',
  validationMax: 'Ji kerema xwe nirxekî herî zêde {0} binivîse.',
  validationRange: 'Ji kerema xwe nirxekî di navbera {0} û {1} de binivîse.',
  validationMinLength: { one: 'Ji kerema xwe herî kêm {0} tîp binivîse.', other: 'Ji kerema xwe herî kêm {0} tîp binivîse.' },
  validationMaxLength: { one: 'Ji kerema xwe herî zêde {0} tîp binivîse.', other: 'Ji kerema xwe herî zêde {0} tîp binivîse.' },
  validationRangeLength: { one: 'Ji kerema xwe nirxekî bi dirêjahiya {0} heta {1} tîp binivîse.', other: 'Ji kerema xwe nirxekî bi dirêjahiya {0} heta {1} tîp binivîse.' },
  validationNumber: 'Ji kerema xwe hejmareke derbasdar binivîse.',
  validationDigits: 'Ji kerema xwe tenê reqem binivîse.',
  validationEmail: 'Ji kerema xwe navnîşaneke e-nameyê ya derbasdar binivîse.',
  validationUrl: 'Ji kerema xwe URLeke derbasdar binivîse.',
  validationDate: 'Ji kerema xwe dîrokeke derbasdar binivîse.',
  validationDateIso: 'Ji kerema xwe dîrokeke derbasdar (ISO) binivîse.',
  validationCreditcard: 'Ji kerema xwe hejmareke qerta krediyê ya derbasdar binivîse.',
  validationTel: 'Ji kerema xwe hejmareke telefonê ya derbasdar binivîse.',
  validationPattern: 'Ji kerema xwe nirxekî rast binivîse.',
  validationValidate: 'Ji kerema xwe nirxekî rast binivîse.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Bigire',
  moved: (position: { readonly x: number; readonly y: number }): string => `Cihê nû: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Mezinahiya nû: ${size.width} × ${size.height}`,
  resize: 'Mezinahiyê biguherîne',
  resizeEdge: (edge: string): string => `Mezinahiyê biguherîne (${EDGES[edge] ?? edge})`,
});

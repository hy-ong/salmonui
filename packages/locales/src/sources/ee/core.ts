// Ewe text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Ele be nàŋlɔ nane ɖe teƒe sia.',
  validationMin: 'Taflatse, ŋlɔ asixɔxɔ si sɔ kple {0} alo lolo wui.',
  validationMax: 'Taflatse, ŋlɔ asixɔxɔ si sɔ kple {0} alo le sue wui.',
  validationRange: 'Taflatse, ŋlɔ asixɔxɔ si le {0} kple {1} dome.',
  validationMinLength: 'Taflatse, ŋlɔ ŋɔŋlɔdzesi {0} alo wu nenema.',
  validationMaxLength: 'Taflatse, mègaŋlɔ ŋɔŋlɔdzesi wu {0} o.',
  validationRangeLength: 'Taflatse, ŋlɔ asixɔxɔ si ƒe ŋɔŋlɔdzesiwo le {0} kple {1} dome.',
  validationNumber: 'Taflatse, ŋlɔ xexlẽme si sɔ.',
  validationDigits: 'Taflatse, ŋlɔ xexlẽdzesiwo ɖeɖeko.',
  validationEmail: 'Taflatse, ŋlɔ e-mail adrɛs si sɔ.',
  validationUrl: 'Taflatse, ŋlɔ URL si sɔ.',
  validationDate: 'Taflatse, ŋlɔ ŋkeke si sɔ.',
  validationDateIso: 'Taflatse, ŋlɔ ŋkeke si sɔ (ISO).',
  validationCreditcard: 'Taflatse, ŋlɔ kredit kad xexlẽdzesi si sɔ.',
  validationTel: 'Taflatse, ŋlɔ fon xexlẽdzesi si sɔ.',
  validationPattern: 'Taflatse, ŋlɔ asixɔxɔ si sɔ.',
  validationValidate: 'Taflatse, ŋlɔ asixɔxɔ si sɔ.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'dzigbe',
  bottom: 'anyigbe',
  start: 'gɔmedzedze',
  end: 'nuwuwu',
  topStart: 'dzigbe, gɔmedzedze',
  topEnd: 'dzigbe, nuwuwu',
  bottomStart: 'anyigbe, gɔmedzedze',
  bottomEnd: 'anyigbe, nuwuwu',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Tu',
  moved: (position: { readonly x: number; readonly y: number }): string => `Teƒe yeye: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Lolome yeye: ${size.width} × ${size.height}`,
  resize: 'Trɔ lolome',
  resizeEdge: (edge: string): string => `Trɔ lolome (${EDGES[edge] ?? edge})`,
});

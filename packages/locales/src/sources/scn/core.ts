// Sicilian text of the @salmonui/core families: the shared form field
// validation messages and the dialog core. Sicilian plural categories are one,
// many and other; "many" (a million and up) puts "di" before the noun.

import type { LocalePack } from '../../locale-pack.js';

/** Validation messages of every form field; `{0}` / `{1}` are the rule arguments. */
export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Stu campu è obbligatoriu.',
  validationMin: 'Metti un valuri cchiù granni o uguali a {0}.',
  validationMax: 'Metti un valuri cchiù nicu o uguali a {0}.',
  validationRange: 'Metti un valuri tra {0} e {1}.',
  validationMinLength: { one: 'Metti armenu {0} caràttiri.', many: 'Metti armenu {0} di caràttiri.', other: 'Metti armenu {0} caràttiri.' },
  validationMaxLength: { one: 'Nun mettiri cchiù di {0} caràttiri.', many: 'Nun mettiri cchiù di {0} di caràttiri.', other: 'Nun mettiri cchiù di {0} caràttiri.' },
  validationRangeLength: { one: 'Metti un valuri longu tra {0} e {1} caràttiri.', many: 'Metti un valuri longu tra {0} e {1} di caràttiri.', other: 'Metti un valuri longu tra {0} e {1} caràttiri.' },
  validationNumber: 'Metti un nùmmiru vàlidu.',
  validationDigits: 'Metti sulu cifri.',
  validationEmail: 'Metti un ndirizzu e-mail vàlidu.',
  validationUrl: 'Metti un URL vàlidu.',
  validationDate: 'Metti na data vàlida.',
  validationDateIso: 'Metti na data vàlida (ISO).',
  validationCreditcard: 'Metti un nùmmiru di carta di crèditu vàlidu.',
  validationTel: 'Metti un nùmmiru di telèfunu vàlidu.',
  validationPattern: 'Metti un valuri currettu.',
  validationValidate: 'Metti un valuri currettu.',
});

// The dialog edges, by the names the component passes.
const EDGES: Readonly<Record<string, string>> = {
  top: 'supra',
  bottom: 'sutta',
  start: 'principiu',
  end: 'fini',
  topStart: 'supra, principiu',
  topEnd: 'supra, fini',
  bottomStart: 'sutta, principiu',
  bottomEnd: 'sutta, fini',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Chiùi',
  moved: (position: { readonly x: number; readonly y: number }): string => `Spustamentu a ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Grannizza canciata: ${size.width} pi ${size.height}`,
  resize: 'Cancia grannizza',
  resizeEdge: (edge: string): string => `Cancia grannizza (${EDGES[edge] ?? edge})`,
});

// Silesian text of the @salmonui/core families (Ślabikŏrz spelling).

import type { LocalePack } from '../../locale-pack.js';

// The edges and corners a dialog resizes from.
const EDGES: Readonly<Record<string, string>> = {
  top: 'wiyrch',
  bottom: 'spōd',
  start: 'poczōntek',
  end: 'kōniec',
  topStart: 'wiyrch, poczōntek',
  topEnd: 'wiyrch, kōniec',
  bottomStart: 'spōd, poczōntek',
  bottomEnd: 'spōd, kōniec',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'To pole trzeba wypołnić.',
  validationMin: 'Wkludź wert wiynkszy abo rōwny {0}.',
  validationMax: 'Wkludź wert myńszy abo rōwny {0}.',
  validationRange: 'Wkludź wert miyndzy {0} a {1}.',
  validationMinLength: 'Nojmynijszŏ liczba znakōw: {0}.',
  validationMaxLength: 'Nojwiynkszŏ liczba znakōw: {0}.',
  validationRangeLength: 'Wkludź wert ô długości ôd {0} do {1} znakōw.',
  validationNumber: 'Wert musi być prawidłowōm liczbōm.',
  validationDigits: 'Wkludź ino cyfry.',
  validationEmail: 'Wkludź dobry adres e-mail.',
  validationUrl: 'Wkludź dobry adres URL.',
  validationDate: 'Wkludź datum w dobrym formacie.',
  validationDateIso: 'Wkludź datum w dobrym formacie (ISO).',
  validationCreditcard: 'Wkludź dobry nōmer karty kredytowyj.',
  validationTel: 'Wkludź dobry nōmer telefōnu.',
  validationPattern: 'Wkludź dobry wert.',
  validationValidate: 'Wkludź dobry wert.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Zawrzij',
  moved: (position: { readonly x: number; readonly y: number }): string => `Przesuniynte na ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Srogość zmiyniōnŏ na ${size.width} × ${size.height}`,
  resize: 'Zmiyń srogość',
  resizeEdge: (edge: string): string => `Zmiyń srogość (${EDGES[edge] ?? edge})`,
});

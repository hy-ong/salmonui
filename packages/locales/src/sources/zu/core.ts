// Zulu text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

// "uhlamvu" (character) is class 11, "izinhlamvu" class 10.
export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Le nkambu iyadingeka.',
  validationMin: 'Sicela ufake inani elingu-{0} noma ngaphezulu.',
  validationMax: 'Sicela ufake inani elingu-{0} noma ngaphansi.',
  validationRange: 'Sicela ufake inani eliphakathi kuka-{0} no-{1}.',
  validationMinLength: { one: 'Sicela ufake okungenani {0} uhlamvu.', other: 'Sicela ufake okungenani {0} izinhlamvu.' },
  validationMaxLength: { one: 'Sicela ufake {0} uhlamvu noma ngaphansi.', other: 'Sicela ufake {0} izinhlamvu noma ngaphansi.' },
  validationRangeLength: 'Sicela ufake izinhlamvu eziphakathi kuka-{0} no-{1}.',
  validationNumber: 'Sicela ufake inombolo evumelekile.',
  validationDigits: 'Sicela ufake amadijithi kuphela.',
  validationEmail: 'Sicela ufake ikheli le-imeyili elivumelekile.',
  validationUrl: 'Sicela ufake i-URL evumelekile.',
  validationDate: 'Sicela ufake usuku oluvumelekile.',
  validationDateIso: 'Sicela ufake usuku oluvumelekile (ISO).',
  validationCreditcard: 'Sicela ufake inombolo yekhadi lesikweletu evumelekile.',
  validationTel: 'Sicela ufake inombolo yocingo evumelekile.',
  validationPattern: 'Sicela ufake inani elifanele.',
  validationValidate: 'Sicela ufake inani elifanele.',
});

// "start" and "end" are logical edges: Zulu is left to right.
const EDGES: Readonly<Record<string, string>> = {
  top: 'unqenqema olungenhla',
  bottom: 'unqenqema olungezansi',
  start: 'unqenqema lwesobunxele',
  end: 'unqenqema lwesokudla',
  topStart: 'ikhona elingenhla kwesobunxele',
  topEnd: 'ikhona elingenhla kwesokudla',
  bottomStart: 'ikhona elingezansi kwesobunxele',
  bottomEnd: 'ikhona elingezansi kwesokudla',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Vala',
  moved: (position: { readonly x: number; readonly y: number }): string => `Indawo entsha: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Usayizi omusha: ${size.width} × ${size.height}`,
  resize: 'Shintsha usayizi',
  resizeEdge: (edge: string): string => `Shintsha usayizi (${EDGES[edge] ?? edge})`,
});

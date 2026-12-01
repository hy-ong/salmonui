// Hausa text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Dole ne a cika wannan fili.',
  validationMin: 'Da fatan za a shigar da ƙimar da ta kai {0} ko fiye.',
  validationMax: 'Da fatan za a shigar da ƙimar da ba ta wuce {0} ba.',
  validationRange: 'Da fatan za a shigar da ƙima tsakanin {0} da {1}.',
  validationMinLength: { one: 'Da fatan za a shigar da aƙalla harafi {0}.', other: 'Da fatan za a shigar da aƙalla haruffa {0}.' },
  validationMaxLength: { one: 'Da fatan kada a shigar da fiye da harafi {0}.', other: 'Da fatan kada a shigar da fiye da haruffa {0}.' },
  validationRangeLength: 'Da fatan za a shigar da ƙima mai yawan haruffa tsakanin {0} da {1}.',
  validationNumber: 'Da fatan za a shigar da lamba mai inganci.',
  validationDigits: 'Da fatan za a shigar da alkaluma kawai.',
  validationEmail: 'Da fatan za a shigar da adireshin imel mai inganci.',
  validationUrl: 'Da fatan za a shigar da URL mai inganci.',
  validationDate: 'Da fatan za a shigar da kwanan wata mai inganci.',
  validationDateIso: 'Da fatan za a shigar da kwanan wata mai inganci (ISO).',
  validationCreditcard: 'Da fatan za a shigar da lambar katin kiredit mai inganci.',
  validationTel: 'Da fatan za a shigar da lambar waya mai inganci.',
  validationPattern: 'Da fatan za a shigar da ƙimar da ta dace.',
  validationValidate: 'Da fatan za a shigar da ƙimar da ta dace.',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'gefen sama',
  bottom: 'gefen ƙasa',
  start: 'gefen hagu',
  end: 'gefen dama',
  topStart: 'kusurwar sama ta hagu',
  topEnd: 'kusurwar sama ta dama',
  bottomStart: 'kusurwar ƙasa ta hagu',
  bottomEnd: 'kusurwar ƙasa ta dama',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Rufe',
  moved: (position: { readonly x: number; readonly y: number }): string => `An matsar zuwa ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Sabon girma: ${size.width} × ${size.height}`,
  resize: 'Sauya girma',
  resizeEdge: (edge: string): string => `Sauya girma (${EDGES[edge] ?? edge})`,
});

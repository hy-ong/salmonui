// Tajik (Cyrillic) text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Ин майдон ҳатмист.',
  validationMin: 'Қиматеро ворид кунед, ки аз {0} хурд набошад.',
  validationMax: 'Қиматеро ворид кунед, ки аз {0} калон набошад.',
  validationRange: 'Қиматеро аз {0} то {1} ворид кунед.',
  validationMinLength: 'Ҳадди ақал {0} аломат ворид кунед.',
  validationMaxLength: 'На зиёда аз {0} аломат ворид кунед.',
  validationRangeLength: 'Дарозии қимат бояд аз {0} то {1} аломат бошад.',
  validationNumber: 'Адади дуруст ворид кунед.',
  validationDigits: 'Танҳо рақамҳо ворид кунед.',
  validationEmail: 'Суроғаи дурусти почтаи электронӣ ворид кунед.',
  validationUrl: 'URL-и дуруст ворид кунед.',
  validationDate: 'Санаи дуруст ворид кунед.',
  validationDateIso: 'Санаи дуруст (ISO) ворид кунед.',
  validationCreditcard: 'Рақами дурусти корти кредитӣ ворид кунед.',
  validationTel: 'Рақами дурусти телефон ворид кунед.',
  validationPattern: 'Қимати дуруст ворид кунед.',
  validationValidate: 'Қимати дуруст ворид кунед.',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'канори боло',
  bottom: 'канори поён',
  start: 'канори чап',
  end: 'канори рост',
  topStart: 'кунҷи чапи боло',
  topEnd: 'кунҷи рости боло',
  bottomStart: 'кунҷи чапи поён',
  bottomEnd: 'кунҷи рости поён',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Пӯшидан',
  moved: (position: { readonly x: number; readonly y: number }): string => `Мавқеи нав: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Андозаи нав: ${size.width} × ${size.height}`,
  resize: 'Тағйири андоза',
  resizeEdge: (edge: string): string => `Тағйири андоза (${EDGES[edge] ?? edge})`,
});

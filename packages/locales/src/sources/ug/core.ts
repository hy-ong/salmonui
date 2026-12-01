// Uyghur (Arabic script) text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'بۇ مەيداننى چوقۇم تولدۇرۇش كېرەك.',
  validationMin: 'قىممەت كەم دېگەندە {0} بولۇشى كېرەك.',
  validationMax: 'قىممەت كۆپ بولغاندا {0} بولۇشى كېرەك.',
  validationRange: 'قىممەت {0} بىلەن {1} ئارىسىدا بولۇشى كېرەك.',
  validationMinLength: 'كەم دېگەندە {0} ھەرپ كىرگۈزۈڭ.',
  validationMaxLength: 'كۆپ بولغاندا {0} ھەرپ كىرگۈزۈڭ.',
  validationRangeLength: 'ھەرپ سانى {0} بىلەن {1} ئارىسىدا بولۇشى كېرەك.',
  validationNumber: 'توغرا سان كىرگۈزۈڭ.',
  validationDigits: 'پەقەت رەقەم كىرگۈزۈڭ.',
  validationEmail: 'توغرا ئېلخەت ئادرېسى كىرگۈزۈڭ.',
  validationUrl: 'توغرا URL كىرگۈزۈڭ.',
  validationDate: 'توغرا چېسلا كىرگۈزۈڭ.',
  validationDateIso: 'توغرا چېسلا كىرگۈزۈڭ (ISO).',
  validationCreditcard: 'توغرا كرېدىت كارتا نومۇرى كىرگۈزۈڭ.',
  validationTel: 'توغرا تېلېفون نومۇرى كىرگۈزۈڭ.',
  validationPattern: 'توغرا قىممەت كىرگۈزۈڭ.',
  validationValidate: 'توغرا قىممەت كىرگۈزۈڭ.',
});

// Logical edges named for right-to-left text (`start` is the right edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'ئۈستى گىرۋەك',
  bottom: 'ئاستى گىرۋەك',
  start: 'ئوڭ گىرۋەك',
  end: 'سول گىرۋەك',
  topStart: 'ئوڭ ئۈستى بۇلۇڭ',
  topEnd: 'سول ئۈستى بۇلۇڭ',
  bottomStart: 'ئوڭ ئاستى بۇلۇڭ',
  bottomEnd: 'سول ئاستى بۇلۇڭ',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'تاقاش',
  moved: (position: { readonly x: number; readonly y: number }): string => `يېڭى ئورنى: ${position.x}، ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `يېڭى چوڭلۇقى: ${size.width} × ${size.height}`,
  resize: 'چوڭلۇقىنى ئۆزگەرتىش',
  resizeEdge: (edge: string): string => `چوڭلۇقىنى ئۆزگەرتىش (${EDGES[edge] ?? edge})`,
});

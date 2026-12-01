// Scottish Gaelic text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Feumaidh tu an raon seo a lìonadh.',
  validationMin: 'Cuir a-steach luach a tha nas motha na {0} no co-ionnann ris.',
  validationMax: 'Cuir a-steach luach a tha nas lugha na {0} no co-ionnann ris.',
  validationRange: 'Cuir a-steach luach eadar {0} agus {1}.',
  validationMinLength: {
    one: 'Cuir a-steach {0} charactar air a’ char as lugha.',
    two: 'Cuir a-steach {0} charactar air a’ char as lugha.',
    few: 'Cuir a-steach {0} caractaran air a’ char as lugha.',
    other: 'Cuir a-steach {0} caractar air a’ char as lugha.',
  },
  validationMaxLength: {
    one: 'Cuir a-steach {0} charactar air a’ char as motha.',
    two: 'Cuir a-steach {0} charactar air a’ char as motha.',
    few: 'Cuir a-steach {0} caractaran air a’ char as motha.',
    other: 'Cuir a-steach {0} caractar air a’ char as motha.',
  },
  validationRangeLength: {
    one: 'Cuir a-steach luach eadar {0} agus {1} charactar a dh’fhaid.',
    two: 'Cuir a-steach luach eadar {0} agus {1} charactar a dh’fhaid.',
    few: 'Cuir a-steach luach eadar {0} agus {1} caractaran a dh’fhaid.',
    other: 'Cuir a-steach luach eadar {0} agus {1} caractar a dh’fhaid.',
  },
  validationNumber: 'Cuir a-steach àireamh dhligheach.',
  validationDigits: 'Na cuir a-steach ach figearan.',
  validationEmail: 'Cuir a-steach seòladh puist-d dligheach.',
  validationUrl: 'Cuir a-steach URL dligheach.',
  validationDate: 'Cuir a-steach ceann-là dligheach.',
  validationDateIso: 'Cuir a-steach ceann-là dligheach (ISO).',
  validationCreditcard: 'Cuir a-steach àireamh cairt-chreideis dhligheach.',
  validationTel: 'Cuir a-steach àireamh fòn dhligheach.',
  validationPattern: 'Cuir a-steach luach ceart.',
  validationValidate: 'Cuir a-steach luach ceart.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'an t-oir gu h-àrd',
  bottom: 'an t-oir gu h-ìosal',
  start: 'an t-oir clì',
  end: 'an t-oir deas',
  topStart: 'an oisean chlì gu h-àrd',
  topEnd: 'an oisean dheas gu h-àrd',
  bottomStart: 'an oisean chlì gu h-ìosal',
  bottomEnd: 'an oisean dheas gu h-ìosal',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Dùin',
  moved: (position: { readonly x: number; readonly y: number }): string => `Air a ghluasad gu ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Am meud ùr: ${size.width} × ${size.height}`,
  resize: 'Atharraich am meud',
  // Logical edges named for left-to-right text (`start` is the left edge).
  resizeEdge: (edge: string): string => `Atharraich am meud (${EDGES[edge] ?? edge})`,
});

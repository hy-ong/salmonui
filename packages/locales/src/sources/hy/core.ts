// Armenian (Eastern) text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Այս դաշտը պարտադիր է։',
  validationMin: 'Մուտքագրեք թույլատրելի արժեք։ Նվազագույնը՝ {0}։',
  validationMax: 'Մուտքագրեք թույլատրելի արժեք։ Առավելագույնը՝ {0}։',
  validationRange: 'Մուտքագրեք թույլատրելի արժեք։ Նվազագույնը՝ {0}, առավելագույնը՝ {1}։',
  validationMinLength: 'Մուտքագրեք առնվազն {0} նիշ։',
  validationMaxLength: 'Մուտքագրեք առավելագույնը {0} նիշ։',
  validationRangeLength: 'Մուտքագրեք արժեք, որի երկարությունը {0}–{1} նիշ է։',
  validationNumber: 'Մուտքագրեք վավեր թիվ։',
  validationDigits: 'Մուտքագրեք միայն թվանշաններ։',
  validationEmail: 'Մուտքագրեք էլփոստի վավեր հասցե։',
  validationUrl: 'Մուտքագրեք վավեր URL հասցե։',
  validationDate: 'Մուտքագրեք վավեր ամսաթիվ։',
  validationDateIso: 'Մուտքագրեք վավեր ամսաթիվ (ISO)։',
  validationCreditcard: 'Մուտքագրեք վարկային քարտի վավեր համար։',
  validationTel: 'Մուտքագրեք վավեր հեռախոսահամար։',
  validationPattern: 'Մուտքագրեք ճիշտ արժեք։',
  validationValidate: 'Մուտքագրեք ճիշտ արժեք։',
});

// "start" and "end" are logical edges: Armenian is left to right.
const EDGES: Readonly<Record<string, string>> = {
  top: 'վերևի եզր',
  bottom: 'ներքևի եզր',
  start: 'ձախ եզր',
  end: 'աջ եզր',
  topStart: 'վերևի ձախ անկյուն',
  topEnd: 'վերևի աջ անկյուն',
  bottomStart: 'ներքևի ձախ անկյուն',
  bottomEnd: 'ներքևի աջ անկյուն',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Փակել',
  moved: (position: { readonly x: number; readonly y: number }): string => `Նոր դիրքը՝ ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Նոր չափը՝ ${size.width} × ${size.height}`,
  resize: 'Փոխել չափը',
  resizeEdge: (edge: string): string => `Փոխել չափը (${EDGES[edge] ?? edge})`,
});

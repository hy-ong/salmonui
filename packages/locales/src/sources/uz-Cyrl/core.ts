// Uzbek (Cyrillic) text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Бу майдон тўлдирилиши шарт.',
  validationMin: 'Қиймат камида {0} бўлиши керак.',
  validationMax: 'Қиймат кўпи билан {0} бўлиши керак.',
  validationRange: 'Қиймат {0} ва {1} оралиғида бўлиши керак.',
  validationMinLength: 'Камида {0} та белги киритинг.',
  validationMaxLength: 'Кўпи билан {0} та белги киритинг.',
  validationRangeLength: 'Белгилар сони {0} ва {1} оралиғида бўлиши керак.',
  validationNumber: 'Тўғри сон киритинг.',
  validationDigits: 'Фақат рақамлар киритинг.',
  validationEmail: 'Тўғри электрон почта манзилини киритинг.',
  validationUrl: 'Тўғри URL киритинг.',
  validationDate: 'Тўғри сана киритинг.',
  validationDateIso: 'Тўғри сана киритинг (ISO).',
  validationCreditcard: 'Тўғри кредит карта рақамини киритинг.',
  validationTel: 'Тўғри телефон рақамини киритинг.',
  validationPattern: 'Тўғри қиймат киритинг.',
  validationValidate: 'Тўғри қиймат киритинг.',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'юқори чет',
  bottom: 'пастки чет',
  start: 'чап чет',
  end: 'ўнг чет',
  topStart: 'юқори чап бурчак',
  topEnd: 'юқори ўнг бурчак',
  bottomStart: 'пастки чап бурчак',
  bottomEnd: 'пастки ўнг бурчак',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Ёпиш',
  moved: (position: { readonly x: number; readonly y: number }): string => `Янги жойлашув: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Янги ўлчам: ${size.width} × ${size.height}`,
  resize: 'Ўлчамини ўзгартириш',
  resizeEdge: (edge: string): string => `Ўлчамини ўзгартириш (${EDGES[edge] ?? edge})`,
});

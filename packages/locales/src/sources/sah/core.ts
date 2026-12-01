// Sakha (Yakut) text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Бу хонууну толоруу булгуччулаах.',
  validationMin: 'Бука диэн, {0} эбэтэр онтон улахан суолтаны киллэриҥ.',
  validationMax: 'Бука диэн, {0} эбэтэр онтон кыра суолтаны киллэриҥ.',
  validationRange: 'Бука диэн, {0} уонна {1} икки ардыларынааҕы суолтаны киллэриҥ.',
  validationMinLength: 'Бука диэн, саатар {0} бэлиэни киллэриҥ.',
  validationMaxLength: 'Бука диэн, {0} бэлиэттэн элбэҕи киллэримэҥ.',
  validationRangeLength: 'Бука диэн, уһуна {0} – {1} бэлиэ буолар суолтаны киллэриҥ.',
  validationNumber: 'Бука диэн, сөптөөх ахсааны киллэриҥ.',
  validationDigits: 'Бука диэн, сыыппараны эрэ киллэриҥ.',
  validationEmail: 'Бука диэн, сөптөөх электроннай почта аадырыһын киллэриҥ.',
  validationUrl: 'Бука диэн, сөптөөх URL киллэриҥ.',
  validationDate: 'Бука диэн, сөптөөх күнү-ыйы киллэриҥ.',
  validationDateIso: 'Бука диэн, сөптөөх күнү-ыйы киллэриҥ (ISO).',
  validationCreditcard: 'Бука диэн, сөптөөх кредитнэй каарта нүөмэрин киллэриҥ.',
  validationTel: 'Бука диэн, сөптөөх төлөпүөн нүөмэрин киллэриҥ.',
  validationPattern: 'Бука диэн, сөптөөх суолтаны киллэриҥ.',
  validationValidate: 'Бука диэн, сөптөөх суолтаны киллэриҥ.',
});

// The edges and corners a dialog is resized from.
const EDGES: Readonly<Record<string, string>> = {
  top: 'үөһээ кыраай',
  bottom: 'аллараа кыраай',
  start: 'саҕаланар кыраай',
  end: 'бүтэр кыраай',
  topStart: 'үөһээ саҕаланар муннук',
  topEnd: 'үөһээ бүтэр муннук',
  bottomStart: 'аллараа саҕаланар муннук',
  bottomEnd: 'аллараа бүтэр муннук',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Сабыы',
  moved: (position: { readonly x: number; readonly y: number }): string => `Көһөрүлүннэ: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Саҥа кээмэйэ: ${size.width} × ${size.height}`,
  resize: 'Кээмэйин уларытыы',
  resizeEdge: (edge: string): string => `Кээмэйин уларытыы (${EDGES[edge] ?? edge})`,
});

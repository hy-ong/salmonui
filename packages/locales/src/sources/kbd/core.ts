// Kabardian text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'щыгу',
  bottom: 'щӀагъ',
  start: 'сэмэгу',
  end: 'ижьырабгъу',
  topStart: 'щыгу, сэмэгу',
  topEnd: 'щыгу, ижьырабгъу',
  bottomStart: 'щӀагъ, сэмэгу',
  bottomEnd: 'щӀагъ, ижьырабгъу',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Мы щӀыпӀэр гъэнщӀын хуейщ.',
  validationMin: 'Мыхьэнэр {0} нэхърэ мынэхъ мащӀэу итхэ.',
  validationMax: 'Мыхьэнэр {0} нэхърэ мынэхъыбэу итхэ.',
  validationRange: 'Мыхьэнэр {0} – {1} я зэхуакум дэлъу итхэ.',
  validationMinLength: 'Дамыгъэ {0} нэхърэ мынэхъ мащӀэу итхэ.',
  validationMaxLength: 'Дамыгъэ {0} нэхърэ мынэхъыбэу итхэ.',
  validationRangeLength: 'Дамыгъэхэм я бжыгъэр {0} – {1} я зэхуакум дэлъын хуейщ.',
  validationNumber: 'Бжыгъэ тэмэм итхэ.',
  validationDigits: 'Цифрэхэр закъуэ итхэ.',
  validationEmail: 'Электрон почтэм и адрес тэмэм итхэ.',
  validationUrl: 'URL тэмэм итхэ.',
  validationDate: 'Датэ тэмэм итхэ.',
  validationDateIso: 'Датэ тэмэм итхэ (ISO).',
  validationCreditcard: 'Кредит картэм и номер тэмэм итхэ.',
  validationTel: 'Телефоным и номер тэмэм итхэ.',
  validationPattern: 'Мыхьэнэ тэмэм итхэ.',
  validationValidate: 'Мыхьэнэ тэмэм итхэ.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'ЗэхуэщӀ',
  moved: (position: { readonly x: number; readonly y: number }): string => `ЯгъэкӀуэтащ: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Инагъыр: ${size.width} × ${size.height}`,
  resize: 'Инагъыр зэхъуэкӀ',
  resizeEdge: (edge: string): string => `Инагъыр зэхъуэкӀ (${EDGES[edge] ?? edge})`,
});

// Adyghe text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'шъхьагъ',
  bottom: 'чӀэгъ',
  start: 'сэмэгу',
  end: 'джабгъу',
  topStart: 'шъхьагъ, сэмэгу',
  topEnd: 'шъхьагъ, джабгъу',
  bottomStart: 'чӀэгъ, сэмэгу',
  bottomEnd: 'чӀэгъ, джабгъу',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Мы чӀыпӀэр гъэнэфэн фае.',
  validationMin: 'Мыхьанэр {0} нахьи нахь макӀэ мыхъоу хэтх.',
  validationMax: 'Мыхьанэр {0} нахьи нахь бэ мыхъоу хэтх.',
  validationRange: 'Мыхьанэр {0} – {1} азыфагу дэлъэу хэтх.',
  validationMinLength: 'Тамыгъэ {0} нахьи нахь макӀэ мыхъоу хэтх.',
  validationMaxLength: 'Тамыгъэ {0} нахьи нахь бэ мыхъоу хэтх.',
  validationRangeLength: 'Тамыгъэхэм япчъагъэ {0} – {1} азыфагу дэлъын фае.',
  validationNumber: 'Пчъагъэ тэрэз хэтх.',
  validationDigits: 'Цифрэхэр ныӀэп хэтх.',
  validationEmail: 'Электрон почтэм иадрес тэрэз хэтх.',
  validationUrl: 'URL тэрэз хэтх.',
  validationDate: 'Датэ тэрэз хэтх.',
  validationDateIso: 'Датэ тэрэз хэтх (ISO).',
  validationCreditcard: 'Кредит картэм иномер тэрэз хэтх.',
  validationTel: 'Телефоным иномер тэрэз хэтх.',
  validationPattern: 'Мыхьанэ тэрэз хэтх.',
  validationValidate: 'Мыхьанэ тэрэз хэтх.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'ЗэфашӀ',
  moved: (position: { readonly x: number; readonly y: number }): string => `АгъэкӀотагъ: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Инагъыр: ${size.width} × ${size.height}`,
  resize: 'Инагъыр зэблэхъу',
  resizeEdge: (edge: string): string => `Инагъыр зэблэхъу (${EDGES[edge] ?? edge})`,
});

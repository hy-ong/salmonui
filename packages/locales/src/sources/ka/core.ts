// Georgian (Mkhedruli) text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'ამ ველის შევსება სავალდებულოა.',
  validationMin: 'მნიშვნელობა უნდა იყოს მინიმუმ {0}.',
  validationMax: 'მნიშვნელობა უნდა იყოს მაქსიმუმ {0}.',
  validationRange: 'შეიყვანეთ მნიშვნელობა დიაპაზონიდან {0} – {1}.',
  validationMinLength: 'შეიყვანეთ მინიმუმ {0} სიმბოლო.',
  validationMaxLength: 'შეიყვანეთ მაქსიმუმ {0} სიმბოლო.',
  validationRangeLength: 'სიმბოლოების დასაშვები რაოდენობაა {0} – {1}.',
  validationNumber: 'შეიყვანეთ სწორი რიცხვი.',
  validationDigits: 'შეიყვანეთ მხოლოდ ციფრები.',
  validationEmail: 'შეიყვანეთ ელფოსტის სწორი მისამართი.',
  validationUrl: 'შეიყვანეთ სწორი URL.',
  validationDate: 'შეიყვანეთ სწორი თარიღი.',
  validationDateIso: 'შეიყვანეთ სწორი თარიღი (ISO).',
  validationCreditcard: 'შეიყვანეთ საკრედიტო ბარათის სწორი ნომერი.',
  validationTel: 'შეიყვანეთ ტელეფონის სწორი ნომერი.',
  validationPattern: 'შეიყვანეთ სწორი მნიშვნელობა.',
  validationValidate: 'შეიყვანეთ სწორი მნიშვნელობა.',
});

const EDGES: Readonly<Record<string, string>> = {
  top: 'ზედა კიდე',
  bottom: 'ქვედა კიდე',
  start: 'საწყისი კიდე',
  end: 'ბოლო კიდე',
  topStart: 'ზედა საწყისი კუთხე',
  topEnd: 'ზედა ბოლო კუთხე',
  bottomStart: 'ქვედა საწყისი კუთხე',
  bottomEnd: 'ქვედა ბოლო კუთხე',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'დახურვა',
  moved: (position: { readonly x: number; readonly y: number }): string => `ახალი მდებარეობა: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `ახალი ზომა: ${size.width} × ${size.height}`,
  resize: 'ზომის შეცვლა',
  resizeEdge: (edge: string): string => `ზომის შეცვლა (${EDGES[edge] ?? edge})`,
});

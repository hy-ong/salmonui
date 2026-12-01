// Buryat text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

const EDGES: Readonly<Record<string, string>> = {
  top: 'дээдэ хизаар',
  bottom: 'доодо хизаар',
  start: 'эхинэй хизаар',
  end: 'түгэсхэлэй хизаар',
  topStart: 'дээдэ эхинэй булан',
  topEnd: 'дээдэ түгэсхэлэй булан',
  bottomStart: 'доодо эхинэй булан',
  bottomEnd: 'доодо түгэсхэлэй булан',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Энэ поле заабол бүглэгдэхэ ёһотой.',
  validationMin: 'Удха {0} али түүнһээ ехэ байха ёһотой.',
  validationMax: 'Удха {0} али түүнһээ бага байха ёһотой.',
  validationRange: 'Удха {0} ба {1} хоорондо байха ёһотой.',
  validationMinLength: 'Үсөөндөө {0} тэмдэгэ оруулагты.',
  validationMaxLength: 'Олондоо {0} тэмдэгэ оруулагты.',
  validationRangeLength: 'Уртань {0} ба {1} тэмдэгэй хоорондо байха удха оруулагты.',
  validationNumber: 'Зүб тоо оруулагты.',
  validationDigits: 'Гансал цифрэ оруулагты.',
  validationEmail: 'Зүб электрон почтын хаяг оруулагты.',
  validationUrl: 'Зүб URL хаяг оруулагты.',
  validationDate: 'Зүб дата оруулагты.',
  validationDateIso: 'Зүб дата оруулагты (ISO).',
  validationCreditcard: 'Зүб кредит картын дугаар оруулагты.',
  validationTel: 'Зүб утаһанай дугаар оруулагты.',
  validationPattern: 'Зүб удха оруулагты.',
  validationValidate: 'Зүб удха оруулагты.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Хааха',
  moved: (position: { readonly x: number; readonly y: number }): string => `Зөөгдөө: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Хэмжээн хубилгагдаа: ${size.width} × ${size.height}`,
  resize: 'Хэмжээ хубилгаха',
  resizeEdge: (edge: string): string => `Хэмжээ хубилгаха (${EDGES[edge] ?? edge})`,
});

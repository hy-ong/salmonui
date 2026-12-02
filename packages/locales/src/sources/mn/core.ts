// Mongolian (Cyrillic script) text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

const EDGES: Readonly<Record<string, string>> = {
  top: 'дээд тал',
  bottom: 'доод тал',
  start: 'эхлэл тал',
  end: 'төгсгөл тал',
  topStart: 'дээд эхлэл булан',
  topEnd: 'дээд төгсгөл булан',
  bottomStart: 'доод эхлэл булан',
  bottomEnd: 'доод төгсгөл булан',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Энэ талбарыг заавал бөглөнө.',
  validationMin: '{0} эсвэл түүнээс их утга оруулна уу.',
  validationMax: '{0} эсвэл түүнээс бага утга оруулна уу.',
  validationRange: '{0} ба {1} хоорондох утга оруулна уу.',
  validationMinLength: 'Хамгийн багадаа {0} тэмдэгт оруулна уу.',
  validationMaxLength: 'Хамгийн ихдээ {0} тэмдэгт оруулна уу.',
  validationRangeLength: 'Хамгийн багадаа {0}, хамгийн ихдээ {1} тэмдэгт оруулна уу.',
  validationNumber: 'Зөв тоо оруулна уу.',
  validationDigits: 'Зөвхөн цифр оруулна уу.',
  validationEmail: 'Зөв имэйл хаяг оруулна уу.',
  validationUrl: 'Зөв URL оруулна уу.',
  validationDate: 'Зөв огноо оруулна уу.',
  validationDateIso: 'Зөв огноо оруулна уу (ISO).',
  validationCreditcard: 'Кредит картын зөв дугаар оруулна уу.',
  validationTel: 'Утасны зөв дугаар оруулна уу.',
  validationPattern: 'Зөв утга оруулна уу.',
  validationValidate: 'Зөв утга оруулна уу.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Хаах',
  moved: (position: { readonly x: number; readonly y: number }): string => `Шинэ байрлал: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Шинэ хэмжээ: ${size.width} × ${size.height}`,
  resize: 'Хэмжээг өөрчлөх',
  resizeEdge: (edge: string): string => `Хэмжээг өөрчлөх (${EDGES[edge] ?? edge})`,
});

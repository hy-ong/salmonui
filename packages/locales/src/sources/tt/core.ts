// Tatar text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'Бу кырны тутыру мәҗбүри.',
  validationMin: 'Зинһар, {0} яки аннан зуррак кыйммәт кертегез.',
  validationMax: 'Зинһар, {0} яки аннан кечерәк кыйммәт кертегез.',
  validationRange: 'Зинһар, {0} белән {1} арасындагы кыйммәт кертегез.',
  validationMinLength: 'Зинһар, кимендә {0} символ кертегез.',
  validationMaxLength: 'Зинһар, күп дигәндә {0} символ кертегез.',
  validationRangeLength: 'Зинһар, озынлыгы {0} – {1} символ булган кыйммәт кертегез.',
  validationNumber: 'Зинһар, дөрес сан кертегез.',
  validationDigits: 'Зинһар, цифрлар гына кертегез.',
  validationEmail: 'Зинһар, дөрес электрон почта адресы кертегез.',
  validationUrl: 'Зинһар, дөрес URL кертегез.',
  validationDate: 'Зинһар, дөрес дата кертегез.',
  validationDateIso: 'Зинһар, дөрес дата кертегез (ISO).',
  validationCreditcard: 'Зинһар, дөрес кредит картасы номерын кертегез.',
  validationTel: 'Зинһар, дөрес телефон номерын кертегез.',
  validationPattern: 'Зинһар, дөрес кыйммәт кертегез.',
  validationValidate: 'Зинһар, дөрес кыйммәт кертегез.',
});

// The edges and corners a dialog is resized from.
const EDGES: Readonly<Record<string, string>> = {
  top: 'өске кырый',
  bottom: 'аскы кырый',
  start: 'башлангыч кырый',
  end: 'ахыргы кырый',
  topStart: 'өске башлангыч почмак',
  topEnd: 'өске ахыргы почмак',
  bottomStart: 'аскы башлангыч почмак',
  bottomEnd: 'аскы ахыргы почмак',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'Ябу',
  moved: (position: { readonly x: number; readonly y: number }): string => `Күчерелде: ${position.x}, ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `Яңа зурлык: ${size.width} × ${size.height}`,
  resize: 'Зурлыкны үзгәртү',
  resizeEdge: (edge: string): string => `Зурлыкны үзгәртү (${EDGES[edge] ?? edge})`,
});

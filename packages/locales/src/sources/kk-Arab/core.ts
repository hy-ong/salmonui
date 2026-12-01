// Kazakh (Arabic script, as written in China) text of the @salmonui/core families.
import type { LocalePack } from '../../locale-pack.js';

const EDGES: Readonly<Record<string, string>> = {
  top: 'جوعارعى شەتى',
  bottom: 'تومەنگى شەتى',
  start: 'باس جاعى',
  end: 'سوڭعى جاعى',
  topStart: 'جوعارعى باس بۇرىشى',
  topEnd: 'جوعارعى سوڭعى بۇرىشى',
  bottomStart: 'تومەنگى باس بۇرىشى',
  bottomEnd: 'تومەنگى سوڭعى بۇرىشى',
};

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'بۇل ٴورىستى تولتىرۋ مىندەتتى.',
  validationMin: '{0} نەمەسە ودان ۇلكەن ٴمان ەنگىزىڭىز.',
  validationMax: '{0} نەمەسە ودان كىشى ٴمان ەنگىزىڭىز.',
  validationRange: '{0} جانە {1} ارالىعىنداعى ٴماندى ەنگىزىڭىز.',
  validationMinLength: 'كەمىندە {0} تاڭبا ەنگىزىڭىز.',
  validationMaxLength: 'ەڭ كوبى {0} تاڭبا ەنگىزىڭىز.',
  validationRangeLength: 'كەمىندە {0}، ەڭ كوبى {1} تاڭبا ەنگىزىڭىز.',
  validationNumber: 'جارامدى سان ەنگىزىڭىز.',
  validationDigits: 'تەك تسيفرلاردى ەنگىزىڭىز.',
  validationEmail: 'جارامدى ەلەكتروندىق پوشتا مەكەنجايىن ەنگىزىڭىز.',
  validationUrl: 'جارامدى URL مەكەنجايىن ەنگىزىڭىز.',
  validationDate: 'جارامدى كۇندى ەنگىزىڭىز.',
  validationDateIso: 'جارامدى كۇندى ەنگىزىڭىز (ISO).',
  validationCreditcard: 'نەسيە كارتاسىنىڭ جارامدى ٴنومىرىن ەنگىزىڭىز.',
  validationTel: 'جارامدى تەلەفون ٴنومىرىن ەنگىزىڭىز.',
  validationPattern: 'دۇرىس ٴمان ەنگىزىڭىز.',
  validationValidate: 'دۇرىس ٴمان ەنگىزىڭىز.',
});

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'جابۋ',
  moved: (position: { readonly x: number; readonly y: number }): string => `جاڭا ورنى: ${position.x}، ${position.y}`,
  resized: (size: { readonly width: number; readonly height: number }): string => `جاڭا ولشەمى: ${size.width} × ${size.height}`,
  resize: 'ولشەمىن وزگەرتۋ',
  resizeEdge: (edge: string): string => `ولشەمىن وزگەرتۋ (${EDGES[edge] ?? edge})`,
});

// Shan text of the @salmonui/core families: the shared form field validation
// messages and the dialog core. Shan has no plural forms.

import type { LocalePack } from '../../locale-pack.js';

/** Validation messages of every form field; `{0}` / `{1}` are the rule arguments. */
export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'ၶွင်ႈၼႆႉ လူဝ်ႇသႂ်ႇ။',
  validationMin: 'ၶႅၼ်းတေႃႈ သႂ်ႇၵႃႈ ဢၼ်ၼမ်လိူဝ် {0} ႁိုဝ် ၽဵင်ႇၵၼ်တင်း {0}။',
  validationMax: 'ၶႅၼ်းတေႃႈ သႂ်ႇၵႃႈ ဢၼ်ဢေႇလိူဝ် {0} ႁိုဝ် ၽဵင်ႇၵၼ်တင်း {0}။',
  validationRange: 'ၶႅၼ်းတေႃႈ သႂ်ႇၵႃႈ ၼႂ်းၵႄႈ {0} လႄႈ {1}။',
  validationMinLength: { other: 'ၶႅၼ်းတေႃႈ သႂ်ႇ ဢေႇသုတ်း {0} တူဝ်လိၵ်ႈ။' },
  validationMaxLength: { other: 'ၶႅၼ်းတေႃႈ သႂ်ႇ ဢမ်ႇလိူဝ် {0} တူဝ်လိၵ်ႈ။' },
  validationRangeLength: { other: 'ၶႅၼ်းတေႃႈ သႂ်ႇၵႃႈ ဢၼ်ယၢဝ်း {0} ထိုင် {1} တူဝ်လိၵ်ႈ။' },
  validationNumber: 'ၶႅၼ်းတေႃႈ သႂ်ႇ တူဝ်ၼပ်ႉ ဢၼ်ထုၵ်ႇမႅၼ်ႈ။',
  validationDigits: 'ၶႅၼ်းတေႃႈ သႂ်ႇ တူဝ်ၼပ်ႉၵူၺ်း။',
  validationEmail: 'ၶႅၼ်းတေႃႈ သႂ်ႇ တီႈယူႇ ဢီးမေးလ် ဢၼ်ထုၵ်ႇမႅၼ်ႈ။',
  validationUrl: 'ၶႅၼ်းတေႃႈ သႂ်ႇ URL ဢၼ်ထုၵ်ႇမႅၼ်ႈ။',
  validationDate: 'ၶႅၼ်းတေႃႈ သႂ်ႇ ဝၼ်းထီ ဢၼ်ထုၵ်ႇမႅၼ်ႈ။',
  validationDateIso: 'ၶႅၼ်းတေႃႈ သႂ်ႇ ဝၼ်းထီ (ISO) ဢၼ်ထုၵ်ႇမႅၼ်ႈ။',
  validationCreditcard: 'ၶႅၼ်းတေႃႈ သႂ်ႇ မၢႆၶတ်ႉ ၶရႅတ်ႇတိတ်ႉ ဢၼ်ထုၵ်ႇမႅၼ်ႈ။',
  validationTel: 'ၶႅၼ်းတေႃႈ သႂ်ႇ မၢႆၾူၼ်း ဢၼ်ထုၵ်ႇမႅၼ်ႈ။',
  validationPattern: 'ၶႅၼ်းတေႃႈ သႂ်ႇၵႃႈ ဢၼ်ထုၵ်ႇ။',
  validationValidate: 'ၶႅၼ်းတေႃႈ သႂ်ႇၵႃႈ ဢၼ်ထုၵ်ႇ။',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'ႁိမ်းၼိူဝ်',
  bottom: 'ႁိမ်းတႂ်ႈ',
  start: 'ႁိမ်းသၢႆႉ',
  end: 'ႁိမ်းၶႂႃ',
  topStart: 'ၸဵင်ႇၼိူဝ် ၽၢႆႇသၢႆႉ',
  topEnd: 'ၸဵင်ႇၼိူဝ် ၽၢႆႇၶႂႃ',
  bottomStart: 'ၸဵင်ႇတႂ်ႈ ၽၢႆႇသၢႆႉ',
  bottomEnd: 'ၸဵင်ႇတႂ်ႈ ၽၢႆႇၶႂႃ',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'ပိၵ်ႉ',
  moved: (position: { readonly x: number; readonly y: number }): string => `ၶၢႆႉၵႂႃႇ ${position.x}၊ ${position.y} ယဝ်ႉ`,
  resized: (size: { readonly width: number; readonly height: number }): string => `လႅၵ်ႈတၢင်းယႂ်ႇ ပဵၼ် ${size.width} × ${size.height} ယဝ်ႉ`,
  resize: 'လႅၵ်ႈတၢင်းယႂ်ႇ',
  resizeEdge: (edge: string): string => `လႅၵ်ႈတၢင်းယႂ်ႇ (${EDGES[edge] ?? edge})`,
});

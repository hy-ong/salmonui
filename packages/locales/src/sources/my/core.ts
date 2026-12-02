// Burmese text of the @salmonui/core families.

import type { LocalePack } from '../../locale-pack.js';

export const validation: LocalePack['validation'] = /* @__PURE__ */ Object.freeze({
  validationRequired: 'ဤအကွက်ကို ဖြည့်ရန် လိုအပ်သည်။',
  validationMin: '{0} သို့မဟုတ် ၎င်းထက်ကြီးသော တန်ဖိုးကို ထည့်ပါ။',
  validationMax: '{0} သို့မဟုတ် ၎င်းထက်ငယ်သော တန်ဖိုးကို ထည့်ပါ။',
  validationRange: '{0} နှင့် {1} ကြားရှိ တန်ဖိုးကို ထည့်ပါ။',
  validationMinLength: 'စာလုံး အနည်းဆုံး {0} လုံး ထည့်ပါ။',
  validationMaxLength: 'စာလုံး {0} လုံးထက် ပို၍ မထည့်ပါနှင့်။',
  validationRangeLength: 'စာလုံး {0} လုံးမှ {1} လုံးအထိ ထည့်ပါ။',
  validationNumber: 'မှန်ကန်သော ကိန်းဂဏန်းကို ထည့်ပါ။',
  validationDigits: 'ဂဏန်းများကိုသာ ထည့်ပါ။',
  validationEmail: 'မှန်ကန်သော အီးမေးလ်လိပ်စာကို ထည့်ပါ။',
  validationUrl: 'မှန်ကန်သော URL ကို ထည့်ပါ။',
  validationDate: 'မှန်ကန်သော ရက်စွဲကို ထည့်ပါ။',
  validationDateIso: 'မှန်ကန်သော ရက်စွဲ (ISO) ကို ထည့်ပါ။',
  validationCreditcard: 'မှန်ကန်သော ခရက်ဒစ်ကတ်နံပါတ်ကို ထည့်ပါ။',
  validationTel: 'မှန်ကန်သော ဖုန်းနံပါတ်ကို ထည့်ပါ။',
  validationPattern: 'မှန်ကန်သော တန်ဖိုးကို ထည့်ပါ။',
  validationValidate: 'မှန်ကန်သော တန်ဖိုးကို ထည့်ပါ။',
});

// Logical edges named for left-to-right text (`start` is the left edge).
const EDGES: Readonly<Record<string, string>> = {
  top: 'အပေါ်ဘက်အနား',
  bottom: 'အောက်ဘက်အနား',
  start: 'ဘယ်ဘက်အနား',
  end: 'ညာဘက်အနား',
  topStart: 'ဘယ်ဘက်အပေါ်ထောင့်',
  topEnd: 'ညာဘက်အပေါ်ထောင့်',
  bottomStart: 'ဘယ်ဘက်အောက်ထောင့်',
  bottomEnd: 'ညာဘက်အောက်ထောင့်',
};

export const dialog: LocalePack['dialog'] = /* @__PURE__ */ Object.freeze({
  close: 'ပိတ်ရန်',
  moved: (position: { readonly x: number; readonly y: number }): string => `${position.x}, ${position.y} သို့ ရွှေ့ပြီးပါပြီ`,
  resized: (size: { readonly width: number; readonly height: number }): string => `အရွယ်အစားကို ${size.width} × ${size.height} သို့ ပြောင်းပြီးပါပြီ`,
  resize: 'အရွယ်အစား ပြောင်းရန်',
  resizeEdge: (edge: string): string => `အရွယ်အစား ပြောင်းရန် (${EDGES[edge] ?? edge})`,
});

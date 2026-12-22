// Burmese text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'မိတ္တူကူးရန်',
  copied: 'မိတ္တူကူးပြီးပါပြီ',
  expand: 'ဖြန့်ရန်',
  collapse: 'ခေါက်ရန်',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'ဒေတာ မရှိပါ',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'အရွယ်အစား ပြောင်းရန်',
  collapsePane: 'ခေါက်ရန်',
  expandPane: 'ဖြန့်ရန်',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'အကန့်',
  instructions: 'အကန့်ကို ကောက်ယူရန် Enter သို့မဟုတ် Space ကို နှိပ်ပါ။ ရွှေ့ရန် မြားခလုတ်များ၊ အရွယ်အစား ပြောင်းရန် Shift နှင့် မြားခလုတ်များ၊ ချရန် Enter သို့မဟုတ် Space၊ မလုပ်တော့ရန် Escape ကို နှိပ်ပါ။',
  grabbed: '{label} ကို အတန်း {row}၊ ကော်လံ {column} မှ ကောက်ယူပြီးပါပြီ။',
  moved: '{label} ကို အတန်း {row}၊ ကော်လံ {column} သို့ ရွှေ့ပြီးပါပြီ။',
  resized: '{label} ၏ အရွယ်အစားကို {width} × {height} သို့ ပြောင်းပြီးပါပြီ။',
  dropped: '{label} ကို အတန်း {row}၊ ကော်လံ {column} တွင် ချပြီးပါပြီ။',
  cancelled: '{label} ကို အတန်း {row}၊ ကော်လံ {column} သို့ ပြန်ထားပြီးပါပြီ။',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'အစမ်းကြည့်ရန်',
  close: 'ပိတ်ရန်',
  previous: 'ယခင်',
  next: 'နောက်',
  zoomIn: 'ချဲ့ကြည့်ရန်',
  zoomOut: 'ချုံ့ကြည့်ရန်',
  rotateLeft: 'ဘယ်ဘက်သို့ လှည့်ရန်',
  rotateRight: 'ညာဘက်သို့ လှည့်ရန်',
  flipHorizontal: 'အလျားလိုက် လှန်ရန်',
  flipVertical: 'ဒေါင်လိုက် လှန်ရန်',
  reset: 'မူလအတိုင်း ပြန်ထားရန်',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'အောင်မြင်မှု',
  error: 'အမှား',
  info: 'အချက်အလက်',
  warning: 'သတိပေးချက်',
  notFound: 'စာမျက်နှာ မတွေ့ပါ',
  forbidden: 'ဝင်ရောက်ခွင့် ငြင်းပယ်ခံရသည်',
  serverError: 'ဆာဗာ အမှား',
});

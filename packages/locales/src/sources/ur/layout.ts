// Urdu text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'کاپی کریں',
  copied: 'کاپی ہو گیا',
  expand: 'پھیلائیں',
  collapse: 'سمیٹیں',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'کوئی ڈیٹا نہیں',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'سائز تبدیل کریں',
  collapsePane: 'سمیٹیں',
  expandPane: 'پھیلائیں',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'پینل',
  instructions: 'پینل اٹھانے کے لیے Enter یا Space دبائیں۔ تیر والی کلیدیں اسے منتقل کرتی ہیں، Shift کے ساتھ تیر والی کلیدیں اس کا سائز بدلتی ہیں، Enter یا Space اسے رکھ دیتی ہے، Escape منسوخ کرتی ہے۔',
  grabbed: 'اٹھایا گیا پینل: {label}۔ قطار {row}، کالم {column}۔',
  moved: '{label}: نیا مقام قطار {row}، کالم {column}۔',
  resized: '{label}: نیا سائز، چوڑائی {width}، اونچائی {height}۔',
  dropped: 'رکھا گیا پینل: {label}۔ قطار {row}، کالم {column}۔',
  cancelled: '{label}: سابقہ مقام پر واپسی، قطار {row}، کالم {column}۔',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'پیش منظر',
  close: 'بند کریں',
  previous: 'پچھلا',
  next: 'اگلا',
  zoomIn: 'زوم ان کریں',
  zoomOut: 'زوم آؤٹ کریں',
  rotateLeft: 'بائیں گھمائیں',
  rotateRight: 'دائیں گھمائیں',
  flipHorizontal: 'افقی طور پر پلٹیں',
  flipVertical: 'عمودی طور پر پلٹیں',
  reset: 'ری سیٹ کریں',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'کامیابی',
  error: 'خرابی',
  info: 'معلومات',
  warning: 'انتباہ',
  notFound: 'صفحہ نہیں ملا',
  forbidden: 'رسائی مسترد کر دی گئی',
  serverError: 'سرور کی خرابی',
});

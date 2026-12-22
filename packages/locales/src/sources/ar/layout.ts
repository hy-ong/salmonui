// ar text of the @salmonui/layout families (see ../ar.ts).

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'نسخ',
  copied: 'تم النسخ',
  expand: 'توسيع',
  collapse: 'طي',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'لا توجد بيانات',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'تغيير الحجم',
  collapsePane: 'طي',
  expandPane: 'توسيع',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'لوحة',
  instructions: 'يمكن التقاط اللوحة بالضغط على Enter أو مفتاح المسافة. مفاتيح الأسهم لتحريكها، وShift مع مفاتيح الأسهم لتغيير حجمها، وEnter أو مفتاح المسافة لإفلاتها، وEscape للإلغاء.',
  grabbed: 'تم التقاط {label}: الصف {row}، العمود {column}.',
  moved: 'تم نقل {label}: الصف {row}، العمود {column}.',
  resized: 'تم تغيير حجم {label}: {width} في {height}.',
  dropped: 'تم إفلات {label}: الصف {row}، العمود {column}.',
  cancelled: 'تمت إعادة {label}: الصف {row}، العمود {column}.',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'معاينة',
  close: 'إغلاق',
  previous: 'السابق',
  next: 'التالي',
  zoomIn: 'تكبير',
  zoomOut: 'تصغير',
  rotateLeft: 'تدوير إلى اليسار',
  rotateRight: 'تدوير إلى اليمين',
  flipHorizontal: 'قلب أفقي',
  flipVertical: 'قلب عمودي',
  reset: 'إعادة تعيين',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'نجاح',
  error: 'خطأ',
  info: 'معلومات',
  warning: 'تحذير',
  notFound: 'الصفحة غير موجودة',
  forbidden: 'تم رفض الوصول',
  serverError: 'خطأ في الخادم',
});

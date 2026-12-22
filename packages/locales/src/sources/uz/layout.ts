// Uzbek (Latin) text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Nusxalash',
  copied: 'Nusxalandi',
  expand: 'Yoyish',
  collapse: 'Yigʻish',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Maʼlumot yoʻq',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Oʻlchamini oʻzgartirish',
  collapsePane: 'Yigʻish',
  expandPane: 'Yoyish',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panel',
  instructions: 'Panelni olish uchun Enter yoki Space tugmasini bosing. Strelka tugmalari uni siljitadi, Shift va strelka tugmalari oʻlchamini oʻzgartiradi, Enter yoki Space joyiga qoʻyadi, Escape bekor qiladi.',
  grabbed: 'Olingan panel: {label}. Qator {row}, ustun {column}.',
  moved: '{label}: yangi joy, qator {row}, ustun {column}.',
  resized: '{label}: yangi oʻlcham {width} × {height}.',
  dropped: 'Qoʻyilgan panel: {label}. Qator {row}, ustun {column}.',
  cancelled: '{label}: avvalgi joyiga qaytdi, qator {row}, ustun {column}.',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Oldindan koʻrish',
  close: 'Yopish',
  previous: 'Oldingi',
  next: 'Keyingi',
  zoomIn: 'Kattalashtirish',
  zoomOut: 'Kichiklashtirish',
  rotateLeft: 'Chapga burish',
  rotateRight: 'Oʻngga burish',
  flipHorizontal: 'Gorizontal aks ettirish',
  flipVertical: 'Vertikal aks ettirish',
  reset: 'Asl holiga qaytarish',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Muvaffaqiyat',
  error: 'Xato',
  info: 'Maʼlumot',
  warning: 'Ogohlantirish',
  notFound: 'Sahifa topilmadi',
  forbidden: 'Kirish rad etildi',
  serverError: 'Server xatosi',
});

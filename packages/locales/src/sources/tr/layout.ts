// tr text of the @salmonui/layout families (see ../tr.ts).

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Kopyala',
  copied: 'Kopyalandı',
  expand: 'Genişlet',
  collapse: 'Daralt',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Veri yok',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Yeniden boyutlandır',
  collapsePane: 'Daralt',
  expandPane: 'Genişlet',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panel',
  instructions: 'Paneli almak için Enter veya Boşluk tuşuna basın. Ok tuşları paneli taşır, Shift ile ok tuşları yeniden boyutlandırır, Enter veya Boşluk bırakır, Escape iptal eder.',
  grabbed: '{label} alındı: satır {row}, sütun {column}.',
  moved: '{label} taşındı: satır {row}, sütun {column}.',
  resized: '{label} yeniden boyutlandırıldı: {width} × {height}.',
  dropped: '{label} bırakıldı: satır {row}, sütun {column}.',
  cancelled: '{label} geri döndü: satır {row}, sütun {column}.',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Önizleme',
  close: 'Kapat',
  previous: 'Önceki',
  next: 'Sonraki',
  zoomIn: 'Yakınlaştır',
  zoomOut: 'Uzaklaştır',
  rotateLeft: 'Sola döndür',
  rotateRight: 'Sağa döndür',
  flipHorizontal: 'Yatay çevir',
  flipVertical: 'Dikey çevir',
  reset: 'Sıfırla',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Başarılı',
  error: 'Hata',
  info: 'Bilgi',
  warning: 'Uyarı',
  notFound: 'Sayfa bulunamadı',
  forbidden: 'Erişim reddedildi',
  serverError: 'Sunucu hatası',
});

// Azerbaijani (Latin script) text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Kopyala',
  copied: 'Kopyalandı',
  expand: 'Genişləndir',
  collapse: 'Yığ',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Məlumat yoxdur',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Ölçüsünü dəyiş',
  collapsePane: 'Yığ',
  expandPane: 'Genişləndir',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panel',
  instructions: 'Paneli götürmək üçün Enter və ya Boşluq düyməsini basın. Ox düymələri paneli köçürür, Shift və ox düymələri ölçüsünü dəyişir, Enter və ya Boşluq yerləşdirir, Escape ləğv edir.',
  grabbed: '{label} götürüldü: sətir {row}, sütun {column}.',
  moved: '{label} köçürüldü: sətir {row}, sütun {column}.',
  resized: '{label} ölçüsü dəyişdirildi: {width} × {height}.',
  dropped: '{label} yerləşdirildi: sətir {row}, sütun {column}.',
  cancelled: '{label} əvvəlki yerinə qaytarıldı: sətir {row}, sütun {column}.',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Önbaxış',
  close: 'Bağla',
  previous: 'Əvvəlki',
  next: 'Növbəti',
  zoomIn: 'Yaxınlaşdır',
  zoomOut: 'Uzaqlaşdır',
  rotateLeft: 'Sola fırlat',
  rotateRight: 'Sağa fırlat',
  flipHorizontal: 'Üfüqi çevir',
  flipVertical: 'Şaquli çevir',
  reset: 'Sıfırla',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Uğur',
  error: 'Xəta',
  info: 'Məlumat',
  warning: 'Xəbərdarlıq',
  notFound: 'Səhifə tapılmadı',
  forbidden: 'Giriş qadağandır',
  serverError: 'Server xətası',
});

// Mongolian (Cyrillic script) text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Хуулах',
  copied: 'Хуулсан',
  expand: 'Дэлгэх',
  collapse: 'Хураах',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Хэмжээг өөрчлөх',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'самбар',
  instructions: 'Самбарыг авахын тулд Enter эсвэл Space дарна уу. Сумтай товчоор зөөж, Shift болон сумтай товчоор хэмжээг нь өөрчилж, Enter эсвэл Space товчоор тавьж, Escape товчоор цуцална.',
  grabbed: 'Авсан: {label}. Мөр {row}, багана {column}.',
  moved: 'Зөөсөн: {label}. Мөр {row}, багана {column}.',
  resized: '{label}, шинэ хэмжээ: {width} × {height}.',
  dropped: 'Тавьсан: {label}. Мөр {row}, багана {column}.',
  cancelled: 'Хуучин байрлалд нь буцаасан: {label}. Мөр {row}, багана {column}.',
});

// fa text of the @salmonui/layout families (see ../fa.ts).

import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'کپی',
  copied: 'کپی شد',
  expand: 'باز کردن',
  collapse: 'جمع کردن',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'تغییر اندازه',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'پنل',
  instructions: 'برای برداشتن پنل، Enter یا کلید فاصله را فشار دهید. کلیدهای جهت‌نما آن را جابه‌جا می‌کنند، Shift با کلیدهای جهت‌نما اندازهٔ آن را تغییر می‌دهد، Enter یا کلید فاصله آن را رها می‌کند و Escape لغو می‌کند.',
  grabbed: '{label} برداشته شد: سطر {row}، ستون {column}.',
  moved: '{label} جابه‌جا شد: سطر {row}، ستون {column}.',
  resized: 'اندازهٔ {label} تغییر کرد: {width} در {height}.',
  dropped: '{label} رها شد: سطر {row}، ستون {column}.',
  cancelled: '{label} بازگردانده شد: سطر {row}، ستون {column}.',
});

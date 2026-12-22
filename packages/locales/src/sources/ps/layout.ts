// Pashto text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'کاپي کول',
  copied: 'کاپي شو',
  expand: 'غځول',
  collapse: 'راټولول',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'ډېټا نشته',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'کچه بدلول',
  collapsePane: 'راټولول',
  expandPane: 'غځول',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'پینل',
  instructions: 'د پینل د اخیستلو لپاره Enter یا Space ووهئ. د غشو تڼۍ یې خوځوي، Shift د غشو له تڼیو سره یې کچه بدلوي، Enter یا Space یې ږدي او Escape یې لغوه کوي.',
  grabbed: '{label}: واخیستل شو، کتار {row}، ستن {column}.',
  moved: '{label}: ولېږدول شو، کتار {row}، ستن {column}.',
  resized: '{label}: نوې کچه {width} × {height}.',
  dropped: '{label}: کېښودل شو، کتار {row}، ستن {column}.',
  cancelled: '{label}: بېرته خپل ځای ته ولاړ، کتار {row}، ستن {column}.',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'مخکتنه',
  close: 'بندول',
  previous: 'مخکینی',
  next: 'بل',
  zoomIn: 'لویول',
  zoomOut: 'کوچنی کول',
  rotateLeft: 'کیڼ لور ته څرخول',
  rotateRight: 'ښي لور ته څرخول',
  flipHorizontal: 'افقي سرچپه کول',
  flipVertical: 'عمودي سرچپه کول',
  reset: 'لومړني حالت ته ستنول',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'بریا',
  error: 'تېروتنه',
  info: 'مالومات',
  warning: 'خبرداری',
  notFound: 'مخ ونه موندل شو',
  forbidden: 'لاسرسی رد شو',
  serverError: 'د سرور تېروتنه',
});

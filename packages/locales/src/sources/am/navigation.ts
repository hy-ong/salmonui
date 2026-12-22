// Amharic text of the @salmonui/navigation families. The plural form "one"
// covers 0 and 1, so it keeps the number unless the count is never 0.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'የገጽ አሰሳ',
  firstPage: 'የመጀመሪያ ገጽ',
  previousPage: 'ቀዳሚ ገጽ',
  nextPage: 'ቀጣይ ገጽ',
  lastPage: 'የመጨረሻ ገጽ',
  previousPages: 'ቀዳሚ ገጾች',
  nextPages: 'ቀጣይ ገጾች',
  pageButton: 'ገጽ {page}',
  pageLabel: '',
  pagerInfo: 'ገጽ {page} ከ{pageCount}',
  pagerInfoUnknown: 'ገጽ {page}',
  pagerItems: { one: '({count} ንጥል)', other: '({count} ንጥሎች)' },
  pageSize: 'ንጥሎች በገጽ',
  allItems: 'ሁሉም',
  goToPage: 'ወደ ገጽ ሂድ',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'የአሰሳ ዱካ',
  ellipsis: 'የተደበቁ የአሰሳ ዱካ አገናኞችን አሳይ',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'ተንሸራታች ማሳያ',
  slide: 'ስላይድ',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}፣ ${index} ከ${total}` : `${index} ከ${total}`),
  previous: 'ቀዳሚ ስላይድ',
  next: 'ቀጣይ ስላይድ',
  play: 'ራስ-ሰር የስላይድ ትዕይንት ጀምር',
  pause: 'ራስ-ሰር የስላይድ ትዕይንት አቁም',
  indicators: 'የሚታየውን ስላይድ ምረጥ',
  indicator: (index: number, _total: number, label?: string): string => (label ? `ስላይድ ${index}፦ ${label}` : `ስላይድ ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'የጎን አሞሌ',
  toggle: 'የጎን አሞሌን አሳይ ወይም ደብቅ',
  collapse: 'የጎን አሞሌን ሰብስብ',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'አማራጭ',
  invalid: 'ስህተት',
  completed: 'ተጠናቋል',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'ትሮችን ወደ ኋላ ሸብልል',
  scrollForward: 'ትሮችን ወደ ፊት ሸብልል',
  moreTabs: 'ተጨማሪ ትሮች',
  close: 'ዝጋ',
  addTab: 'ትር አክል',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'ተጨማሪ',
  scrollBack: 'ወደ ኋላ ሸብልል',
  scrollForward: 'ወደ ፊት ሸብልል',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'በመጫን ላይ…',
  loadError: 'መጫን አልተሳካም',
  retry: 'እንደገና ሞክር',
  rename: 'እንደገና ሰይም፦ {label}',
  moved: { one: 'ተንቀሳቅሷል፦ {label}', other: '{count} ንጥሎች ተንቀሳቅሰዋል' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'ዋና ምናሌ',
});

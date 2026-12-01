// Tigrinya text of the @salmonui/navigation families. The plural form "one"
// covers 0 and 1, so it keeps the number.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'ምምቕቓል ገጻት',
  firstPage: 'ቀዳማይ ገጽ',
  previousPage: 'ዝሓለፈ ገጽ',
  nextPage: 'ዝቕጽል ገጽ',
  lastPage: 'ናይ መወዳእታ ገጽ',
  previousPages: 'ዝሓለፉ ገጻት',
  nextPages: 'ዝቕጽሉ ገጻት',
  pageButton: 'ገጽ {page}',
  pageLabel: '',
  pagerInfo: '{page} ካብ {pageCount} ገጻት',
  pagerInfoUnknown: 'ገጽ {page}',
  pagerItems: { one: '({count} ኣቕሓ)', other: '({count} ኣቕሑ)' },
  pageSize: 'ኣቕሑ ኣብ ሓደ ገጽ',
  allItems: 'ኩሉ',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'መገዲ ገጽ',
  ellipsis: 'ዝተሓብኡ ክፋላት መገዲ ምርኣይ',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'ካሩሰል',
  slide: 'ስላይድ',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}፣ ${index} ካብ ${total}` : `${index} ካብ ${total}`),
  previous: 'ዝሓለፈ ስላይድ',
  next: 'ዝቕጽል ስላይድ',
  play: 'ኣውቶማቲክ ምርኣይ ስላይድ ምጅማር',
  pause: 'ኣውቶማቲክ ምርኣይ ስላይድ ደው ምባል',
  indicators: 'ዝረአ ስላይድ ምምራጽ',
  indicator: (index: number, _total: number, label?: string): string => (label ? `ስላይድ ${index}፦ ${label}` : `ስላይድ ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'ጎድናዊ ፓነል',
  toggle: 'ጎድናዊ ፓነል ምኽፋትን ምዕጻውን',
  collapse: 'ጎድናዊ ፓነል ምጥቕላል',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'ብድሌት',
  invalid: 'ጌጋ',
  completed: 'ተዛዚሙ',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'ታባት ንድሕሪት ምስሓብ',
  scrollForward: 'ታባት ንቕድሚት ምስሓብ',
  moreTabs: 'ተወሳኺ ታባት',
  close: 'ምዕጻው',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'ተወሳኺ',
  scrollBack: 'ንድሕሪት ምስሓብ',
  scrollForward: 'ንቕድሚት ምስሓብ',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'ይጽዓን ኣሎ…',
  loadError: 'ምጽዓን ኣይተኻእለን',
  retry: 'እንደገና ምፍታን',
  rename: 'ስም ምቕያር፦ {label}',
  moved: { '=1': 'ተሰጋጊሩ፦ {label}', one: '{count} ኣቕሓ ተሰጋጊሩ', other: '{count} ኣቕሑ ተሰጋጊሮም' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'ቀንዲ',
});

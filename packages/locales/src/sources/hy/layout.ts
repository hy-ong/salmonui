// Armenian (Eastern) text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Տվյալներ չկան',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Փոխել չափը',
  collapsePane: 'Ծալել',
  expandPane: 'Ծավալել',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'վահանակ',
  instructions: 'Վահանակը վերցնելու համար սեղմեք Enter կամ բացատի ստեղնը։ Սլաքներով ստեղները տեղափոխում են այն, Shift-ը սլաքներով ստեղների հետ փոխում է չափը, Enter-ը կամ բացատը բաց է թողնում, իսկ Escape-ը չեղարկում է գործողությունը։',
  grabbed: 'Վերցված է՝ {label}, տող {row}, սյունակ {column}։',
  moved: 'Տեղափոխված է՝ {label}, տող {row}, սյունակ {column}։',
  resized: 'Չափը փոխված է՝ {label}, {width} × {height}։',
  dropped: 'Բաց է թողնված՝ {label}, տող {row}, սյունակ {column}։',
  cancelled: 'Վերադարձված է՝ {label}, տող {row}, սյունակ {column}։',
});

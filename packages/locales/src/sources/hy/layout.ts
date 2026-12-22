// Armenian (Eastern) text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Պատճենել',
  copied: 'Պատճենված է',
  expand: 'Ծավալել',
  collapse: 'Ծալել',
});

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

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Նախադիտում',
  close: 'Փակել',
  previous: 'Նախորդ',
  next: 'Հաջորդ',
  zoomIn: 'Մեծացնել',
  zoomOut: 'Փոքրացնել',
  rotateLeft: 'Պտտել ձախ',
  rotateRight: 'Պտտել աջ',
  flipHorizontal: 'Շրջել հորիզոնական ուղղությամբ',
  flipVertical: 'Շրջել ուղղահայաց ուղղությամբ',
  reset: 'Վերականգնել',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Հաջողություն',
  error: 'Սխալ',
  info: 'Տեղեկություն',
  warning: 'Զգուշացում',
  notFound: 'Էջը չի գտնվել',
  forbidden: 'Մուտքը մերժված է',
  serverError: 'Սերվերի սխալ',
});

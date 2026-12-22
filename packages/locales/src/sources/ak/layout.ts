// Akan (Twi) text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Kɔpi',
  copied: 'Wɔakɔpi',
  expand: 'Trɛ mu',
  collapse: 'Bobɔ',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Data biara nni hɔ',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Sesa kɛseɛ',
  collapsePane: 'Bobɔ',
  expandPane: 'Trɛ mu',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panɛl',
  instructions: 'Mia Enter anaa Space na ma panɛl no so. Agyan safoa no tu no, Shift ne agyan safoa no sesa ne kɛseɛ, Enter anaa Space de no si hɔ, Escape twa mu.',
  grabbed: 'Wɔama {label} so wɔ santene {row}, kɔlɔm {column}.',
  moved: 'Wɔde {label} akɔ santene {row}, kɔlɔm {column}.',
  resized: 'Wɔasesa {label} kɛseɛ ayɛ no {width} × {height}.',
  dropped: 'Wɔde {label} asi santene {row}, kɔlɔm {column}.',
  cancelled: '{label} asan akɔ santene {row}, kɔlɔm {column}.',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Hwɛ kan',
  close: 'To mu',
  previous: 'Deɛ atwam',
  next: 'Deɛ ɛdi hɔ',
  zoomIn: 'Ma ɛnyɛ kɛseɛ',
  zoomOut: 'Ma ɛnyɛ ketewa',
  rotateLeft: 'Dane kɔ benkum',
  rotateRight: 'Dane kɔ nifa',
  flipHorizontal: 'Butu benkum ne nifa',
  flipVertical: 'Butu soro ne fam',
  reset: 'Fa san kɔ sɛdeɛ na ɛteɛ',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Nkonimdie',
  error: 'Mfomsoɔ',
  info: 'Nsɛm',
  warning: 'Kɔkɔbɔ',
  notFound: 'Wɔanhu krataafa no',
  forbidden: 'Wɔamma kwan',
  serverError: 'Sɛɛva mfomsoɔ',
});

// Welsh text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Copïo',
  copied: 'Wedi’i gopïo',
  expand: 'Ehangu',
  collapse: 'Crebachu',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Dim data',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Newid maint',
  collapsePane: 'Crebachu',
  expandPane: 'Ehangu',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panel',
  instructions: 'Pwyswch Enter neu’r bylchwr i godi’r panel. Mae’r bysellau saeth yn ei symud, mae Shift gyda’r bysellau saeth yn newid ei faint, mae Enter neu’r bylchwr yn ei ollwng, ac mae Escape yn canslo.',
  grabbed: '{label}: codwyd yn rhes {row}, colofn {column}.',
  moved: '{label}: symudwyd i res {row}, colofn {column}.',
  resized: '{label}: maint newydd {width} × {height}.',
  dropped: '{label}: gollyngwyd yn rhes {row}, colofn {column}.',
  cancelled: '{label}: dychwelwyd i res {row}, colofn {column}.',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Rhagolwg',
  close: 'Cau',
  previous: 'Blaenorol',
  next: 'Nesaf',
  zoomIn: 'Chwyddo',
  zoomOut: 'Lleihau',
  rotateLeft: 'Cylchdroi i’r chwith',
  rotateRight: 'Cylchdroi i’r dde',
  flipHorizontal: 'Fflipio’n llorweddol',
  flipVertical: 'Fflipio’n fertigol',
  reset: 'Ailosod',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Llwyddiant',
  error: 'Gwall',
  info: 'Gwybodaeth',
  warning: 'Rhybudd',
  notFound: 'Heb ganfod y dudalen',
  forbidden: 'Gwrthodwyd mynediad',
  serverError: 'Gwall gweinydd',
});

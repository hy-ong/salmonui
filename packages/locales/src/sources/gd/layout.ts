// Scottish Gaelic text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'Dèan lethbhreac',
  copied: 'Chaidh lethbhreac a dhèanamh',
  expand: 'Leudaich',
  collapse: 'Co-theannaich',
});

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Gun dàta',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Atharraich am meud',
  collapsePane: 'Co-theannaich',
  expandPane: 'Leudaich',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'panail',
  instructions:
    'Brùth air Enter no Space gus a’ phanail a thogail. Gluaisidh iuchraichean nan saighead i, atharraichidh Shift còmhla ri iuchraichean nan saighead am meud aice, leigidh Enter no Space às i agus sguiridh Escape dheth.',
  grabbed: 'Chaidh {label} a thogail aig ràgh {row}, colbh {column}.',
  moved: 'Chaidh {label} a ghluasad gu ràgh {row}, colbh {column}.',
  resized: '{label}: is {width} × {height} am meud ùr.',
  dropped: 'Chaidh {label} a leigeil às aig ràgh {row}, colbh {column}.',
  cancelled: 'Chaidh {label} a thilleadh gu ràgh {row}, colbh {column}.',
});

export const image: LocalePack['image'] = /* @__PURE__ */ Object.freeze({
  preview: 'Ro-shealladh',
  close: 'Dùin',
  previous: 'Air ais',
  next: 'Air adhart',
  zoomIn: 'Sùm a-steach',
  zoomOut: 'Sùm a-mach',
  rotateLeft: 'Cuairtich gu clì',
  rotateRight: 'Cuairtich gu deas',
  flipHorizontal: 'Flip air a’ chòmhnard',
  flipVertical: 'Flip gu h-inghearach',
  reset: 'Ath-shuidhich',
});

export const result: LocalePack['result'] = /* @__PURE__ */ Object.freeze({
  success: 'Soirbheachas',
  error: 'Mearachd',
  info: 'Fiosrachadh',
  warning: 'Rabhadh',
  notFound: 'Cha deach an duilleag a lorg',
  forbidden: 'Chaidh inntrigeadh a dhiùltadh',
  serverError: 'Mearachd an fhrithealaiche',
});

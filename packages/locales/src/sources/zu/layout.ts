// Zulu text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'Ayikho idatha',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Shintsha usayizi',
  collapsePane: 'Goqa',
  expandPane: 'Nweba',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'iphaneli',
  instructions: 'Cindezela i-Enter noma i-Space ukuze uphakamise iphaneli. Okhiye bemicibisholo bayayihambisa, i-Shift nokhiye bemicibisholo bashintsha usayizi wayo, i-Enter noma i-Space iyayibeka, i-Escape iyakhansela.',
  grabbed: 'Kuphakanyisiwe: {label}, umugqa {row}, ikholomu {column}.',
  moved: 'Kuhanjisiwe: {label}, umugqa {row}, ikholomu {column}.',
  resized: 'Usayizi ushintshiwe: {label}, {width} × {height}.',
  dropped: 'Kubekiwe: {label}, umugqa {row}, ikholomu {column}.',
  cancelled: 'Kubuyiselwe: {label}, umugqa {row}, ikholomu {column}.',
});

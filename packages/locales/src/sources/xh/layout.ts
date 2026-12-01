// Xhosa text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Tshintsha ubungakanani',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'iphaneli',
  instructions: 'Cinezela u-Enter okanye u-Space ukuze uphakamise iphaneli. Amaqhosha otolo ayayishukumisa, u-Shift namaqhosha otolo utshintsha ubungakanani bayo, u-Enter okanye u-Space uyayibeka, u-Escape uyarhoxisa.',
  grabbed: '{label}: iphakanyisiwe kumqolo {row}, ikholamu {column}.',
  moved: '{label}: ishukunyiselwe kumqolo {row}, ikholamu {column}.',
  resized: '{label}: ubungakanani obutsha {width} × {height}.',
  dropped: '{label}: ibekwe kumqolo {row}, ikholamu {column}.',
  cancelled: '{label}: ibuyiselwe kumqolo {row}, ikholamu {column}.',
});

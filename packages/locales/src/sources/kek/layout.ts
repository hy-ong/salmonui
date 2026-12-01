// Q'eqchi' text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Jal xnimal',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Tasal',
  instructions:
    "Yat' Enter malaj Space re xxokb'al li tasal. Rik'in li tekla re xb'ehil naxeeksi, rik'in Shift ut li tekla re xb'ehil najal xnimal, Enter malaj Space naxk'e, Escape naxkanab'.",
  grabbed: 'Xxok {label}: tzol {row}, kolumna {column}.',
  moved: 'Xeek {label}: tzol {row}, kolumna {column}.',
  resized: 'Xjal xnimal {label}: {width} × {height}.',
  dropped: "Xk'e {label}: tzol {row}, kolumna {column}.",
  cancelled: 'Xsukink {label}: tzol {row}, kolumna {column}.',
});

// Zhuang (Standard Zhuang, Latin orthography) text of the @salmonui/layout
// families.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Gaij hung iq',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'mienbanj',
  instructions: 'Naenx Enter roxnaeuz Space dawz hwnj aen mienbanj. Gij gen fanghyang senj de, Shift caeuq gij gen fanghyang gaij hung iq, Enter roxnaeuz Space cuengq roengz, Esc cijsiuh.',
  grabbed: '{label} gaenq dawz hwnj, youq hangz daih {row}, lied daih {column}.',
  moved: '{label} senj daengz hangz daih {row}, lied daih {column}.',
  resized: '{label} gaij hung iq baenz {width} × {height}.',
  dropped: '{label} cuengq roengz youq hangz daih {row}, lied daih {column}.',
  cancelled: '{label} dauq ma hangz daih {row}, lied daih {column}.',
});

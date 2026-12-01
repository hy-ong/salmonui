// Kuvi (Devanagari script) text of the @salmonui/layout families.
// Transcribed word by word from the Latin-script kxv pack.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'आकार बदल किमु',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'प्यानेल',
  instructions: 'प्यानेल उठा: Enter आआतेँ Space दबा किमु. तीर चाबि: घुंचा. Shift ऑड़े तीर चाबि: आकार बदल. Enter आआतेँ Space: छाड. Escape: बातिल.',
  grabbed: '{label}: उठा सेसा, धाड़ि {row}, कलम {column}.',
  moved: '{label}: घुंचा सेसा, धाड़ि {row}, कलम {column}.',
  resized: '{label}: आकार बदल सेसा, {width} × {height}.',
  dropped: '{label}: छाड सेसा, धाड़ि {row}, कलम {column}.',
  cancelled: '{label}: फेरा सेसा, धाड़ि {row}, कलम {column}.',
});

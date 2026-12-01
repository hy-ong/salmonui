// Tigrinya text of the @salmonui/layout families.

import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'ዓቐን ምቕያር',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'ፓነል',
  instructions: 'ነቲ ፓነል ንምልዓል Enter ወይ Space ጠውቑ። መፍትሕ ፍላጻ የንቀሳቕሶ፣ Shift ምስ መፍትሕ ፍላጻ ዓቐኑ ይቕይር፣ Enter ወይ Space የንብሮ፣ Escape ይስርዝ።',
  grabbed: '{label} ኣብ መስመር {row}፣ ዓምዲ {column} ተላዒሉ።',
  moved: '{label} ናብ መስመር {row}፣ ዓምዲ {column} ተሰጋጊሩ።',
  resized: 'ዓቐን {label} ናብ {width} × {height} ተቐይሩ።',
  dropped: '{label} ኣብ መስመር {row}፣ ዓምዲ {column} ተቐሚጡ።',
  cancelled: '{label} ናብ መስመር {row}፣ ዓምዲ {column} ተመሊሱ።',
});

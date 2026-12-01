// Buryat text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Хэмжээ хубилгаха',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'хэһэг',
  instructions: 'Хэһэг абахын тула Enter али Space дарагты. Һомон товшонууд тэрэниие зөөнэ, Shift ба һомон товшонууд хэмжээень хубилгана, Enter али Space табина, Escape болюулна.',
  grabbed: '{label} абтаа: мүр {row}, багана {column}.',
  moved: '{label} зөөгдөө: мүр {row}, багана {column}.',
  resized: '{label}, шэнэ хэмжээн: {width} × {height}.',
  dropped: '{label} табигдаа: мүр {row}, багана {column}.',
  cancelled: '{label} бусаагдаа: мүр {row}, багана {column}.',
});

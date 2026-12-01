// Uzbek (Cyrillic) text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Ўлчамини ўзгартириш',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'панель',
  instructions: 'Панелни олиш учун Enter ёки Space тугмасини босинг. Стрелка тугмалари уни силжитади, Shift ва стрелка тугмалари ўлчамини ўзгартиради, Enter ёки Space жойига қўяди, Escape бекор қилади.',
  grabbed: 'Олинган панель: {label}. Қатор {row}, устун {column}.',
  moved: '{label}: янги жой, қатор {row}, устун {column}.',
  resized: '{label}: янги ўлчам {width} × {height}.',
  dropped: 'Қўйилган панель: {label}. Қатор {row}, устун {column}.',
  cancelled: '{label}: аввалги жойига қайтди, қатор {row}, устун {column}.',
});

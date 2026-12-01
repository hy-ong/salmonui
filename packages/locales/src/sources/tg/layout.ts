// Tajik (Cyrillic) text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Тағйири андоза',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'панел',
  instructions: 'Барои гирифтани панел Enter ё Space-ро пахш кунед. Тугмаҳои тирча онро ҷойиваз мекунанд, Shift бо тугмаҳои тирча андозаашро тағйир медиҳад, Enter ё Space онро мегузорад, Escape бекор мекунад.',
  grabbed: 'Гирифта шуд: {label}. Сатр {row}, сутун {column}.',
  moved: 'Кӯчонида шуд: {label}. Сатр {row}, сутун {column}.',
  resized: 'Андоза тағйир ёфт: {label}. {width} × {height}.',
  dropped: 'Гузошта шуд: {label}. Сатр {row}, сутун {column}.',
  cancelled: 'Бекор шуд: {label} ба сатр {row}, сутун {column} баргашт.',
});

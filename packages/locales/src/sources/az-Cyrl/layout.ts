// Azerbaijani (Cyrillic script) text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Өлчүсүнү дәјиш',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'панел',
  instructions: 'Панели ҝөтүрмәк үчүн Enter вә ја Бошлуг дүјмәсини басын. Ох дүјмәләри панели көчүрүр, Shift вә ох дүјмәләри өлчүсүнү дәјишир, Enter вә ја Бошлуг јерләшдирир, Escape ләғв едир.',
  grabbed: '{label} ҝөтүрүлдү: сәтир {row}, сүтун {column}.',
  moved: '{label} көчүрүлдү: сәтир {row}, сүтун {column}.',
  resized: '{label} өлчүсү дәјишдирилди: {width} × {height}.',
  dropped: '{label} јерләшдирилди: сәтир {row}, сүтун {column}.',
  cancelled: '{label} әввәлки јеринә гајтарылды: сәтир {row}, сүтун {column}.',
});

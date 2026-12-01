// Southern Sotho (South African orthography) text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Fetola boholo',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'phanele',
  instructions:
    'Tobetsa Enter kapa Space ho nka phanele. Dinotlolo tsa mesu di a e sutisa, Shift le dinotlolo tsa mesu di fetola boholo ba yona, Enter kapa Space di a e bea, Escape e a khansela.',
  grabbed: '{label}: e nkuwe, mola {row}, kholomo {column}.',
  moved: '{label}: e sutiseditswe moleng {row}, kholomong {column}.',
  resized: '{label}: boholo bo botjha ke {width} × {height}.',
  dropped: '{label}: e behilwe moleng {row}, kholomong {column}.',
  cancelled: '{label}: e kgutlisetswe moleng {row}, kholomong {column}.',
});

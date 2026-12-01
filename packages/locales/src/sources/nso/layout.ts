// Northern Sotho (Sesotho sa Leboa) text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Fetola bogolo',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'phanele',
  instructions: 'Tobetša Enter goba Space go topa phanele. Dinotlelo tša mesupi di a e šuthiša, Shift le dinotlelo tša mesupi di fetola bogolo bja yona, Enter goba Space e a e bea, Escape e a khansela.',
  grabbed: 'E topilwe: {label}, mothaladi {row}, kholomo {column}.',
  moved: 'E šuthišitšwe: {label}, mothaladi {row}, kholomo {column}.',
  resized: 'Bogolo bo fetotšwe: {label}, {width} × {height}.',
  dropped: 'E beilwe: {label}, mothaladi {row}, kholomo {column}.',
  cancelled: 'E bušeditšwe: {label}, mothaladi {row}, kholomo {column}.',
});

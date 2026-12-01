// Māori text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Panonitia te rahi',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'pae',
  instructions: 'Pēhia te Enter, te Mokowā rānei hei hiki i te pae. Ka nekehia e ngā pātuhi pere, ka panonihia te rahi e te Shift me ngā pātuhi pere, ka tukuna e te Enter, te Mokowā rānei, ka whakakorea e te Escape.',
  grabbed: 'Kua hikitia: {label}, kapa {row}, tīwae {column}.',
  moved: 'Kua nekehia: {label}, kapa {row}, tīwae {column}.',
  resized: 'Kua panonihia te rahi: {label}, {width} × {height}.',
  dropped: 'Kua tukuna: {label}, kapa {row}, tīwae {column}.',
  cancelled: 'Kua whakahokia: {label}, kapa {row}, tīwae {column}.',
});

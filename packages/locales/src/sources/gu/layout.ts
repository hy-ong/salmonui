// Gujarati text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const typography: LocalePack['typography'] = /* @__PURE__ */ Object.freeze({
  copy: 'કૉપિ કરો',
  copied: 'કૉપિ કર્યું',
  expand: 'વિસ્તૃત કરો',
  collapse: 'સંકુચિત કરો',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'કદ બદલો',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'પૅનલ',
  instructions: 'પૅનલ ઉપાડવા માટે Enter અથવા Space દબાવો. ઍરો કી તેને ખસેડે છે, Shift સાથે ઍરો કી તેનું કદ બદલે છે, Enter અથવા Space તેને મૂકે છે, Escape રદ કરે છે.',
  grabbed: 'ઉપાડ્યું: {label}, પંક્તિ {row}, કૉલમ {column}.',
  moved: 'ખસેડ્યું: {label}, પંક્તિ {row}, કૉલમ {column}.',
  resized: 'કદ બદલ્યું: {label}, {width} × {height}.',
  dropped: 'મૂક્યું: {label}, પંક્તિ {row}, કૉલમ {column}.',
  cancelled: 'મૂળ સ્થાને પાછું મૂક્યું: {label}, પંક્તિ {row}, કૉલમ {column}.',
});

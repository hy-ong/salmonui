// Standard Tibetan text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'ཆེ་ཆུང་བསྒྱུར',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'ངོས་ལེབ',
  instructions: 'ངོས་ལེབ་ལེན་པར་ Enter ཡང་ན་བར་སྟོང་མཐེབ་མནན་རོགས། མདའ་མཐེབ་ཀྱིས་སྤོ་ཐུབ། Shift དང་མདའ་མཐེབ་མཉམ་དུ་མནན་ན་ཆེ་ཆུང་བསྒྱུར་ཐུབ། Enter ཡང་ན་བར་སྟོང་མཐེབ་མནན་ན་འཇོག་ཐུབ། Escape མནན་ན་ཕྱིར་འཐེན་ཐུབ།',
  grabbed: 'ལེན་ཟིན: {label}། ཐད་ཕྲེང་{row}། གྱེན་ཕྲེང་{column}།',
  moved: 'སྤོས་ཟིན: {label}། ཐད་ཕྲེང་{row}། གྱེན་ཕྲེང་{column}།',
  resized: 'ཆེ་ཆུང་བསྒྱུར་ཟིན: {label}། {width} × {height}།',
  dropped: 'བཞག་ཟིན: {label}། ཐད་ཕྲེང་{row}། གྱེན་ཕྲེང་{column}།',
  cancelled: 'གནས་ས་སྔ་མར་ལོག་ཟིན: {label}། ཐད་ཕྲེང་{row}། གྱེན་ཕྲེང་{column}།',
});

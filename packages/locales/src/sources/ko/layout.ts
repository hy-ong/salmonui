// ko text of the @salmonui/layout families (see ../ko.ts).

import type { LocalePack } from '../../locale-pack.js';

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: '데이터 없음',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: '크기 조정',
  collapsePane: '접기',
  expandPane: '펼치기',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: '패널',
  instructions: 'Enter 또는 스페이스바를 눌러 패널을 잡으세요. 화살표 키로 이동하고, Shift와 화살표 키로 크기를 조정하고, Enter 또는 스페이스바로 놓고, Esc 키로 취소합니다.',
  grabbed: '{label} 패널을 잡았습니다. {row}행 {column}열입니다.',
  moved: '{label} 패널을 {row}행 {column}열로 이동했습니다.',
  resized: '{label} 패널 크기를 {width} × {height}(으)로 조정했습니다.',
  dropped: '{label} 패널을 {row}행 {column}열에 놓았습니다.',
  cancelled: '{label} 패널이 {row}행 {column}열로 돌아갔습니다.',
});

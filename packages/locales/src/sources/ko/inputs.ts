// ko text of the @salmonui/inputs families (see ../ko.ts). The
// `validation*` keys of every field are the `validation` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so core needs no inputs types). */
export interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description in @salmonui/inputs (color.ts), in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, '빨간색'],
  [45, '주황색'],
  [70, '노란색'],
  [100, '연두색'],
  [155, '초록색'],
  [190, '청록색'],
  [250, '파란색'],
  [285, '보라색'],
  [330, '자홍색'],
  [345, '분홍색'],
  [361, '빨간색'],
];

/** The hue's name for the hue slider's `aria-valuetext` ("초록색"). Not exported, like `colorName`. */
const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? '빨간색';

/**
 * The Korean description of a color for `aria-valuetext` and swatch names
 * ("어두운 선명한 초록색", "밝은 회색", "투명"). Not exported: every named export of this
 * file is a catalog family.
 */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return '투명';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? '매우 어두운' : l < 38 ? '어두운' : l > 85 ? '매우 밝은' : l > 65 ? '밝은' : '';
  let name: string;
  if (l < 6) name = '검은색';
  else if (l > 97) name = '흰색';
  else if (s < 10) name = [lightness, '회색'].filter(Boolean).join(' ');
  else {
    const hue = hueName(color.hue);
    const brown = (hue === '주황색' || hue === '빨간색') && l < 38 && s < 85;
    const tone = s < 35 ? '탁한' : s > 85 ? '선명한' : '';
    name = [lightness, tone, brown ? '갈색' : hue].filter(Boolean).join(' ');
  }
  return color.alpha < 1 ? `${name}, 불투명도 ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: '지우기',
  showPassword: '비밀번호 표시',
  search: '검색',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: '지우기',
  incomplete: '값을 끝까지 입력하세요.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: '늘리기',
  decrement: '줄이기',
  clear: '지우기',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: '{0}자를 모두 입력하세요',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '별 {1}개 중 {0}개',
  clear: '평점 지우기',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: '최솟값',
  end: '최댓값',
  thumb: '값 {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: '파일을 찾아보거나 끌어다 놓으세요',
  uploadAll: '업로드',
  clearAll: '지우기',
  removeFile: '{0} 제거',
  cancelFile: '{0} 취소',
  retryFile: '{0} 다시 시도',
  filesAdded: '파일 {0}개가 추가되었습니다',
  preparing: '처리 중',
  queued: '준비됨',
  uploading: '업로드 중',
  uploaded: '업로드됨',
  error: '업로드 실패',
  canceled: '취소됨',
  type: '허용되지 않는 파일 형식',
  tooSmall: '{0}보다 작음',
  tooLarge: '{0}보다 큼',
  tooMany: '파일 {0}개 초과',
  upload: '업로드 실패',
  remove: '제거 실패',
  previewFile: '{0} 미리보기',
  downloadFile: '{0} 다운로드',
  rejected: '파일이 거부됨',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: '서명, 비어 있음',
  signed: '서명, 서명됨',
  typeMode: '이름 입력',
  typeLabel: '이름',
  clear: '지우기',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: '색상',
  dialog: '색상 선택기',
  area: '채도 및 밝기',
  colors: '색상',
  recentColors: '최근 사용한 색상',
  noColor: '색상 없음',
  apply: '적용',
  cancel: '취소',
  current: '현재',
  previous: '이전',
  clear: '지우기',
  hex: 'Hex',
  switchToSwatches: '색상 견본 표시',
  switchToArea: '색상 영역 표시',
  saturation: '채도',
  brightness: '밝기',
  hue: '색조',
  alpha: '불투명도',
  format: '색상 형식',
  solid: '단색',
  gradient: '그라데이션',
  stop: '색상 정지점 {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: '색상',
  saturation: '채도',
  brightness: '밝기',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: '색조',
  alpha: '불투명도',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: '지우기',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: '색상 없음',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: '색상',
  noColor: '색상 없음',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: '음성을 텍스트로 변환',
  start: '듣기 시작',
  stop: '듣기 중지',
  unsupported: '이 브라우저는 음성 인식을 지원하지 않습니다',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: '제출',
});

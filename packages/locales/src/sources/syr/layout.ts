// Classical Syriac text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'ܫܚܠܦ ܡܫܘܚܬܐ',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'ܦܢܝܬܐ',
  instructions: 'ܐܠܘܨ Enter ܐܘ Space ܠܡܫܩܠ ܦܢܝܬܐ. ܩܠܝ̈ܕܐ ܕܓܐܪ̈ܐ ܡܫܢܝܢ ܠܗ، Shift ܥܡ ܩܠܝ̈ܕܐ ܕܓܐܪ̈ܐ ܡܫܚܠܦ ܡܫܘܚܬܗ، Enter ܐܘ Space ܡܢܚܬ ܠܗ، Escape ܡܒܛܠ.',
  grabbed: 'ܐܫܬܩܠ: {label}، ܣܕܪܐ {row}، ܥܡܘܕܐ {column}.',
  moved: 'ܐܫܬܢܝ: {label}، ܣܕܪܐ {row}، ܥܡܘܕܐ {column}.',
  resized: 'ܐܫܬܚܠܦܬ ܡܫܘܚܬܐ: {label}، {width} × {height}.',
  dropped: 'ܐܬܢܚܬ: {label}، ܣܕܪܐ {row}، ܥܡܘܕܐ {column}.',
  cancelled: 'ܗܦܟ: {label}، ܣܕܪܐ {row}، ܥܡܘܕܐ {column}.',
});

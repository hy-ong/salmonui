// Classical Syriac text of the @salmonui/buttons families.
import type { LocalePack } from '../../locale-pack.js';

export const button: LocalePack['button'] = /* @__PURE__ */ Object.freeze({
  loadingLabel: 'ܡܬܛܥܢ',
});

export const splitButton: LocalePack['splitButton'] = /* @__PURE__ */ Object.freeze({
  menuLabel: 'ܓܒܝ̈ܬܐ ܐܚܪ̈ܢܝܬܐ',
});

export const contextMenu: LocalePack['contextMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'ܓܒܝ̈ܬܐ ܕܕܘܟܬܐ',
});

export const menubar: LocalePack['menubar'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'ܓܪܘܪ ܠܒܣܬܪ',
  scrollForward: 'ܓܪܘܪ ܠܩܕܡ',
});

export const tagGroup: LocalePack['tagGroup'] = /* @__PURE__ */ Object.freeze({
  remove: (label: string): string => `ܫܩܘܠ: ${label}`,
});

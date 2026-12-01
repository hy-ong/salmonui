// N'Ko (Manding) text of the @salmonui/buttons families.
import type { LocalePack } from '../../locale-pack.js';

export const button: LocalePack['button'] = /* @__PURE__ */ Object.freeze({
  loadingLabel: 'ߘߏߣߌߕߐ',
});

export const splitButton: LocalePack['splitButton'] = /* @__PURE__ */ Object.freeze({
  menuLabel: 'ߛߎߜߊ߲ߘߟߌ ߥߙߍ ߟߎ',
});

export const contextMenu: LocalePack['contextMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'ߛߎߜߊ߲ߘߟߌ ߟߛߌ',
});

export const menubar: LocalePack['menubar'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'ߕߊ߯ ߞߐߝߍ',
  scrollForward: 'ߕߊ߯ ߢߝߍ',
});

export const tagGroup: LocalePack['tagGroup'] = /* @__PURE__ */ Object.freeze({
  remove: (label: string): string => `ߓߐ: ${label}`,
});

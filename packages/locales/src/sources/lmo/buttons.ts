// Lombard (Western Lombard, in the classical Milanese-based spelling of the
// CLDR lmo data: "sginer", "sgiovedì", "coordinàa") text of the
// @salmonui/buttons families. Names stand after a colon.
import type { LocalePack } from '../../locale-pack.js';

export const button: LocalePack['button'] = /* @__PURE__ */ Object.freeze({
  loadingLabel: 'Dree a cargà',
});

export const splitButton: LocalePack['splitButton'] = /* @__PURE__ */ Object.freeze({
  menuLabel: 'Alter opzion',
});

export const contextMenu: LocalePack['contextMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Menù contestual',
});

export const menubar: LocalePack['menubar'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Spostà indree',
  scrollForward: 'Spostà innanz',
});

export const tagGroup: LocalePack['tagGroup'] = /* @__PURE__ */ Object.freeze({
  remove: (label: string): string => `Toeu via: ${label}`,
});

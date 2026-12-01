// Oromo (Qubee) text of the @salmonui/buttons families. Objects come before
// the verb and take no case ending ("{label} haqi").
import type { LocalePack } from '../../locale-pack.js';

export const button: LocalePack['button'] = /* @__PURE__ */ Object.freeze({
  loadingLabel: 'Fe’amaa jira',
});

export const splitButton: LocalePack['splitButton'] = /* @__PURE__ */ Object.freeze({
  menuLabel: 'Filannoowwan dabalataa',
});

export const contextMenu: LocalePack['contextMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Baafata haalaa',
});

export const menubar: LocalePack['menubar'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Duubatti sochoosi',
  scrollForward: 'Fuulduratti sochoosi',
});

export const tagGroup: LocalePack['tagGroup'] = /* @__PURE__ */ Object.freeze({
  remove: (label: string): string => `Haqi: ${label}`,
});

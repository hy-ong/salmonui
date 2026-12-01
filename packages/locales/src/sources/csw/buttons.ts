// Swampy Cree (syllabics) text of the @salmonui/buttons families.

import type { LocalePack } from '../../locale-pack.js';

export const button: LocalePack['button'] = /* @__PURE__ */ Object.freeze({
  loadingLabel: 'ᐯᐦᐅ',
});

export const splitButton: LocalePack['splitButton'] = /* @__PURE__ */ Object.freeze({
  menuLabel: 'ᐊᔨᐚᐠ ᑳᓇᐘᓲᓇᒥᕽ',
});

export const contextMenu: LocalePack['contextMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'ᑳᓇᐘᓲᓇᒥᕽ',
});

export const menubar: LocalePack['menubar'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'ᐅᑖᕽ ᐃᑐᐦᑕ',
  scrollForward: 'ᓃᑳᐣ ᐃᑐᐦᑕ',
});

export const tagGroup: LocalePack['tagGroup'] = /* @__PURE__ */ Object.freeze({
  remove: (label: string): string => `ᐅᑎᓇ ${label}`,
});

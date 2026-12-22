// Urdu text of the @salmonui/buttons families.
import type { LocalePack } from '../../locale-pack.js';

export const button: LocalePack['button'] = /* @__PURE__ */ Object.freeze({
  loadingLabel: 'لوڈ ہو رہا ہے',
});

export const splitButton: LocalePack['splitButton'] = /* @__PURE__ */ Object.freeze({
  menuLabel: 'مزید اختیارات',
});

export const contextMenu: LocalePack['contextMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'سیاق و سباق کا مینو',
});

export const menubar: LocalePack['menubar'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'پیچھے اسکرول کریں',
  scrollForward: 'آگے اسکرول کریں',
});

export const tagGroup: LocalePack['tagGroup'] = /* @__PURE__ */ Object.freeze({
  remove: (label: string): string => `ہٹائیں: ${label}`,
});

export const backToTop: LocalePack['backToTop'] = /* @__PURE__ */ Object.freeze({
  label: 'واپس اوپر جائیں',
});

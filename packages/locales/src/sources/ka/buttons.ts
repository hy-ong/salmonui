// Georgian (Mkhedruli) text of the @salmonui/buttons families.
import type { LocalePack } from '../../locale-pack.js';

export const button: LocalePack['button'] = /* @__PURE__ */ Object.freeze({
  loadingLabel: 'იტვირთება',
});

export const splitButton: LocalePack['splitButton'] = /* @__PURE__ */ Object.freeze({
  menuLabel: 'სხვა ვარიანტები',
});

export const contextMenu: LocalePack['contextMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'კონტექსტური მენიუ',
});

export const menubar: LocalePack['menubar'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'უკან გადაადგილება',
  scrollForward: 'წინ გადაადგილება',
});

export const tagGroup: LocalePack['tagGroup'] = /* @__PURE__ */ Object.freeze({
  remove: (label: string): string => `მოცილება: ${label}`,
});

export const backToTop: LocalePack['backToTop'] = /* @__PURE__ */ Object.freeze({
  label: 'ზემოთ დაბრუნება',
});

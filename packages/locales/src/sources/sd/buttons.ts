// Sindhi (Arabic script) text of the @salmonui/buttons families.
import type { LocalePack } from '../../locale-pack.js';

export const button: LocalePack['button'] = /* @__PURE__ */ Object.freeze({
  loadingLabel: 'لوڊ ٿي رهيو آهي',
});

export const splitButton: LocalePack['splitButton'] = /* @__PURE__ */ Object.freeze({
  menuLabel: 'وڌيڪ اختيار',
});

export const contextMenu: LocalePack['contextMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'لاڳاپيل مينيو',
});

export const menubar: LocalePack['menubar'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'پوئتي سرڪايو',
  scrollForward: 'اڳتي سرڪايو',
});

export const tagGroup: LocalePack['tagGroup'] = /* @__PURE__ */ Object.freeze({
  remove: (label: string): string => `هٽايو: ${label}`,
});

export const backToTop: LocalePack['backToTop'] = /* @__PURE__ */ Object.freeze({
  label: 'مٿي واپس وڃو',
});

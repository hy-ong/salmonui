// Ga text of the @salmonui/navigation families.

import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'Baafai',
  firstPage: 'Klɛŋklɛŋ baafa',
  previousPage: 'Baafa ni tsɔ hiɛ',
  nextPage: 'Baafa ni nyiɛ sɛɛ',
  lastPage: 'Naagbee baafa',
  previousPages: 'Baafai ni tsɔ hiɛ',
  nextPages: 'Baafai ni nyiɛ sɛɛ',
  pageButton: 'Baafa {page}',
  pageLabel: '',
  pagerInfo: 'Baafa {page} yɛ {pageCount} mli',
  pagerInfoUnknown: 'Baafa {page}',
  pagerItems: '(nii: {count})',
  pageSize: 'Nii yɛ baafa fɛɛ baafa nɔ',
  allItems: 'Fɛɛ',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'Gbɛ ni otsɔ nɔ',
  ellipsis: 'Tsɔɔ gbɛi ni ateee',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'foto ni tsakeɔ',
  slide: 'foto',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} yɛ ${total} mli` : `${index} yɛ ${total} mli`),
  previous: 'Foto ni tsɔ hiɛ',
  next: 'Foto ni nyiɛ sɛɛ',
  play: 'Je foto tsɔɔmɔ shishi',
  pause: 'Damɔ foto tsɔɔmɔ',
  indicators: 'Hala foto ni atsɔɔ',
  indicator: (index: number, _total: number, label?: string): string => (label ? `Foto ${index}: ${label}` : `Foto ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'Gbɛgbɛ ni yɔɔ ehe',
  toggle: 'Tsɔɔ loo ŋmɛ gbɛgbɛ ni yɔɔ ehe naa',
  collapse: 'Ŋmɛ gbɛgbɛ ni yɔɔ ehe naa',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'Ehe bɛ hiamɔ',
  invalid: 'Tɔmɔ',
  completed: 'Egbe naa',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'Tsi tab lɛ kɛya sɛɛ',
  scrollForward: 'Tsi tab lɛ kɛya hiɛ',
  moreTabs: 'Tab krokomɛi',
  close: 'Ŋmɛ naa',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'Krokomɛi',
  scrollBack: 'Tsi kɛya sɛɛ',
  scrollForward: 'Tsi kɛya hiɛ',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'Eeba…',
  loadError: 'Ebaaa',
  retry: 'Bɔ mɔdɛŋ ekoŋŋ',
  rename: 'Tsake {label} gbɛi',
  moved: { '=1': 'Atsi {label}', other: 'Atsi nii {count}' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'Gbɛtsɔɔmɔ',
});

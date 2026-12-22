// Malayalam text of the @salmonui/navigation families.
import type { LocalePack } from '../../locale-pack.js';

export const pager: LocalePack['pager'] = /* @__PURE__ */ Object.freeze({
  label: 'പേജുകൾ',
  firstPage: 'ആദ്യ പേജ്',
  previousPage: 'മുമ്പത്തെ പേജ്',
  nextPage: 'അടുത്ത പേജ്',
  lastPage: 'അവസാന പേജ്',
  previousPages: 'മുമ്പത്തെ പേജുകൾ',
  nextPages: 'അടുത്ത പേജുകൾ',
  pageButton: 'പേജ് {page}',
  pageLabel: '',
  pagerInfo: 'പേജ് {page} / {pageCount}',
  pagerInfoUnknown: 'പേജ് {page}',
  pagerItems: { one: '({count} ഇനം)', other: '({count} ഇനങ്ങൾ)' },
  pageSize: 'ഓരോ പേജിലെയും ഇനങ്ങൾ',
  allItems: 'എല്ലാം',
  goToPage: 'പേജിലേക്ക് പോകുക',
});

export const breadcrumbs: LocalePack['breadcrumbs'] = /* @__PURE__ */ Object.freeze({
  label: 'നാവിഗേഷൻ പാത',
  ellipsis: 'പാതയിലെ മറച്ച ഇനങ്ങൾ കാണിക്കുക',
});

export const carousel: LocalePack['carousel'] = /* @__PURE__ */ Object.freeze({
  carousel: 'കറൗസൽ',
  slide: 'സ്ലൈഡ്',
  slideLabel: (index: number, total: number, label?: string): string => (label ? `${label}, ${index} / ${total}` : `${index} / ${total}`),
  previous: 'മുമ്പത്തെ സ്ലൈഡ്',
  next: 'അടുത്ത സ്ലൈഡ്',
  play: 'സ്വയമേവയുള്ള സ്ലൈഡ് ഷോ ആരംഭിക്കുക',
  pause: 'സ്വയമേവയുള്ള സ്ലൈഡ് ഷോ നിർത്തുക',
  indicators: 'കാണിക്കേണ്ട സ്ലൈഡ് തിരഞ്ഞെടുക്കുക',
  indicator: (index: number, _total: number, label?: string): string => (label ? `സ്ലൈഡ് ${index}: ${label}` : `സ്ലൈഡ് ${index}`),
  fraction: (index: number, total: number): string => `${index} / ${total}`,
});

export const sidebarLayout: LocalePack['sidebarLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'സൈഡ്ബാർ',
  toggle: 'സൈഡ്ബാർ കാണിക്കുക അല്ലെങ്കിൽ മറയ്ക്കുക',
  collapse: 'സൈഡ്ബാർ ചുരുക്കുക',
});

export const stepper: LocalePack['stepper'] = /* @__PURE__ */ Object.freeze({
  optional: 'നിർബന്ധമല്ല',
  invalid: 'പിശക്',
  completed: 'പൂർത്തിയായി',
});

export const tabs: LocalePack['tabs'] = /* @__PURE__ */ Object.freeze({
  scrollBackward: 'ടാബുകൾ പിന്നോട്ട് സ്ക്രോൾ ചെയ്യുക',
  scrollForward: 'ടാബുകൾ മുന്നോട്ട് സ്ക്രോൾ ചെയ്യുക',
  moreTabs: 'കൂടുതൽ ടാബുകൾ',
  close: 'അടയ്ക്കുക',
  addTab: 'ടാബ് ചേർക്കുക',
});

export const toolbar: LocalePack['toolbar'] = /* @__PURE__ */ Object.freeze({
  more: 'കൂടുതൽ',
  scrollBack: 'പിന്നോട്ട് സ്ക്രോൾ ചെയ്യുക',
  scrollForward: 'മുന്നോട്ട് സ്ക്രോൾ ചെയ്യുക',
});

export const treeView: LocalePack['treeView'] = /* @__PURE__ */ Object.freeze({
  loading: 'ലോഡ് ചെയ്യുന്നു…',
  loadError: 'ലോഡ് ചെയ്യാനായില്ല',
  retry: 'വീണ്ടും ശ്രമിക്കുക',
  rename: 'പേര് മാറ്റുക: {label}',
  moved: { one: '{label} നീക്കി', other: '{count} ഇനങ്ങൾ നീക്കി' },
});

export const sidebarMenu: LocalePack['sidebarMenu'] = /* @__PURE__ */ Object.freeze({
  label: 'പ്രധാന മെനു',
});

// Malayalam text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const emptyState: LocalePack['emptyState'] = /* @__PURE__ */ Object.freeze({
  noData: 'ഡാറ്റയില്ല',
});

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'വലുപ്പം മാറ്റുക',
  collapsePane: 'ചുരുക്കുക',
  expandPane: 'വികസിപ്പിക്കുക',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'പാനൽ',
  instructions: 'പാനൽ എടുക്കാൻ Enter അല്ലെങ്കിൽ Space അമർത്തുക. അമ്പടയാള കീകൾ അത് നീക്കുന്നു, Shift-നൊപ്പം അമ്പടയാള കീകൾ വലുപ്പം മാറ്റുന്നു, Enter അല്ലെങ്കിൽ Space അത് താഴെ വയ്ക്കുന്നു, Escape റദ്ദാക്കുന്നു.',
  grabbed: '{label} എടുത്തു. വരി {row}, കോളം {column}.',
  moved: '{label} നീക്കി. വരി {row}, കോളം {column}.',
  resized: '{label}, പുതിയ വലുപ്പം: {width} × {height}.',
  dropped: '{label} താഴെ വച്ചു. വരി {row}, കോളം {column}.',
  cancelled: '{label} പഴയ സ്ഥാനത്ത് തിരികെ വച്ചു. വരി {row}, കോളം {column}.',
});

// Zarma (Zarmaciine) text of the @salmonui/layout families.
import type { LocalePack } from '../../locale-pack.js';

export const splitter: LocalePack['splitter'] = /* @__PURE__ */ Object.freeze({
  resizePane: 'Beeray barmay',
});

export const dashboardLayout: LocalePack['dashboardLayout'] = /* @__PURE__ */ Object.freeze({
  panel: 'paano',
  instructions: 'Enter wala Space: ka paano sambu. ← ↑ → ↓: ka dirandi. Shift nda ← ↑ → ↓: ka beeray barmay. Enter wala Space: ka jisi. Escape: ka naŋ.',
  grabbed: '{label}, a sambu: žeeri {row}, kolon {column}.',
  moved: '{label}: žeeri {row}, kolon {column}.',
  resized: '{label}: beeray {width} × {height}.',
  dropped: '{label}, a jisi: žeeri {row}, kolon {column}.',
  cancelled: '{label}, a ye: žeeri {row}, kolon {column}.',
});

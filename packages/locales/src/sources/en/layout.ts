// English text of the @salmonui/layout families: the built-in text of the
// components, kept equal to it by `npm run locales:english`.

export const typography = /* @__PURE__ */ Object.freeze({
  copy: 'Copy',
  copied: 'Copied',
  expand: 'Expand',
  collapse: 'Collapse',
});

export const splitter = /* @__PURE__ */ Object.freeze({
  resizePane: 'Resize',
});

export const dashboardLayout = /* @__PURE__ */ Object.freeze({
  panel: 'panel',
  instructions: 'Press Enter or Space to pick up the panel. Arrow keys move it, Shift with the arrow keys resizes it, Enter or Space drops it, Escape cancels.',
  grabbed: '{label} picked up at row {row}, column {column}.',
  moved: '{label} moved to row {row}, column {column}.',
  resized: '{label} resized to {width} by {height}.',
  dropped: '{label} dropped at row {row}, column {column}.',
  cancelled: '{label} returned to row {row}, column {column}.',
});

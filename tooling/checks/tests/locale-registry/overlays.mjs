// Locale families of @salmonui/overlays (see ../locale-coverage.test.mjs).
// Dialog and Drawer read the `dialog` family of the dialog core (core.mjs).
export default {
  alertDialog: { keys: ['ok', 'cancel', 'loading', 'error'] },
  tour: { defaults: [{ module: 'packages/overlays/dist/tour/Tour.js', export: 'TOUR_DEFAULT_LOCALE_TEXT' }] },
};

// Locale families of @salmonui/buttons (see ../locale-coverage.test.mjs).
export default {
  button: { keys: ['loadingLabel'] },
  splitButton: { keys: ['menuLabel'] },
  contextMenu: { defaults: [{ module: 'packages/buttons/dist/menu/ContextMenu.js', export: 'CONTEXT_MENU_DEFAULT_LOCALE_TEXT' }] },
  menubar: { defaults: [{ module: 'packages/buttons/dist/menu/Menubar.js', export: 'MENUBAR_DEFAULT_LOCALE_TEXT' }] },
  tagGroup: { keys: ['remove'] },
  backToTop: { keys: ['label'] },
};

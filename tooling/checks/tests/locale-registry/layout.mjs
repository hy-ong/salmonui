// Locale families of @salmonui/layout (see ../locale-coverage.test.mjs and
// ./navigation.mjs for the entry format). Splitter keeps its one English
// strings inline (`?? 'Resize'`), so its keys are listed here, as EmptyState does. Avatar reads no
// provider: its entry is a server-component-safe module without hooks or
// context.
export default {
  typography: { defaults: [{ module: 'packages/layout/dist/typography/interactive.js', export: 'TYPOGRAPHY_DEFAULT_LOCALE_TEXT' }] },
  emptyState: { keys: ['noData'] },
  splitter: { keys: ['resizePane', 'collapsePane', 'expandPane'] },
  dashboardLayout: { defaults: [{ module: 'packages/layout/dist/dashboard-layout/DashboardLayout.js', export: 'DASHBOARD_LAYOUT_DEFAULT_LOCALE_TEXT' }] },
  image: { defaults: [{ module: 'packages/layout/dist/image/text.js', export: 'IMAGE_DEFAULT_LOCALE_TEXT' }] },
  result: { defaults: [{ module: 'packages/layout/dist/result/text.js', export: 'RESULT_DEFAULT_LOCALE_TEXT' }] },
};

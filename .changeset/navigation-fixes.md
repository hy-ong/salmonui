---
'@salmonui/navigation': patch
---

Navigation fixes.

- Tabs: disabled link tabs and the close button inside a link tab no longer navigate, a tab chosen in `onClose` is kept, a selected disabled tab is no longer a second tab stop, and switching the overflow or orientation measures the tabs again.
- TreeView: disabled items render no link, following a row's link no longer fires `onItemClick` twice, Alt+Arrow no longer loses items of a multiple selection, a rename committed by blur leaves the focus where it went, and a tree that grows or was hidden at mount shows its rows.
- Stepper: `null` and `false` children no longer shift the numbering, and a value past the last step keeps a tab stop.
- Accordion: find-in-page works again on items that were hidden and shown.
- Carousel: auto-play goes on after a prevented change, and a finger resting half way no longer changes the slide in browsers without `scrollend`.
- Toolbar: labelled groups no longer clip the last item, and scroll icons follow the nearest `dir`.
- SidebarMenu: choosing a flyout item returns focus to its trigger, and a new `items` array keeps the branches the user closed.
- Breadcrumbs: collapsed items keep their `onClick` and `rel`. Pager: Enter in the page field no longer submits an outer form.
- Arrow keys with Alt, Ctrl or Cmd in Stepper and Accordion, and with Alt or Cmd in a TreeView that does not move items, are left to the browser.

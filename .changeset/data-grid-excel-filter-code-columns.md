---
'@salmonui/data-grid': patch
---

A column's new `filter.options` (`{ value, label }[]`) declares every value of a code column with its text. The value select of Equal / Not equal in the menu dialog and the Excel custom filter lists these, so it no longer depends on the rows the other filters leave (it was empty when they left none) or on the data source answering facets (it fell back to a text box over a remote source without facets, or while the checklist was searched or cut by its page size). Without `filter.options` the select lists a local lookup's rows, then a `select` editor's `editorProps.options` (a column with that editor now gets the select too), and only then the column's facet as before. The checklist still lists the facet.

The custom filter dialog shows Match case only while one of its conditions types its value: two conditions that pick a code from the value select hide it, and the applied condition then carries no `matchCase`. A `renderFilter` editor keeps the box.

A filter dialog with too little room below its header keeps that place and limits its height to the room: the value list gets shorter (down to three values) and scrolls inside, and OK / Cancel stay in view. It used to move up over its own header when it fit on neither side. With less than 240 px below it opens above the header when it fits there or more room is there, its bottom edge on the header's top. The column menu, column chooser and filter builder still move above when they fit there, and otherwise take the larger side with a limited height instead of covering their anchor. A `maxHeight` in `styles.filterMenu` replaces the limit. Keyboard paging in the value list keeps the active value in view in a shortened list.

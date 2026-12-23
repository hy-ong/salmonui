---
'@salmonui/dropdowns': patch
---

Dropdown fixes.

- Select all keeps created items and values from `selectedItems`, TreeSelect keeps checked values whose nodes are not loaded, and an item picked from a remote source keeps its label.
- Controls in `popupHeader` and `popupFooter` can be used without the popup closing.
- Combobox: Escape no longer clears a read-only value and is left to an enclosing dialog when there is nothing to clear, `onInputChange` reports the label of the committed value, and an inline `sorting.sortBy` keeps the user's sort.
- Searching makes the option whose label is the typed text active before other matches, in `Select`, `Combobox` and `TreeSelect`, and `autofill` no longer completes a text that already is a label.
- Listbox: Escape clears a search with no matches, the Shift range survives a search or new data, and the active option is no longer hidden under a sticky group header.
- Remote lists no longer stay in a loading state when reads are aborted or held by `minSearchLength`. Keys of an IME composition no longer pick, toggle or commit.

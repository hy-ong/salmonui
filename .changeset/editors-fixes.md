---
'@salmonui/editors': patch
---

Editor fixes.

- InlineEdit: Escape or closing during an async rule no longer saves the dropped draft, and moving to another field of a Dialog counts as leaving the editor. A disabled InlineEdit is left out of form data.
- MarkdownEditor: commands on empty lines, tables and nested lists insert the right text, link and image text is escaped, pasted images follow edits made while they upload, and a read-only editor ignores commands.
- ImageEditor: Escape keeps the old text and Enter commits once, a crop restarts after a rotation or undo, panels show the real value after a cancelled change, a new `src` replaces an opened file, and browser zoom and reload shortcuts work.

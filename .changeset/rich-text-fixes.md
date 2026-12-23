---
'@salmonui/rich-text': patch
---

Rich text fixes.

- Sanitizing: `insertEmbed` refuses URLs the sanitizer drops, `getHtml({ xhtml: true })` is sanitized like `getHtml()`, long digit or space runs in pasted styles no longer freeze the page, and nested `div` paragraphs stay separate.
- Commands apply to every cell of a cell selection, and changing the block type in a figure caption keeps the image. Nested lists convert in place.
- RichTextEditor: editing a link keeps its title and target, a refused embed URL keeps the dialog open, and the source view cannot change a read-only editor.
- BlockEditor: read only blocks the context menu, the inline code button formats the selection, a new image width keeps the proportions, and the slash menu is announced to assistive technology.

---
'@salmonui/layout': patch
'@salmonui/data-grid': patch
---

Even spacing on a list page. A `Container` pads all four sides by one gutter, the new public `--salmon-container-gutter` variable (16px; `--salmon-container-padding-block` and `--salmon-container-padding-inline` still override one axis): the inline padding was 16px to 32px and the block padding 24px. A `Stack` directly inside a Container defaults its gap to that gutter instead of 1rem, so the sections of a page sit as far apart as they sit from the sidebar and the app bar; a `gap` prop or `--salmon-stack-gap` still wins and nested Stacks keep their own default (1rem on the page, 12px inside a container such as a Card body). A `Card` without `padding` pads its parts 12px on both axes (the same as `sm`) instead of 8px block and 12px inline. The Data Grid toolbar and group panel pad 8px above and below their 32px controls instead of 4px, so a toolbar is 49px tall instead of 44px and its controls sit on whole pixels (they were 1.5px off center); the inline padding, in line with the header text, is unchanged.

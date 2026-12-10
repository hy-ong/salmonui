---
'@salmonui/layout': minor
---

Container: `minHeight` (px or a CSS length, padding included) sets a minimum height. With `fill` the Container is then a flex column at least that tall whatever its parent's height, so a `Stack justify="center"` inside centers its content, such as a sign-in Card in the middle of the viewport (`<Container fill minHeight="100dvh" maxWidth="28rem">`). Without it nothing changes.

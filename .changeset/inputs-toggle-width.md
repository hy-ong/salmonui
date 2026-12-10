---
'@salmonui/inputs': minor
---

Behavior change: a standalone `Switch` or `Checkbox` is as wide as its control and label. Before, a container that stretches its children (a grid cell, a column flexbox) stretched the field and its label across the whole row, so text placed after it could not follow it and a press on the empty space of the row toggled it; that space no longer toggles. The labels of a vertical `CheckboxGroup` or `RadioGroup` keep their own width the same way (the group itself is laid out as before).

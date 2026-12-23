---
'@salmonui/chat': patch
---

Conversation: a response without text no longer stays pending, Stop settles at once when the adapter ignores the signal, histories that load after mount show the latest messages, older pages keep loading until the view is full, and Delete, Regenerate and Retry keep the focus. The composer accepts no drops or dictation while disabled, and dictation no longer brings sent text back. InlineAssist no longer sends on the Enter that ends an IME composition. TextSuggest drops its suggestion when the field is cleared, and SmartPaste leaves a field alone when the answer does not fit it.

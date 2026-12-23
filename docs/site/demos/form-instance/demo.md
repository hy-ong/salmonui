---
title: Form instance, lists and watched values
description: A horizontal Form that holds its values, with useForm, FormList, useWatch and a field that drops its value when it unmounts.
category: inputs
---

"Fill in" sets several values with `form.setFieldsValue`, "Check" runs
`form.validateFields`, and "Reset" returns to `initialValues`. The guests are
a `FormList`: a row keeps its text, message and focus when it moves. The
summary reads the values with `useWatch`. "Meeting link" has
`preserve={false}`: uncheck "Online" and check it again, and it is empty.

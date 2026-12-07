---
title: Call flow designer
description: Build a voice application with reusable components, try a draft and publish a version for callers.
order: 24
icon: flowchart
---

Use a call flow when a caller's path depends on several decisions, such as opening hours, a key press and an API response.

![The Fernhill IT order line open in the call flow designer](shot:docs-flows)

## Build a flow

1. Open **Call flows** and choose **Add call flow**. Give the flow a department, name and free internal number. Under **Start from**, choose a template, a file or **A short welcome**.
2. Open the flow and choose **Add component**. Select each component to edit its settings and direct each output to the next component. Use the canvas or the outline and properties to make those connections.
3. Select **Save draft**, then **Test run**. Enter sample caller details and keys. Read the trace and check both the intended path and the fallback. Use sample HTTP responses to test without calling the external service.

## Publish for callers

Select **Publish…** to make the checked draft live. Use the flow as a destination for an incoming number, rule or menu, or dial its internal number. Callers use the published version. Draft changes stay in the designer. Use the versions list to publish an older version or bring it back into the draft.

Keep credentials in the flow's secrets controls. If a published flow refers to a destination you delete, a later transfer fails and the flow takes its fallback. Parallel branches and predictive dialing are outside the designer's current controls.

## Permissions and command line

Use `callflow.view` to see flows in the departments it covers. Use `callflow.edit` to create, test and publish. The server-wide rules for HTTP requests need `server.config`.

List published and draft flows with the [call flow commands](/docs/command-line/reference/call-flows).


```bash
neopbx call-flows list
```

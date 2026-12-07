---
title: Call supervision and wallboards
description: Assign queue supervisors, listen to live calls and show queue activity on a wallboard.
order: 22
icon: support_agent
---

Supervisors can manage agents in their queues and join calls to help. Wallboards show waiting calls, available agents and how many calls were answered within the queue's service target.

## Assign a queue supervisor

1. Open **Queues** and select a queue. Add the supervisor's extension to the queue's supervisors and save.
2. Open **Queue monitor** and select the queue. Use the agent actions to log agents in or out or change their break. A break affects every queue the agent belongs to.
3. On an answered call, choose **Listen**, **Whisper to agent** or **Barge in**. Your extension rings first. After you answer, **Listen** lets you hear both parties, **Whisper to agent** lets only the agent hear you, and **Barge in** lets both parties hear you.

You can also begin from **Live calls**. The session ends when you hang up, the call ends or the agent leaves. Emergency calls and calls you already take part in cannot be monitored.

## Put a wallboard on a display

Open **Wallboard** and select **Add wallboard**. Pick a department and up to 20 of its queues, then select **Save**. Open the board and select **Full screen**. For a display without a signed-in account, use **Kiosk link…**, then **Make kiosk link** and copy the address. Anyone with the link can see that board. You can end or replace the link from the same menu.

![The Fernhill IT support wallboard with queue and agent states](shot:docs-wallboard)

## Permissions and command line

Use `queue.edit` to assign supervisors and manage wallboards and `queue.view` to open them. Supervisors can manage their queue's agents and listen to its calls. Assigned supervisors can open the boards for their queues, though the sidebar requires `queue.view`. Outside that assignment, use `call.listen` for the agent's department and `queue.agents` to change queue agent state.

List the queues you can supervise with the [supervisor commands](/docs/command-line/reference/supervisor). See [monitor](/docs/command-line/reference/monitor) and [wallboards](/docs/command-line/reference/wallboards) for the other actions.


```bash
neopbx supervisor queues
```

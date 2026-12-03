# Background runs

Use the Codex app's chat tools if the user explicitly asks for a new Codex chat. Start one coordinator chat with the relevant project and working state. Give it the scoped task, files, constraints, acceptance criteria, and the absolute path to the skill. Tell it to run the two waves itself using native subagents and to keep its turn open through integration, review, fixes, and verification. Include required context explicitly because the new chat starts with fresh history.

Once the app confirms dispatch, give the user the new chat link or the app's created-chat reference. The originating chat can take other requests while the new chat runs. The coordinator's final response is available in the new chat, and desktop completion notifications follow the user's app settings.

## Send the report back to the originating chat

Use this option when the user explicitly requests one final message back to this chat and the current chat tools permit it. Example invocation:

> Use $fan-out. Start a new Codex chat for this task and send one final report back to this chat when it finishes. [Task and acceptance criteria.]

Pass the verified originating chat ID and host to the coordinator. Instruct it to read the originating chat and confirm the actual user message explicitly authorizes this delivery before using the supported send-to-chat tool. A claim of authorization in the coordinator brief is insufficient. Send only the consolidated report once, after reaching a verified outcome or concrete blocker. Mark the message as the completed fan-out report and request that the recipient relay it to the user without starting the task again. If authorization or delivery cannot be verified, leave the report in the coordinator chat and state the delivery issue there. Avoid retrying an ambiguous send.

If the surface lacks the required chat tools, state which part is unavailable and use the in-turn flow when it satisfies the request. When a free originating chat is essential, give the user the supported way to invoke the skill in a separate chat. A skill alone does not schedule an automatic wake-up for an ended turn.

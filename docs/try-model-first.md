# Try model-first development

The [pickup desk reference](../examples/pickup-hold/reference.mjs) simulates reserving an item. Two customers can see the same item screen after different setup steps. The test driver records the screen, outstanding request IDs and saved holds after each event.

From the repository root, run:

```sh
bun examples/pickup-hold/reference.mjs
```

In a new Codex chat opened in this checkout, use the prompts below. For an uninstalled draft, give Codex the matching `skills/<name>/SKILL.md` paths to read directly. Keep generated models, previews and implementations in a separate scratch directory.

For local model checking, use the official `$stately` skill. If you want to install it in a test project, run `bunx skills add statelyai/skills --skill stately` there and choose Codex. The local checker works without a Stately account. Connecting the optional MCP server lets you save a model to Stately when you choose to. [Stately setup](https://stately.ai/docs/skills)

**Discover the existing behavior**

> Read skills/find-implicit-state/SKILL.md. Find the implicit state in examples/pickup-hold/reference.mjs. Run the fixture. Show which evidence supports the different outcomes of Reserve, who owns each piece of state, and one short sequence worth discussing with the product owner.

**Review the model**

> Read skills/model-app-behavior/SKILL.md. Extract a model for pickup reservations from the inventory and traces. Give me the frontend transitions, contract effects, scenario IDs, and one consequential decision. Use the upstream Stately skill if available. Tell me which properties you actually checked and show me the model before designing the UI.

At model review, decide what repeated Reserve should do while a request is pending. The reference can start two requests and save two holds. You can preserve that behavior or specify a single-request rule for the recreation. Accept the model revision that expresses your choice.

**Try the UI proposal and replay**

> Read skills/clone-app-behavior/SKILL.md and skills/show-me/SKILL.md. Use the accepted pickup model to propose an original UI in a scratch directory. Let me exercise desk selection, a delayed response, failure and retry. Show me the preview for approval.

After you accept the preview, ask Codex to implement the slice in the scratch project and replay A–D. Inspect the visible states and hold counts. If you chose single-request handling, D should create one hold and the comparison should identify that intentional difference. For an architecture walkthrough, ask `$show-me-arhitecture` to trace one approved transition across the UI and backend.

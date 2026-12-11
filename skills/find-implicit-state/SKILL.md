---
name: find-implicit-state
description: Discover the state machines implicit in existing code and observed flows. Trace scattered state owners, hidden context, guards, and effects to source locations or replayable observations before proposing changes.
---

# Find implicit state

Start with the user's scope. For an app-wide inventory, work by feature or state owner and record the coverage. For a single flow, trace from its public entry point through handlers, stores, services and persistence. Include the event that completes each asynchronous operation.

1. Follow the values that decide which events are accepted or what they do. For each candidate, identify its owner, initial conditions, writers, readers, events, and observable effects. Cite code locations, tests, or trace steps. Distinguish derived display values from independent state. Include history, persisted selections, in-flight work, or external messages where they change the outcome.
2. Derive a transition table for the consequential candidates. Record `from | event | guard | next | effect | evidence`. Exercise the same event from different histories. A screenshot is evidence about appearance. A second observed outcome can justify splitting a state or adding a guard. Keep ordinary data in context when it leaves the relevant behavior equivalent.
3. Use the installed upstream `$stately` implicit-machine workflow when available. Start with its source-linked candidates and verify their ownership and transitions against the app. For explicit XState configs, read the machine directly. For a black-box flow, use observed event sequences and mark the internal mechanism as inferred. [Stately agent skills](https://stately.ai/docs/skills)
4. Choose a surprising or invalid combination and give the shortest event sequence that could reach it. Mark the result as observed, source-inferred, or confirmed by replay. A model-checker counterexample establishes a path in that model. Replay it through the app before calling it a confirmed app defect.

Return the inventory, evidence and unanswered questions. Rank findings by what the user can observe, such as a second write on repeated submit. For each consequential unknown, give one observation that would distinguish the alternatives. Keep discovery read-only unless the user also asked for a change. Pass the table and trace IDs to `$model-app-behavior` when the user wants a reviewable model.

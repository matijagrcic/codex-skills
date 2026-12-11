---
name: model-app-behavior
description: Extract or design a reviewable behavioral model from source, traces, or product intent. Specify frontend states, backend contracts, evidence, and invariants with the user before designing the UI.
---

# Model app behavior

Choose a bounded flow and name the outcome the user cares about. For an existing flow, read the code, traces, tests or a prior state inventory. For a new flow, work from the user's scenarios and label proposed rules. Preserve the difference between observed behavior, inferred mechanisms, and intended behavior. Capture conflicting evidence alongside the competing explanations.

## Write the model

Use the project's design-document location or a small Markdown model for the flow. Give rules, transitions, contracts and traces short stable IDs so a reviewer can point to a change. Capture the following elements where they affect the flow.

| Part | What to capture |
| --- | --- |
| Scope and state | Actors, initial conditions, who owns each state, and the context that affects decisions. Identify what survives navigation or restart when relevant. |
| Transitions | From-state, event, guard, next state, visible outcome, and effect or contract ID. Include completion and failure events for async effects. |
| Contracts | Triggering transition, inputs, outputs, side effects, owner and failure semantics. Include ordering, retries or deduplication where they matter. Label unobserved internals as hypotheses. |
| Scenarios | Starting conditions, ordered events, expected visible and data effects, evidence IDs and the source of each expectation. Preserve unknown outcomes. |
| Invariants and decisions | A concrete rule to check, its scope and evidence, plus unresolved questions that would change the design. |

Start coarse. Try an event after two different histories. Split a state or add a guard when the outcomes diverge. Merge equivalent cases or lift shared transitions to a parent when that simplifies the model. Keep the data differences required by later steps. For a new flow, ask the human to choose between concrete scenarios where requirements leave the outcome open.

## Check and review

- Replay representative and conflicting traces against the transition table. Trace frontend actions through the matching backend contract. Investigate disagreements and correct the model, recording the evidence for the change.
- When installed, use `$stately` to visualize the flow and check its invariants locally. Use its bundled checker and current instructions for the model and rules format. A finite-state model can use the native checker. Use TLA+ when its semantics fit the problem or the project already has a spec. Report the exact rules, bounds, checker result and counterexample. Record any unchecked rules. A Stately account is optional for local checks. [Stately skill](https://github.com/statelyai/skills/tree/main/skills/stately)
- If the checker is unavailable, exercise named traces or run the project's model tests and identify the checks actually run. Use the installed XState version's companion skill only when an executable XState implementation is wanted.
- Show the user the transition table or statechart, one representative flow, a meaningful alternate outcome, and any decisions they own. Ask for the specific model revision and scope to be accepted or corrected before UI design. Fold corrections into the same model. A model-only request ends with the model available for review.
- For a UI task, hand the approved revision, scenario IDs, enabled actions and effects to `$show-me` for the interactive UI proposal. Retain the separate preview approval before product implementation. Reuse an existing approval for the same scope. When evidence changes an accepted behavior, bring the changed rule back to the reviewer.

---
name: fan-out
description: Run a two-wave Codex fan-out when the user asks for an orchestrator, parallel builders, independent reviewers, and one consolidated final report.
---

# Fan Out

When the user invokes this skill to run a task, spawn Codex subagents for the parallel builder and reviewer waves below. A request to explain or change the workflow calls for prose or edits only.

## Choose the coordinator

Use the current turn as the coordinator by default. A dedicated orchestrator subagent can own the full run when the runtime permits nesting with enough slots left for useful parallelism. Brief it once with the objective, paths, constraints, acceptance criteria, and the absolute path to this skill. Tell it to run the waves below as coordinator, collect the worker results itself, and return a single final report. If that nesting would leave fewer than two worker slots, coordinate in the current turn.

When the user expressly asks to run in a new Codex chat, follow [Background runs](references/background-runs.md). Use the configured Codex models and reasoning settings unless the user requests overrides the runtime supports.

## Run the two waves

1. **Write the contract.** Inspect the workspace and available checks. Define the outcome, acceptance criteria, shared interfaces, integration order, and ownership. Split independent work by deliverable or file group. Aim for four builder assignments when there are four meaningful units. Keep tightly coupled edits with one owner. Honor applicable project instructions and approval gates before dispatching the affected work.
2. **Build in parallel.** Give each builder the shared contract, its exact output and writable paths, its checks, and what to report. Use disjoint writes or isolated workspaces. Keep shared files and integration with the coordinator. Launch independent assignments up to available capacity, queue the rest, and collect every result. Ask workers to return changes, checks, and blockers to the coordinator. Workers are leaf agents.
3. **Integrate and check.** Verify the actual outputs against the contract. Assemble them into one candidate and run the relevant checks across component boundaries. Preserve unrelated work and confirm that the candidate is stable before requesting review.
4. **Review independently.** Assign fresh, read-only reviewers to the integrated candidate. Aim for one review per workstream and cover cross-component behavior explicitly. Give reviewers the shared contract, candidate location, and the checks or evidence to inspect. Request actionable findings with impact and a file, line, or artifact reference. If fresh agents are unavailable, cross-assign reviewers away from their own changes. If independent review is unavailable, perform the remaining checks directly and report the gap.
5. **Fix and verify.** Confirm findings, give fixes to one owner per affected area, and rerun affected checks. Seek targeted re-review when a fix changes reviewed behavior. Keep the candidate open until the acceptance criteria are verified or a concrete blocker remains.

Use the runtime's wait and completion tools while workers run. Reuse or release finished slots where supported. If subagents are unavailable, complete the feasible work and state which parts ran directly. Keep routine worker messages and raw logs at the coordinator. Surface decisions that require the user and answer status requests. Deliver one final report with the result, artifact locations, checks run, fixes made, and any material gaps. If a separate orchestrator ran the waves, check its reported result against the artifacts before relaying it.

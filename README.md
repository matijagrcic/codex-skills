# Codex skills

Reusable Codex skills by Matija Grcic.

| Skill | Purpose |
| --- | --- |
| [steer-work](skills/steer-work/SKILL.md) | Carry sustained implementation and research through a persistent manager, runners, written steers, and scheduled checks. |
| [fan-out](skills/fan-out/SKILL.md) | Run parallel builders, integrate their work, and send it through independent review before returning one report. |
| [name-tasks](skills/name-tasks/SKILL.md) | Name or rename Codex chats with accurate, consistent titles that are easy to scan. |
| [situational-awareness](skills/situational-awareness/SKILL.md) | Make the current situation, evidence, and corrections visible across participants and distribute reasoning across complementary roles. |
| [find-implicit-state](skills/find-implicit-state/SKILL.md) | Trace hidden state, event handlers, guards, and side effects to their owners and evidence. |
| [model-app-behavior](skills/model-app-behavior/SKILL.md) | Turn observations or product intent into a reviewable statechart, backend contracts, and replay scenarios. |
| [clone-app-behavior](skills/clone-app-behavior/SKILL.md) | Recreate an app flow from evidence and verify its observable behavior against the reference. |
| [show-me](skills/show-me/SKILL.md) | Walk through a behavior model and turn an approved flow into an interactive desktop and mobile UI preview. |
| [show-me-arhitecture](skills/show-me-arhitecture/SKILL.md) | Propose or explain software architecture with Mermaid diagrams, typed interfaces, and clear ownership of data and state. |
| [roboflow](skills/roboflow/SKILL.md) | Describe what you want to detect, measure, or extract from images or video. Codex builds and tests the Workflow in Roboflow. [Example guide](skills/roboflow/references/roboflow-mcp-guide.md) |

**Try a model-first flow**

Start with `$find-implicit-state` for existing code or `$model-app-behavior` for a new flow. Review what happens when the same action is taken from different starting conditions. Once you accept the model, `$show-me` turns its scenarios into a UI proposal for your approval. Use `$clone-app-behavior` to carry that process through implementation and replay against a reference. [Try the pickup desk example locally](docs/try-model-first.md)

**Install**

Ask Codex to install the skill you want from its folder.

```text
Use $skill-installer to install steer-work from
https://github.com/matijagrcic/codex-skills/tree/main/skills/steer-work
```

```text
Use $skill-installer to install fan-out from
https://github.com/matijagrcic/codex-skills/tree/main/skills/fan-out
```

```text
Use $skill-installer to install name-tasks from
https://github.com/matijagrcic/codex-skills/tree/main/skills/name-tasks
```

```text
Use $skill-installer to install situational-awareness from
https://github.com/matijagrcic/codex-skills/tree/main/skills/situational-awareness
```

```text
Use $skill-installer to install show-me-arhitecture from
https://github.com/matijagrcic/codex-skills/tree/main/skills/show-me-arhitecture
```

```text
Use $skill-installer to install roboflow from
https://github.com/matijagrcic/codex-skills/tree/main/skills/roboflow
```

Each skill works independently and will be available on the next turn after installation.

`steer-work` was previously named `manage-project`. The [old entry](skills/manage-project/SKILL.md) remains as a compatibility pointer for existing prompts and shared links; new installations and invocations should use `steer-work`.

**Use steer-work**

Start in the workspace where the work belongs. Give the agent an outcome and a way to verify it:

```text
Use $steer-work to carry this work through to verified completion.

Outcome: [desired result]
Constraints: [requirements and exclusions]
Done when: [observable acceptance criteria]

I authorize you to create and message separate runner chats for this
project, create isolated worktrees when useful, and create a scheduled
heartbeat in this manager chat every 15 minutes.

Keep at most two runners active in addition to the manager. Record my
steers and reconcile them with the full brief before dispatching work.
Verify results, keep unchanged monitoring quiet, and pause the
heartbeat when finished or when all progress needs my input.
```

The manager keeps a small durable record, delegates independent work, reviews evidence, and integrates results. The defaults are one manager, at most two active runners, and a 15-minute heartbeat; adjust them in your request.

This workflow uses ordinary chats and a saved automation rather than activating Goal mode. It requires a Codex environment with chat coordination and same-chat scheduling tools. Local scheduled work requires the host and desktop app to remain running. If a capability is unavailable, the skill reports the limitation instead of claiming background work is active.

The per-session subagent concurrency setting does not establish a global cap on independent runner chats. The manager enforces the requested runner limit. See the [optional subagent configuration](skills/steer-work/references/codex-runtime.md#optional-subagent-concurrency-setting) for Matija's clarification of the two-subagent setting.

If installed, `communicate-clearly` supplies additional handoff and reporting guidance. Essential communication principles are included in `steer-work`, so the companion is optional.

**Use name-tasks**

`name-tasks` gives chats a clear action and specific target, such as `Investigating checkout timeouts` or `Verifying checkout retries`. It follows Shreya Shankar's [article on readable AI text at scale](https://fsdatalab.github.io/blog/agent-text-at-scale/): consistent structure and vocabulary, distinctive words early, and variation that communicates real differences. Completion wording requires evidence.

Use it for the current chat, selected chats, or a project's titles:

```text
Use $name-tasks to rename the tasks in [project name]. Read enough context
to name each task accurately, keep the titles consistent and easy to scan,
and verify the saved changes.
Report any tasks you could not inspect or rename.
```

For suggestions without changes, ask: `Use $name-tasks to propose a clearer title for this chat.` Naming does not start runners or a heartbeat. The full workflow lives in [name-tasks](skills/name-tasks/SKILL.md); the earlier task-naming reference remains as a compatibility link.

**Use situational-awareness**

```text
Use $situational-awareness to make the current state and exceptions visible
across this work. Check what each participant can see, how corrections reach
them, and which independent checks would improve our next decisions.
```

Use it on its own or with `steer-work`. [Norman’s cockpit example](skills/situational-awareness/references/cockpit.md) shows how the arrangement of controls helps pilots stay aware of each other’s actions.

See [sources and design](docs/sources.md) for the evidence behind the workflow. No claim is made that this approach universally outperforms Goals.

**License**

[MIT](LICENSE). Attribution for adapted delegation guidance is preserved in [third-party notices](THIRD_PARTY_NOTICES.md).

# Sources and design

The workflow combines a persistent manager, written steering history, independent runners, and a same-chat heartbeat. The default cadence and concurrency are adjustable design choices.

- [Eric Provencher, 24 October 2026](https://x.com/pvncher/status/2113794328690647521) recommends a manager, scheduled polling of runners in separate threads, and reconciliation of written steers before new work. His [follow-up](https://x.com/pvncher/status/2113805871746552062) compares the pattern with Dots and older Goal usage. These are practitioner recommendations, not controlled comparative results.
- [Provencher's orchestrate skill](https://github.com/provencher/codex-skills/tree/main/orchestrate) informs focused delegation, clear ownership, responsive coordination, and leaf-worker boundaries. Its MIT notice is retained. The upstream skill itself does not implement the heartbeat or steer ledger.
- [Matija Grcic, 16 September 2026](https://x.com/matijagrcic/status/2100139766528225471) clarifies that `[agents] max_concurrent_threads_per_session = 2` excludes the primary agent, allowing two spawned subagents plus the primary. The [parent correction](https://x.com/pvncher/status/2099998984492249176) distinguishes concurrency from total thread count. This informs the skill's small-team default, while the manager separately enforces its limit on independent runner chats. The setting is an optional subagent configuration, not a prerequisite for this skill.
- [Anthropic on folding subagents into the main loop](https://claude.com/resources/articles/building-agents-when-to-fold-subagents-into-your-main-agent-loop) supports keeping shared reasoning together and using separate agents where independence, verification, or isolation justify them.
- [Codex scheduled tasks](https://learn.chatgpt.com/docs/automations) document recurring work and local execution requirements. [Subagent configuration](https://learn.chatgpt.com/docs/agent-configuration/subagents#global-settings) describes session-scoped concurrency; it is not a global runner-chat budget.
- [Codex long-running work](https://learn.chatgpt.com/docs/long-running-work) continues to describe Goals. This skill offers an alternative operating pattern and does not claim that Goals are deprecated.
- [Rethinking skills and prompts for GPT-6 Astra](https://learn.chatgpt.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra) supports concise, adaptable guidance with clear completion and persistence boundaries.
- [Shreya Shankar, Five Principles for Generating Readable AI Text in Bulk, 29 October 2026](https://fsdatalab.github.io/blog/agent-text-at-scale/) informs the standalone [name-tasks skill](../skills/name-tasks/SKILL.md): readable sentence order, distinguishing words early, consistent structure and vocabulary, meaningful variation, and verbs suited to purpose. Scoped renaming, evidence before completion wording, and proposal-only behavior are the skill's operational adaptations, not claims that the article specifies a Codex automation protocol.

The optional `communicate-clearly` companion is a local skill used when developing this workflow. It is not bundled or downloaded automatically. The manager includes essential communication guidance so this repository has no hard dependency on that local installation.

Task naming is packaged separately so title cleanup does not invoke project supervision. `steer-work` can use `name-tasks` when installed, but neither skill requires the other.

The coordination interfaces were checked on 26 October 2026; the naming guidance and title-management tool contracts were checked on 30 October 2026. Active tool contracts and user instructions govern actual execution. Evaluate the workflow by task completion, correction burden, elapsed time, usage, and recovery after interruption.

## Model-first development

David Khourshid describes exploring an existing app, inferring its frontend statechart and backend contracts, and revising the model against observed behavior. These skills adapt that workflow to collaborative model review, a separate UI preview, and replay against a reference. [React Summit talk](https://www.youtube.com/watch?v=241v29QLfLQ) · [Evidence and contracts at 15:05](https://www.youtube.com/watch?v=241v29QLfLQ&t=905s)

- Crawljax infers a graph from the effects of user interactions. [Mesbah, Bozdag and van Deursen, 2008](https://people.ece.ubc.ca/amesbah/resources/papers/icwe08.pdf)
- Hidden context can cause identical screens to respond differently to the same event. [Liu et al., 2026](https://arxiv.org/abs/2609.32679v1)
- APE refines its abstraction during GUI testing. It is a likely match for the talk's 2019 reference. [Gu et al., 2019](https://faculty.cc.gatech.edu/~qrzhang/papers/icse19_tianxiao.pdf)
- Statecharts express shared behavior through hierarchy and support concurrency and communication. [Harel, 1987](https://www.weizmann.ac.il/math/harel/sites/math.harel/files/users/user50/Statecharts.pdf)
- The upstream Stately skills supply implicit-machine discovery, model checking and version-specific XState guidance. [Official skills documentation](https://stately.ai/docs/skills)

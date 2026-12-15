---
name: roboflow
description: Turn a plain-language computer vision request into a working Roboflow Workflow. Use for creating, modifying, testing, debugging, or deploying Workflows for images, video, and live streams through Roboflow MCP.
---

# Build a Roboflow Workflow

Start with what the user wants to learn or do with their images or video. When asked to build, create the Workflow in the requested Roboflow workspace, test it, and return a link. For a design question, explain the proposed blocks and data flow.

## Translate the request into a test

Identify the input, the expected result, and what should happen when there is no match. Use available samples and existing workspace resources to resolve details. Ask only about choices that materially affect the result, such as which of two similarly named Workflows to edit.

For example, “Read the lot code on every carton” needs one result per carton. A photo with two cartons should produce two associated results. Keep a carton with an unreadable code in the output and flag it for review. A single string of text for the whole photo would fail this test.

## Inspect the workspace

Reuse the connected [Roboflow MCP integration](https://docs.roboflow.com/agents/mcp-server#codex). Check the available tools and their schemas. If access is missing, identify the connection or permission needed and prepare the parts of the definition you can verify.

- Use `workflows_list` and `workflows_get` to locate existing work. Before editing, record the current definition and check which inputs, outputs, and integrations callers depend on.
- Inspect relevant models, versions, and class labels. Choose a model that produces the needed result. A whole-image label, object locations, pixel masks, and extracted text answer different questions.
- Use `workflow_blocks_list` and `workflow_blocks_get_schema` to confirm block versions, accepted inputs, selectors, and outputs. Check compatibility with the intended runtime.

## Build in Roboflow

Choose one route for the requested change.

- **Roboflow Agent.** Where available, use `agent_chat` with the target Workflow, sample inputs, desired outputs, and acceptance test. For an asynchronous run, collect the same run with `agent_chat_result`. Inspect the resulting draft before publishing it.
- **Direct composition.** Assemble a Workflow definition from the available block schemas. Wire named inputs through the required models, transformations, and logic to explicit outputs. Validate with `workflow_specs_validate` and test inline with `workflow_specs_run` when supported.

For a crop or a batch of detections, preserve the relationship between each result and its source image or object. Map coordinates back to the original frame when drawing overlays. For video, decide whether the output describes a frame, a tracked object, or an event over time. Add tracking or persistent state only when the result depends on earlier frames.

## Verify and save

1. Run representative samples, including a positive case and a no-match or ambiguous case. For temporal logic, replay an ordered clip through a video-capable runtime. Isolate notifications, uploads, and other external actions during tests.
2. Compare actual output values and structure with the expected results. Inspect intermediate outputs at the first mismatch, adjust the relevant block, and rerun the same samples. For edits, also check a previously working case.
3. Save the tested definition with `workflows_create` or `workflows_update` as appropriate. For an agent-authored draft, use `agent_workflow_publish` when publication is in scope. Check the destination before retrying an interrupted write.
4. Read back the saved Workflow and verify it with `workflows_run` for images or a suitable video preview. If deploying, confirm the requested version runs at the destination. Keep training, continuous processing, and external delivery within the user's authorization.

Return the Workflow link, its current state, how to supply input, and an observed result. Identify any untested behavior and the specific missing input or access needed to verify it.

## References

- [Roboflow Workflows](https://docs.roboflow.com/workflows) covers building, testing, and deployment options.
- [Roboflow MCP tools](https://docs.roboflow.com/agents/mcp-server#workflows) lists Workflow operations.
- [Worked example](references/roboflow-mcp-guide.md) walks through a live camera workflow, model refinement, and Vision Events. Use the relevant sections for similar requests.

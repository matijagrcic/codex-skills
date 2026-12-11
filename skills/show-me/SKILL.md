---
name: show-me
description: Explain a design or code path visually, review a behavior model, or preview a product UI in interactive HTML before implementation.
---

# Show me

Choose the view that lets the user inspect the decision at hand.

- For existing code, use pseudocode for a rule, a call tree for execution order, and a shallow file or component tree for ownership. Show a short diff for a proposed change, or the complete example when the caller needs to see the whole interface.
- For interactions across components, use a Mermaid sequence or state diagram with the project's names. For an architecture proposal spanning services, data, and interfaces, use `$show-me-arhitecture` when available.
- For a model review, show the behavior and invite corrections. For a product UI proposal, build and display the preview. Use an HTML diagram or a short visual walkthrough when an inline sketch would be difficult to read.

## Review a behavior model

Use the model already supplied by the user or produced by `$model-app-behavior` or `$clone-app-behavior`. If a proposed interaction introduces behavior the model does not cover, work through that slice with the user first. With no companion installed, record the starting conditions, events, guards, outcomes, effects, and open decisions directly. Purely visual changes can go straight to a preview.

Trace one user action through the model. Show the prior context, what the user sees, and what the system does next. Pick a second path that exposes a consequential difference, such as a missing selection or a pending request. Use the same state and transition identifiers as the source model. Put the evidence or product decision that explains each branch beside it. Label uncertain behavior and give the user the concrete example needed to settle it.

For model-first UI work, obtain agreement on the behavior for the slice before proposing its UI. Recognize an existing approval for the same model and scope. A request to explain or review a model can end with the diagram and open decisions.

## Preview a product UI

Create a focused, portable HTML preview with representative data, legible desktop and mobile layouts, and controls that exercise the important paths. Use the product's visual language and the user's authorized design references. Put the preview outside product source. Keep preview interactions local with simulated effects.

When a model exists, derive controls, enabled states, and visible outcomes from its transitions. Use its runnable logic when practical, or implement the reviewed transition table in the preview. Keep any fixture or reset controls distinguishable from the proposed product UI. For example, from the same item detail view, replay **Add to order** with and without a selected store and show the two modeled outcomes. Link the preview to the corresponding model revision or file in the handoff.

Exercise the represented branches and inspect the desktop and mobile layout. Open the preview in the host's available visual surface and give the user a link. If the surface is unavailable, supply the HTML file and state which interactions or layouts you could verify. Ask for explicit approval of the preview before implementing or materially revising the product UI. Apply requested corrections to the preview first. When a correction changes behavior, update the affected transition and review that change with the user.

Carry an existing approval forward when the user directs implementation of that design. Honor an explicit waiver of a review step for the specified scope. Implement only when implementation is part of the user's request.

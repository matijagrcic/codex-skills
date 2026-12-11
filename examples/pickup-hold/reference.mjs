// Deterministic reference for the model-first walkthrough. No network or storage.
export function createPickupDesk(initialDesk) {
  let desk = initialDesk;
  let view = "item";
  let nextRequestId = 1;
  const pending = new Map();
  const holds = [];

  function snapshot() {
    return { view, pending: [...pending.keys()], holds: [...holds] };
  }

  function send(event) {
    switch (event.type) {
      case "select":
        desk = event.desk;
        view = "item";
        break;
      case "reserve":
        if (view === "held") break;
        if (!desk) {
          view = "choose-desk";
          break;
        }
        pending.set(nextRequestId++, desk);
        view = "waiting";
        break;
      case "resolve":
      case "reject":
        if (!pending.has(event.id)) break;
        if (event.type === "resolve") holds.push(pending.get(event.id));
        pending.delete(event.id);
        if (holds.length) view = "held";
        else if (pending.size) view = "waiting";
        else view = "item";
        break;
      default:
        throw new Error(`Unknown event ${event.type}`);
    }
    return snapshot();
  }

  return { snapshot, send };
}

if (import.meta.main) {
  const reserve = { type: "reserve" };
  const select = { type: "select", desk: "East" };
  const resolve = (id) => ({ type: "resolve", id });
  const reject = (id) => ({ type: "reject", id });
  const scenarios = [
    { id: "A", events: [reserve, select, reserve, resolve(1)] },
    { id: "B", desk: "East", events: [reserve, resolve(1)] },
    { id: "C", desk: "East", events: [reserve, reject(1), reserve, resolve(2)] },
    { id: "D", desk: "East", events: [reserve, reserve, resolve(1), resolve(2)] },
  ];
  for (const scenario of scenarios) {
    const app = createPickupDesk(scenario.desk);
    console.log(JSON.stringify({ trace: scenario.id, step: 0, desk: scenario.desk ?? null, ...app.snapshot() }));
    for (const [index, event] of scenario.events.entries()) {
      console.log(JSON.stringify({ trace: scenario.id, step: index + 1, event, ...app.send(event) }));
    }
  }
}

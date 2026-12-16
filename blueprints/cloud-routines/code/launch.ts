// Disposable substitute for the action that commits a claim before dispatch.
// Use a unique database constraint across workers in a real project.
import { nextStep } from "./next-step";

export function exampleRunner(owner: string, digest: string, fire: () => Promise<string>) {
  let state: "ready" | "reserved" | "unknown" | "accepted" = "ready";
  return async (actor: string, current: string) => {
    const step = nextStep(state, owner, actor, current, digest);
    if (step !== "reserve") return step;
    state = "reserved";
    try {
      const session = await fire();
      if (!session.trim()) throw new Error("Missing receipt");
      state = "accepted";
      return "started";
    } catch {
      state = "unknown";
      return "reconcile";
    }
  };
}

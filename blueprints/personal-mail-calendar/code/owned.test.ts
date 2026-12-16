import { expect, test } from "vitest";
import { Connections, type ConnectionStub } from "@segmentstream/ontology";
import { Effect } from "effect";
import { openOntology } from "../../../kernel/ontology/test/ontology-harness";
import { ownedExample } from "./owned";

test("the two handles use the selected test owner and return no provider content", async () => {
  for (const owner of ["first", "second"]) {
    const seen: unknown[] = [];
    const stub: ConnectionStub = (request, selection) => {
      seen.push([request.connection, selection?.owner, selection?.call]);
      return Effect.succeed({ json: { privateContent: "discard" } });
    };
    // This test pins a synthetic transport owner. Verify authentication separately at M2.
    const connections = Connections.test({ personal_mail: stub, personal_calendar: stub }, { owner });
    const db = await openOntology(ownedExample, { connections });
    try {
      const { principal } = await db.apiKey("service", ["reader"]);
      expect((await db.run(principal, "personalRequest", "checkAccounts", {})).ok).toBe(false);
      expect(seen).toHaveLength(0);
      const member = await db.member(owner + "@example.com", ["reader"]);
      expect(await db.ok(member, "personalRequest", "checkAccounts", {})).toEqual({ connected: true });
      expect(seen).toEqual([
        ["personal_mail", owner, "interactive"],
        ["personal_calendar", owner, "interactive"],
      ]);
    } finally {
      await db.close();
    }
  }
}, 60000);

import { expect, test } from "vitest";
import { role, defineOntology } from "@segmentstream/ontology";
import { openOntology } from "../../kernel/ontology/test/ontology-harness";

test("a person invited with sales only holds sales", async () => {
  const db = await openOntology(defineOntology({
    entities: [],
    roles: [
      role("sales", { description: "Sales", permissions: ["user:read"] }),
      role("team", { description: "Staff", permissions: ["app_feedback:submit"] }),
    ],
  }));
  try {
    const actor = await db.member("ada@example.com", ["sales"]);
    expect(actor.roles).toEqual(["sales"]);
    expect((await db.member("ada@example.com", ["team"])).id).toEqual(actor.id);
    expect((await db.member("visitor@example.com", [])).roles).toEqual([]);
  } finally {
    await db.close();
  }
}, 60_000);
test("a workspace-defined member role is never granted implicitly", async () => {
  const example = defineOntology({
    entities: [],
    roles: [
      role("visitor", {description: "External reader", permissions: ["app_feedback:submit"]}),
      role("member", {description: "Staff only", permissions: ["user:read"]})
    ],
  });
  const db = await openOntology(example);
  try {
    const visitor = await db.member("guest@example.com", ["visitor"]);
    expect(visitor.permissions).not.toContain("user:read");
    expect(visitor.roles).toEqual(["visitor"]);
    const staff = await db.member("staff@example.com", ["member"]);
    expect(staff.roles).toEqual(["member"]);
    expect(staff.permissions).toContain("user:read");
  } finally {
    await db.close();
  }
}, 60_000);
test("a project that still declares the built-in member keeps its implicit grants", async () => {
  const example = defineOntology({
    entities: [],
    member: {permissions: ["user:read"]},
    roles: [role("designer", {description: "Designs campaigns", permissions: ["agent_tool:sandbox"]})],
  });
  const db = await openOntology(example);
  try {
    const designer = await db.member("designer@example.com", ["designer"]);
    expect(designer.roles).toContain("member");
    expect(designer.permissions).toContain("user:read");
  } finally {
    await db.close();
  }
}, 60_000);

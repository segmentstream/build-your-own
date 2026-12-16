import { expect, test } from "vitest";
import { staffRoles, visitorRoles, legacyRoles } from "./roles";
import { openOntology } from "../../../kernel/ontology/test/ontology-harness";

test("a person invited with sales only holds sales", async () => {
  const db = await openOntology(staffRoles);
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
  const example = visitorRoles;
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
  const example = legacyRoles;
  const db = await openOntology(example);
  try {
    const designer = await db.member("designer@example.com", ["designer"]);
    expect(designer.roles).toContain("member");
    expect(designer.permissions).toContain("user:read");
  } finally {
    await db.close();
  }
}, 60_000);

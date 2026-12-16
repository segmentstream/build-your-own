import { cpSync, existsSync, mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { afterEach, beforeEach, expect, test } from "vitest";
import { codeEntries } from "./blueprint-code.mjs";

const template = "docs/blueprint-template";
const folder = "blueprints/your-blueprint-id";
const meta = JSON.parse(readFileSync(`${template}/blueprint.json`, "utf8"));
let root;

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), "blueprint-format-"));
  cpSync(template, join(root, folder), { recursive: true });
});
afterEach(() => rmSync(root, { recursive: true, force: true }));

test("a copied starter produces a source, test and command at the new location", () => {
  const [entry] = codeEntries(root, folder, meta.code);
  expect(entry).toMatchObject({
    source: `${folder}/code/release.ts`,
    test: `${folder}/code/release.test.ts`,
    run: `npm test -- ${folder}/code/release.test.ts`,
  });
});

test("the catalog refuses duplicates, path traversal, omitted limits and custom commands", () => {
  const [entry] = meta.code;
  for (const cases of [[], [entry, entry], [{ ...entry, id: "../release" }],
    [{ ...entry, limits: "" }], [{ ...entry, run: "custom" }]]) {
    expect(() => codeEntries(root, folder, cases)).toThrow();
  }
});

test("an unlisted export, missing pair or unrelated test fails validation", () => {
  const path = join(root, folder, "code");
  const extra = join(path, "private.csv");
  writeFileSync(extra, "sample");
  expect(() => codeEntries(root, folder, meta.code)).toThrow("undeclared");
  rmSync(extra);
  const testFile = join(path, "release.test.ts");
  writeFileSync(testFile, "// missing import");
  expect(() => codeEntries(root, folder, meta.code)).toThrow("must import");
  rmSync(testFile);
  expect(() => codeEntries(root, folder, meta.code)).toThrow("missing code");
});

test("the privacy check rejects invented credentials and local settings without logging values", () => {
  cpSync(template, join(root, template), { recursive: true });
  for (const dir of ["scripts", "examples"]) mkdirSync(join(root, dir));
  for (const file of ["blueprint-code.mjs", "check.mjs"]) {
    cpSync(join("scripts", file), join(root, "scripts", file));
  }
  writeFileSync(join(root, "examples", "README.md"), "# Examples");
  const check = () => spawnSync(process.execPath, ["scripts/check.mjs", "--write"], { cwd: root, encoding: "utf8" });
  const sample = "gh" + "p_" + "X".repeat(32);
  const path = join(root, "notes.md");
  writeFileSync(path, sample);
  writeFileSync(join(root, ".env"), "EXAMPLE=1");
  const rejected = check();
  expect(rejected.status).toBe(1);
  expect(rejected.stderr).toContain("credential or access token");
  expect(rejected.stderr).toContain("private configuration");
  expect(rejected.stderr + rejected.stdout).not.toContain(sample);
  expect(existsSync(join(root, "registry.json"))).toBe(false);
  rmSync(path);
  rmSync(join(root, ".env"));
  const clean = check();
  expect(clean.status, clean.stderr).toBe(0);
  expect(existsSync(join(root, "registry.json"))).toBe(true);
});

test("the catalog links every decision and circular prerequisites are rejected", () => {
  cpSync(template, join(root, template), { recursive: true });
  cpSync(template, join(root, folder), { recursive: true });
  for (const dir of ["scripts", "examples"]) mkdirSync(join(root, dir));
  for (const file of ["scripts/check.mjs", "scripts/blueprint-code.mjs"]) {
    cpSync(file, join(root, file));
  }
  writeFileSync(join(root, "examples/README.md"), "# Examples");
  const check = () => spawnSync(process.execPath, ["scripts/check.mjs", "--write"], { cwd: root, encoding: "utf8" });
  const metadata = join(root, folder, "blueprint.json");
  writeFileSync(metadata, JSON.stringify({ ...meta, category: "Service", dependsOn: [meta.id] }));
  expect(check().stderr).toContain("Circular prerequisite");
  writeFileSync(metadata, JSON.stringify({ ...meta, category: "Service", dependsOn: ["foundation"] }));
  const clean = check();
  expect(clean.status, clean.stderr).toBe(0);
  const catalog = readFileSync(join(root, "docs/catalog.md"), "utf8");
  expect(catalog).toContain("## Service");
  expect(catalog).toContain(folder + "/code/release.test.ts");
});

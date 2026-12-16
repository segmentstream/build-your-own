#!/usr/bin/env node
// Validates every blueprint, rebuilds registry.json and llms.txt, and rejects
// private data patterns. Run `node scripts/check.mjs` to check, and
// `node scripts/check.mjs --write` to regenerate registry.json and llms.txt.

import { existsSync, lstatSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { codeEntries } from "./blueprint-code.mjs";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const write = process.argv.includes("--write");
const errors = [];
const fail = (message) => errors.push(message);

const REPO = "segmentstream/build-your-own";
const RAW = `https://raw.githubusercontent.com/${REPO}/main`;
const ORDER = [
  "marketing-analytics",
  "crm",
  "email-marketing",
  "bookkeeping",
  "ad-fraud-detection",
  "company-agent",
  "drive",
  "e-signature",
];
const FILES = ["README.md", "BLUEPRINT.md", "INTERVIEW.md", "INVARIANTS.md", "VARIATIONS.md", "PITFALLS.md"];
const STATUSES = ["stable", "preview"];
const COMPONENTS = ["ontology", "app", "pipeline", "connections", "events", "agent"];

// ---------- Blueprints ----------

const blueprintsDir = join(root, "blueprints");
const ids = readdirSync(blueprintsDir).filter((name) => lstatSync(join(blueprintsDir, name)).isDirectory());
const blueprints = [];

// Keep the starter under the same contract as the published blueprints.
const template = "docs/blueprint-template";
try {
  const meta = JSON.parse(readFileSync(join(root, template, "blueprint.json"), "utf8"));
  codeEntries(root, template, meta.code);
} catch (error) {
  fail(`${template}: ${error.message}`);
}

for (const id of ids) {
  const dir = join(blueprintsDir, id);
  for (const file of [...FILES, "blueprint.json"]) {
    if (!existsSync(join(dir, file))) fail(`blueprints/${id}: missing ${file}`);
  }
  if (!existsSync(join(dir, "blueprint.json"))) continue;
  let meta;
  try {
    meta = JSON.parse(readFileSync(join(dir, "blueprint.json"), "utf8"));
  } catch (error) {
    fail(`blueprints/${id}/blueprint.json: ${error.message}`);
    continue;
  }
  const where = `blueprints/${id}/blueprint.json`;
  if (meta.id !== id) fail(`${where}: id must be "${id}"`);
  if (meta.category !== undefined && (typeof meta.category !== "string" || !/^[A-Z][A-Za-z ]{1,40}$/.test(meta.category))) {
    fail(`${where}: category must be a short English heading`);
  }
  for (const key of ["title", "tagline"]) {
    if (typeof meta[key] !== "string" || !meta[key].trim()) fail(`${where}: ${key} is required`);
  }
  if (!STATUSES.includes(meta.status)) fail(`${where}: status must be one of ${STATUSES.join(", ")}`);
  const semver = /^(\d+)\.(\d+)\.(\d+)$/.exec(meta.version ?? "");
  if (!semver) fail(`${where}: version must be MAJOR.MINOR.PATCH`);
  else if (meta.status === "preview" && semver[1] !== "0") fail(`${where}: a preview blueprint's version is 0.x`);
  else if (meta.status === "stable" && semver[1] === "0") fail(`${where}: a stable blueprint's version is 1.0.0 or later`);
  if (meta.testedWith !== undefined) {
    const tested = meta.testedWith;
    if (typeof tested !== "object" || tested === null || Array.isArray(tested) || Object.values(tested).some((v) => typeof v !== "string")) {
      fail(`${where}: testedWith maps package names to the versions a build used`);
    }
  }
  for (const key of ["replaces", "dependsOn", "worksWith", "components", "sdks", "screens"]) {
    if (!Array.isArray(meta[key])) fail(`${where}: ${key} must be an array`);
  }
  if (typeof meta.reference !== "boolean") fail(`${where}: reference must be true or false`);
  if (!Array.isArray(meta.authors) || !meta.authors.length || meta.authors.some((a) => typeof a !== "string" || !/^[A-Za-z0-9-]+$/.test(a))) {
    fail(`${where}: authors must list at least one GitHub handle`);
  }
  const connections = meta.connections ?? {};
  if (!Array.isArray(connections.required) || !Array.isArray(connections.optional)) {
    fail(`${where}: connections needs required and optional arrays`);
  }
  for (const component of meta.components ?? []) {
    if (!COMPONENTS.includes(component)) fail(`${where}: unknown component "${component}"`);
  }
  try {
    const code = codeEntries(root, `blueprints/${id}`, meta.code);
    blueprints.push({ ...meta, code, examples: code.flatMap(({ source, test }) => [source, test]) });
  } catch (error) {
    fail(`${where}: ${error.message}`);
  }
}

const known = new Set(blueprints.map((meta) => meta.id));
for (const meta of blueprints) {
  for (const dependency of meta.dependsOn ?? []) {
    if (dependency !== "foundation" && !known.has(dependency)) {
      fail(`blueprints/${meta.id}: dependsOn "${dependency}" is not a blueprint`);
    }
  }
  for (const other of meta.worksWith ?? []) {
    if (!known.has(other)) fail(`blueprints/${meta.id}: worksWith "${other}" is not a blueprint`);
  }
}

const rank = (id) => (ORDER.includes(id) ? ORDER.indexOf(id) : ORDER.length);
blueprints.sort((a, b) => rank(a.id) - rank(b.id) || a.id.localeCompare(b.id));

// Agents expand prerequisites recursively. Optional integrations can point both ways.
const dependencies = new Map(blueprints.map(meta => [meta.id, meta.dependsOn]));
const visited = new Set();
function visit(id, path = []) {
  if (visited.has(id) || !dependencies.has(id)) return;
  if (path.includes(id)) return fail(`Circular prerequisite: ${[...path, id].join(" -> ")}`);
  for (const child of dependencies.get(id) ?? []) visit(child, [...path, id]);
  visited.add(id);
}
for (const id of known) visit(id);

// ---------- registry.json and llms.txt ----------

const registry = {
  name: "SegmentStream Build Your Own",
  description:
    "Blueprints for building a company's own software with a coding agent on SegmentStream. Read AGENTS.md first.",
  procedure: "AGENTS.md",
  exampleGuide: "examples/README.md",
  format: "docs/blueprint-format.md",
  foundation: "foundation/FOUNDATION.md",
  blueprints: blueprints.map((meta) => ({
    ...meta,
    path: `blueprints/${meta.id}`,
    files: Object.fromEntries(FILES.map((file) => [file.replace(".md", "").toLowerCase(), `blueprints/${meta.id}/${file}`])),
  })),
};
const registryText = `${JSON.stringify(registry, null, 2)}\n`;

const llms = [
  "# SegmentStream Build Your Own",
  "",
  "> Choose a workflow, review the limits and run the synthetic examples. Each blueprint includes a design, interview, invariants, variations and pitfalls. Build the company project in its own workspace.",
  "",
  "## Start here",
  "",
  `- [AGENTS.md](${RAW}/AGENTS.md): the build procedure a coding agent follows`,
  `- [What the platform supports](${RAW}/docs/platform.md): public pages, sign-up, website guests, your own domain, the framework, where data lives, work that takes minutes, AI models without API keys and pricing, in short answers`,
  `- [registry.json](${RAW}/registry.json): every blueprint with its metadata`,
  `- [Browse by job](${RAW}/docs/catalog.md) and [compare software by workflow](${RAW}/docs/alternatives.md)`,
  `- [Review and execution](${RAW}/docs/action-pattern.md) for permissions, retries and uncertain outcomes`,
  `- [Runnable examples](${RAW}/examples/README.md): SDK role tests, PDF timestamps and decision rules. Each registry entry lists source, tests, run commands and limits under code.`,
  `- [Company agent examples](${RAW}/docs/agent-examples.md): bots, permissions, email, WhatsApp and external assistants over MCP`,
  `- [Foundation](${RAW}/foundation/FOUNDATION.md): shared companies, contacts, members and conventions`,
  `- [SDKs](${RAW}/SDKS.md): the public SDKs and where they are documented`,
  `- [Testing](${RAW}/docs/testing.md): milestones, the test harness in kernel/, and how to test each kind of invariant`,
  `- [Changelog](${RAW}/CHANGELOG.md): what changed in each blueprint, for updating a project built from an earlier version`,
  "",
  "## Blueprints",
  "",
  ...blueprints.map(
    (meta) =>
      `- [${meta.title}](${RAW}/blueprints/${meta.id}/BLUEPRINT.md): ${meta.tagline}${
        meta.replaces.length ? ` Compare with ${meta.replaces.join(", ")}. Status ${meta.status}.` : ""
      }`,
  ),
  "",
  "## Source and tests",
  "",
  ...blueprints.flatMap(meta => meta.code.map(example =>
    `- [${meta.title} / ${example.id}](${RAW}/${example.source}) · [Test](${RAW}/${example.test}) — ${example.summary}`
  )),
  "",
  "## Optional",
  "",
  `- [How it works](${RAW}/docs/how-it-works.md)`,
  `- [Alternatives](${RAW}/docs/alternatives.md): which blueprint replaces which product`,
  `- [Blueprint format](${RAW}/docs/blueprint-format.md)`,
  "",
].join("\n");

const alternatives = [
  "# Alternatives to popular business software",
  "",
  "Match the part of each product you use to a [workflow](catalog.md).",
  "Give your agent [AGENTS.md](../AGENTS.md) and a list of tasks with invented inputs.",
  "Ask which features to keep, which integrations to verify and how to compare",
  "the two systems in a pilot. A listing makes no claim of complete feature parity.",
  "",
  "| Product or feature | Workflow | Status | Example and integration limits |",
  "| --- | --- | --- | --- |",
  ...blueprints
    .flatMap((meta) => meta.replaces.map((product) => ({ product, meta })))
    .sort((a, b) => a.product.localeCompare(b.product, "en", { sensitivity: "base" }))
    .map(({ product, meta }) => `| ${product} | [${meta.title}](../blueprints/${meta.id}/) | ${meta.status} | [Run the example](../blueprints/${meta.id}/README.md#run-the-code) |`),
  "",
  "Product names are trademarks of their owners. They are named only to describe",
  "what a blueprint can be compared with; no affiliation or endorsement is implied.",
  "See the [disclaimer](../DISCLAIMER.md).",
  "",
].join("\n");

const categories = Map.groupBy(blueprints, meta => meta.category ?? "Core");
const catalog = [
  "# Browse by job",
  "",
  "Pick the smallest workflow that meets your needs. Also see the [product index](alternatives.md).",
  "Each preview covers a design and local examples. Test the full project and its integrations separately.",
  "Read [the build procedure](../AGENTS.md), [review rules](action-pattern.md) and [example setup](../examples/README.md).",
  "",
  ...[...categories].sort(([a], [b]) => a.localeCompare(b)).flatMap(([name, items]) => [
    `## ${name}`, "",
    "| Blueprint | Scope | Status | Local tests |",
    "| --- | --- | --- | --- |",
    ...items.map(meta => {
      const base = `../blueprints/${meta.id}`;
      const tests = meta.code.map(item => `[${item.id}](../${item.test})`).join(", ");
      return `| [${meta.title}](${base}/) | ${meta.tagline} | ${meta.status} | ${tests} |`;
    }),
    "",
  ]),
].join("\n");
const generated = [
  ["docs/catalog.md", catalog],
  ["registry.json", registryText],
  ["llms.txt", llms],
  ["docs/alternatives.md", alternatives],
];
for (const [file, text] of generated) {
  const path = join(root, file);
  if (!write && (!existsSync(path) || readFileSync(path, "utf8") !== text)) {
    fail(`${file} is out of date: run node scripts/check.mjs --write`);
  }
}

// ---------- Private data and links ----------

const SKIP_DIRS = new Set([".git", "node_modules"]);
const SKIP_FILES = new Set(["LICENSE", "scripts/check.mjs"]);
const TEXT = /\.(md|json|txt|ya?ml|ts|tsx|js|mjs|py|sql|toml)$/;

const PATTERNS = [
  // Placeholder UUIDs that start with 00000000-0000 are allowed; they are clearly invented.
  ["UUID", /\b(?!00000000-0000-)[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/i],
  ["organization ID", /\borg_[0-9A-Za-z]{16,}\b/],
  ["email outside example domains", /[\w.+-]+@(?!example\.(?:com|org|net)\b)[\w-]+(?:\.[\w-]+)*\.[A-Za-z]{2,}\b/],
  ["internal hostname", /\b[\w-]+\.segmentstream\.app\b/],
  ["private key", /-----BEGIN (?:[A-Z0-9 ]+ )?PRIVATE KEY-----/],
  ["credential or access token", /\b(?:gh[pousr]_[A-Za-z0-9_]{20,}|github_pat_[A-Za-z0-9_]{25,}|sk-[A-Za-z0-9_-]{24,}|xox[baprs]-[\w-]{20,}|(?:AKIA|ASIA)[A-Z0-9]{16}|\d{7,}:[\w-]{25,})\b/],
  ["URL containing credentials", /\b(?:https?|postgres(?:ql)?):\/\/[^/\s:@]+:[^/\s@]+@/i],
  ["local user path", /(?:^|[\s"'\x60])(?:\/(?:Users|home|workspace)\/|[A-Za-z]:\\Users\\)/],
  ["Cyrillic text", /[Ѐ-ӿ]/],
];
// Names of real people and companies are checked by a private scan before each
// release; a public list of them would itself disclose who they are.

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (SKIP_DIRS.has(name)) return [];
    const stat = lstatSync(path);
    if (stat.isSymbolicLink()) {
      fail("symbolic links are not allowed in published files");
      return [];
    }
    if (stat.isDirectory()) return walk(path);
    if (/^(?:\.env(?:\..*)?|\.npmrc|\.netrc|id_(?:rsa|ed25519))$|\.(?:pem|p12|pfx|key|sqlite|sqlite3|db|log|dump|jsonl)$/i.test(name)) {
      fail("private configuration, key or data file found");
      return [];
    }
    return [path];
  });

for (const path of walk(root)) {
  const file = relative(root, path);
  if (SKIP_FILES.has(file) || !TEXT.test(file)) continue;
  const text = readFileSync(path, "utf8");
  text.split("\n").forEach((line, index) => {
    for (const [label, pattern] of PATTERNS) {
      if (pattern.test(line)) fail(`${file}:${index + 1}: ${label}`);
    }
  });
  if (file.endsWith(".md")) {
    const prose = text.replace(/```[\s\S]*?```/g, "");
    for (const match of prose.matchAll(/\]\(([^)\s]+)\)/g)) {
      const target = match[1].split("#")[0];
      if (!target || /^(?:https?:|mailto:)/.test(target)) continue;
      const resolved = resolve(dirname(path), target);
      if (!resolved.startsWith(root + "/")) continue; // links into GitHub UI, such as discussions
      if (!existsSync(resolved)) fail(`${file}: broken link ${match[1]}`);
    }
  }
}

if (errors.length) {
  console.error(errors.map((message) => `✗ ${message}`).join("\n"));
  console.error(`\n${errors.length} problem(s).`);
  process.exit(1);
}
if (write) {
  for (const [file, text] of generated) writeFileSync(join(root, file), text);
}
console.log(`✓ ${blueprints.length} blueprints, registry.json and llms.txt ${write ? "written" : "up to date"}, no private data patterns.`);

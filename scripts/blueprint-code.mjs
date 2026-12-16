import { existsSync, lstatSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Paths and commands come from the validated folder and case names, never from contributor input.
export function codeEntries(root, folder, cases) {
  if (!/^(blueprints\/[a-z0-9]+(?:-[a-z0-9]+)*|docs\/blueprint-template)$/.test(folder)) {
    throw new Error("invalid blueprint path");
  }
  if (!Array.isArray(cases) || cases.length === 0) throw new Error("code must list at least one example");
  const dir = join(root, folder, "code");
  if (!existsSync(dir) || !lstatSync(dir).isDirectory()) throw new Error("missing code directory");
  const files = new Set(readdirSync(dir, { withFileTypes: true }).map((file) => {
    if (!file.isFile()) throw new Error("only regular source and test files are allowed in code/");
    return file.name;
  }));
  const readme = readFileSync(join(root, folder, "README.md"), "utf8");
  const ids = new Set();
  const entries = cases.map((item) => {
    if (!item || typeof item.id !== "string" || !/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(item.id)) {
      throw new Error("invalid code id");
    }
    const { id, summary, limits } = item;
    if (ids.has(id)) throw new Error("duplicate code id");
    ids.add(id);
    if (Object.keys(item).some(key => !["id", "summary", "limits"].includes(key))) {
      throw new Error("code paths and commands are generated, only id, summary and limits are allowed");
    }
    if ([summary, limits].some(s => typeof s !== "string" || !s.trim() || /[\r\n]/.test(s))) {
      throw new Error(`code/${id} needs a summary and limits`);
    }
    for (const file of [`${id}.ts`, `${id}.test.ts`]) {
      if (!files.delete(file)) throw new Error(`missing code/${file}`);
      if (!readme.includes(`](code/${file})`)) throw new Error(`README must link to code/${file}`);
    }
    const source = `${folder}/code/${id}.ts`;
    const test = `${folder}/code/${id}.test.ts`;
    const testBody = readFileSync(join(root, test), "utf8");
    if (![`"./${id}"`, `'./${id}'`].some(specifier => testBody.includes(specifier))) {
      throw new Error(`${test} must import its source`);
    }
    return { id, summary, limits, source, test, run: `npm test -- ${test}` };
  });
  if (files.size) throw new Error("undeclared files in code/");
  return entries;
}

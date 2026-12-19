import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const pages = ["index.html", "about.html", "record-2024.html"];
const errors = [];
const referencedFiles = new Set();

for (const file of pages) {
  const source = await readFile(resolve(root, file), "utf8");
  const countH1 = [...source.matchAll(/<h1\b/gi)].length;
  if (countH1 !== 1) errors.push(`${file}: expected one h1, found ${countH1}`);
  if (!/<html\s+lang="ja"/i.test(source)) errors.push(`${file}: Japanese document language is missing`);
  if (!/<meta\s+name="description"\s+content="[^"]+"/i.test(source)) errors.push(`${file}: page description is missing`);

  const ids = [...source.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);
  for (const id of new Set(duplicateIds)) errors.push(`${file}: duplicate id "${id}"`);

  for (const match of source.matchAll(/\b(?:href|src)="([^"]+)"/gi)) {
    const reference = match[1];
    if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(reference)) continue;
    if (reference.startsWith("#")) {
      if (!ids.includes(reference.slice(1))) errors.push(`${file}: missing in-page target ${reference}`);
      continue;
    }
    const path = decodeURIComponent(reference.split(/[?#]/, 1)[0]);
    if (!path) continue;
    const localPath = resolve(root, dirname(file), path);
    referencedFiles.add(localPath);
  }

  for (const match of source.matchAll(/<img\b([^>]*)>/gi)) {
    if (!/\balt="[^"]*"/i.test(match[1])) errors.push(`${file}: image is missing an alt attribute`);
  }
}

for (const path of referencedFiles) {
  try {
    await access(path);
  } catch {
    errors.push(`missing local reference: ${path.slice(root.length + 1)}`);
  }
}

assert.equal(errors.length, 0, errors.join("\n"));
console.log(`Checked ${pages.length} pages, local links/assets, heading structure, descriptions, Japanese language, IDs and image alt attributes.`);

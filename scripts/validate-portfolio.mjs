import { access, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];
const checks = [];

function assert(condition, message) {
  if (!condition) errors.push(message);
  else checks.push(message);
}

const html = await readFile(path.join(root, "index.html"), "utf8");
assert(/<!doctype html>/i.test(html), "HTML5 doctype is present");
assert(/<html[^>]+lang=["'][a-z-]+["']/i.test(html), "Root language is declared");
assert(/<meta[^>]+name=["']viewport["']/i.test(html), "Responsive viewport is declared");
assert((html.match(/<h1\b/gi) || []).length === 1, "Homepage has exactly one primary heading");

const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map((match) => match[1]);
const seen = new Set();
const duplicateIds = new Set();
for (const id of ids) {
  if (seen.has(id)) duplicateIds.add(id);
  seen.add(id);
}
assert(duplicateIds.size === 0, duplicateIds.size ? `Duplicate IDs: ${[...duplicateIds].join(", ")}` : "Static homepage IDs are unique");

const references = [...html.matchAll(/\b(?:href|src)=["']([^"']+)["']/g)].map((match) => match[1]);
for (const reference of references) {
  const value = reference.trim();
  if (!value || value.startsWith("#") || /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(value)) continue;
  const pathname = decodeURIComponent(value.split(/[?#]/, 1)[0]).replace(/^\/+/, "");
  if (!pathname) continue;
  const target = path.resolve(root, pathname);
  if (!target.startsWith(root + path.sep)) {
    errors.push(`Reference escapes repository: ${value}`);
    continue;
  }
  try {
    await access(target);
  } catch {
    errors.push(`Missing local asset: ${value}`);
  }
}
assert(errors.length === 0, "Local homepage assets resolve");

try {
  const knowledgePath = path.join(root, "assets", "data", "portfolio-knowledge.json");
  const raw = await readFile(knowledgePath, "utf8");
  JSON.parse(raw);
  checks.push("Portfolio knowledge JSON parses");
} catch (error) {
  if (error.code !== "ENOENT") errors.push(`Portfolio knowledge JSON is invalid: ${error.message}`);
}

for (const check of checks) console.log(`✓ ${check}`);
if (errors.length) {
  for (const error of errors) console.error(`✗ ${error}`);
  process.exitCode = 1;
} else {
  console.log(`\nPortfolio validation passed (${checks.length} checks).`);
}

import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import ts from "typescript";

const messages = JSON.parse(readFileSync("src/data/id.json", "utf8"));
const placeholders = text => (text.match(/\{\w+\}/g) ?? []).sort().join();
const missing = new Set();

for (const [key, value] of Object.entries(messages)) {
  if (!value.trim() || placeholders(key) !== placeholders(value)) {
    throw new Error(`Invalid Indonesian translation for ${key}`);
  }
}

// Product names, technical terms and URLs can stay in their original form.
const prose = new Set([
  "headline", "summary", "cardSummary", "highlights", "description", "bullets",
  "details", "body", "intro", "copy", "caption", "imageAlt",
]);

function check(node) {
  if (ts.isStringLiteralLike(node) && !Object.hasOwn(messages, node.text)) {
    missing.add(`${node.getSourceFile().fileName} · ${node.text.slice(0, 72)}`);
  } else if (ts.isConditionalExpression(node)) {
    check(node.whenTrue);
    check(node.whenFalse);
  } else if (ts.isArrayLiteralExpression(node)) {
    node.elements.forEach(check);
  }
}

function visit(node) {
  if (ts.isCallExpression(node) && ts.isIdentifier(node.expression) && node.expression.text === "t") {
    check(node.arguments[0]);
  }
  if (ts.isPropertyAssignment(node) && prose.has(node.name.text)) check(node.initializer);
  if (ts.isVariableDeclaration(node) && node.name.text === "description" && node.initializer) check(node.initializer);
  ts.forEachChild(node, visit);
}

for (const file of readdirSync("src", { recursive: true })) {
  if (!file.endsWith(".tsx") && file !== join("data", "portfolio.ts")) continue;
  visit(ts.createSourceFile(file, readFileSync(join("src", file), "utf8"), ts.ScriptTarget.Latest, true));
}

if (missing.size) throw new Error("Missing translations\n" + [...missing].join("\n"));
console.log(`Checked ${Object.keys(messages).length} Indonesian messages.`);

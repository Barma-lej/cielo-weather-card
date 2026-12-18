// The epic engine is inlined into the bundle and its noise volume is baked at runtime, in a
// worker built from bakeCells' source text.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import vm from "node:vm";
import { bakeCells } from "../vendor/epic-engine/noise.mjs";

// SHA-256 of the 96^3 RGBA8 volume the engine was tuned with (formerly shipped as cells.dat).
const CELLS_SHA256 = "1f62e8a3113dd96e9e565e914339633fea536b6f9561971172fab699b1928daf";

test("bakeCells runs from its source alone and reproduces the engine's noise volume", () => {
  const data = vm.runInNewContext(`(${bakeCells})()`, {});
  assert.equal(data.length, 96 ** 3 * 4);
  assert.equal(createHash("sha256").update(data).digest("hex"), CELLS_SHA256);
});

test("the bundle inlines the engine with its MIT notice", () => {
  const dist = readFileSync(new URL("../dist/cielo-weather-card.js", import.meta.url), "utf8");
  const license = readFileSync(new URL("../vendor/epic-engine/LICENSE", import.meta.url), "utf8");
  for (const line of license.split("\n").filter((l) => l.trim())) assert.ok(dist.includes(` * ${line}`), line);
  assert.ok(dist.includes("const EPIC_ENGINE = (() => {"));
  assert.ok(!/import\(|import\.meta/.test(dist), "the bundle loads nothing at runtime");
});

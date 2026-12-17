import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const ctx = vm.createContext({});
vm.runInContext(readFileSync(new URL("../src/10-i18n.js", import.meta.url), "utf8"), ctx);

test("Polish covers every card and editor string without English fallback", () => {
  const { en, pl } = vm.runInContext("STRINGS", ctx);
  for (const key of Object.keys(en)) assert.ok(pl[key]?.trim(), `Missing Polish translation for ${key}`);
});

test("Home Assistant selects Polish for pl and pl-PL", () => {
  assert.equal(ctx.t({ language: "pl" }, "today"), "Dziś");
  const hass = { locale: { language: "pl-PL" }, language: "en" };
  assert.equal(ctx.t(hass, "cond_snowy-rainy"), "Deszcz ze śniegiem");
  assert.equal(ctx.t(hass, "editor_show_clock"), "Zegar i data");
  assert.equal(ctx.t(hass, "entity_missing", { entity: "weather.home" }), "Nie znaleziono encji pogodowej weather.home.");
});

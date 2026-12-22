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

test("every language covers every English string, with the same placeholders", () => {
  const strings = vm.runInContext("STRINGS", ctx);
  const placeholders = (s) => (s.match(/\{[a-z_]+\}/g) || []).sort().join(",");
  for (const [lang, table] of Object.entries(strings)) {
    for (const [key, value] of Object.entries(strings.en)) {
      assert.ok(table[key]?.trim(), `${lang} is missing ${key}`);
      assert.equal(placeholders(table[key]), placeholders(value), `${lang}.${key} placeholders`);
    }
    for (const key of Object.keys(table)) assert.ok(key in strings.en, `${lang} has unknown key ${key}`);
  }
});

test("every language has a name for the editor's language picker", () => {
  const codes = (name) => Object.keys(vm.runInContext(name, ctx)).sort();
  assert.deepEqual(codes("LANGUAGE_NAMES"), codes("STRINGS"));
});

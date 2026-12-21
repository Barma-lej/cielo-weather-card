// Unit tests for custom sensor unit conversions and compass bearing parsing.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const ctx = vm.createContext({});
vm.runInContext(readFileSync(new URL("../src/20-util.js", import.meta.url), "utf8"), ctx);
const { convertUnit, bearingDeg } = ctx;

test("convertUnit converts temperatures across C, F, and K", () => {
  assert.ok(Math.abs(convertUnit(68, "°F", "°C", "temp") - 20) < 1e-6);
  assert.ok(Math.abs(convertUnit(20, "°C", "°F", "temp") - 68) < 1e-6);
  assert.ok(Math.abs(convertUnit(293.15, "K", "°C", "temp") - 20) < 1e-6);
  assert.equal(convertUnit(18.5, "°C", "°C", "temp"), 18.5);
});

test("convertUnit converts wind speeds, pressures, and lengths including rainfall rates", () => {
  assert.ok(Math.abs(convertUnit(5, "m/s", "km/h", "speed") - 18) < 1e-6);
  assert.ok(Math.abs(convertUnit(10, "mph", "km/h", "speed") - 16.09344) < 1e-4);
  assert.ok(Math.abs(convertUnit(101325, "Pa", "hPa", "pressure") - 1013.25) < 1e-6);
  assert.ok(Math.abs(convertUnit(29.92, "inHg", "hPa", "pressure") - 1013.2075) < 1e-2);
  assert.ok(Math.abs(convertUnit(8500, "m", "km", "length") - 8.5) < 1e-6);
  assert.ok(Math.abs(convertUnit(0.1, "in/h", "mm", "length") - 2.54) < 1e-6);
});

test("convertUnit leaves values unchanged when units are missing or unknown", () => {
  assert.equal(convertUnit(42, undefined, "hPa", "pressure"), 42);
  assert.equal(convertUnit(42, "custom", "hPa", "pressure"), 42);
  assert.equal(convertUnit(undefined, "°F", "°C", "temp"), undefined);
});

test("bearingDeg parses numeric degrees and compass abbreviations", () => {
  assert.equal(bearingDeg(225), 225);
  assert.equal(bearingDeg(-90), 270);
  assert.equal(bearingDeg("WSW"), 247.5);
  assert.equal(bearingDeg(" n "), 0);
  assert.equal(bearingDeg("invalid"), undefined);
});

// Unit tests validating solar and lunar ephemeris calculations against reference events.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const ctx = {};
vm.createContext(ctx);
vm.runInContext(readFileSync(new URL("../src/30-astro.js", import.meta.url), "utf8"), ctx);

const deg = (r) => (r * 180) / Math.PI;
const minutesBetween = (a, b) => Math.abs(a - b) / 60000;

test("equinox noon sun is overhead at the equator", () => {
  const p = ctx.sunPosition(Date.parse("2024-03-20T12:07:00Z"), 0, 0);
  assert.ok(deg(p.alt) > 88, `altitude ${deg(p.alt)}`);
});

test("June solstice declination", () => {
  const p = ctx.sunPosition(Date.parse("2024-06-20T20:51:00Z"), 0, 0);
  assert.ok(Math.abs(deg(p.dec) - 23.44) < 0.05, `declination ${deg(p.dec)}`);
});

test("sun in the south at local noon, northern hemisphere", () => {
  // Rome solar noon occurs near 11:10 UTC in mid-March.
  const p = ctx.sunPosition(Date.parse("2026-03-15T11:10:00Z"), 41.9, 12.5);
  assert.ok(Math.abs(deg(p.az) - 180) < 5, `azimuth ${deg(p.az)}`);
});

test("sunrise and sunset in Rome on the summer solstice", () => {
  const ev = ctx.sunEvents(Date.parse("2026-06-21T00:00:00Z"), Date.parse("2026-06-21T23:59:00Z"), 41.9, 12.5);
  const rise = ev.find((e) => e.type === "rise");
  const set = ev.find((e) => e.type === "set");
  // Expected local times in Rome (UTC+2): approximately 05:35 sunrise and 20:48 sunset.
  assert.ok(minutesBetween(rise.t, Date.parse("2026-06-21T03:35:00Z")) < 8, new Date(rise.t).toISOString());
  assert.ok(minutesBetween(set.t, Date.parse("2026-06-21T18:48:00Z")) < 8, new Date(set.t).toISOString());
});

test("polar night has no sunrise", () => {
  const ev = ctx.sunEvents(Date.parse("2026-12-21T00:00:00Z"), Date.parse("2026-12-21T23:59:00Z"), 78.2, 15.6);
  assert.equal(ev.length, 0);
  const nights = ctx.nightIntervals(Date.parse("2026-12-21T00:00:00Z"), Date.parse("2026-12-21T23:59:00Z"), 78.2, 15.6);
  assert.equal(nights.length, 1);
});

test("moon phase at the April 2024 eclipse and the next full moon", () => {
  const nm = ctx.moonIllumination(Date.parse("2024-04-08T18:21:00Z"));
  assert.ok(nm.fraction < 0.01, `new moon fraction ${nm.fraction}`);
  const fm = ctx.moonIllumination(Date.parse("2024-04-23T23:49:00Z"));
  assert.ok(fm.fraction > 0.99, `full moon fraction ${fm.fraction}`);
  assert.ok(Math.abs(fm.phase - 0.5) < 0.02, `full moon phase ${fm.phase}`);
  const fq = ctx.moonIllumination(Date.parse("2024-04-15T19:13:00Z"));
  assert.ok(Math.abs(fq.phase - 0.25) < 0.03, `first quarter phase ${fq.phase}`);
});

// Unit tests for the right-to-left helpers: edge-fade scroll position and the scroll model probe.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const UTIL = readFileSync(new URL("../src/20-util.js", import.meta.url), "utf8");

// A fresh context per test, so the probe's cached result does not leak between cases.
function load(document) {
  const ctx = vm.createContext(document ? { document } : {});
  vm.runInContext(UTIL, ctx);
  return ctx;
}

// A fake document whose RTL probe reports the given layout. `probes` counts probes made.
function fakeDocument(layout) {
  const doc = {
    probes: 0,
    removed: 0,
    layout,
    body: { appendChild() {} },
    createElement() {
      doc.probes++;
      return { style: {}, ...doc.layout, remove: () => doc.removed++ };
    },
  };
  return doc;
}

test("scrollFromLeft is scrollLeft in left-to-right layouts", () => {
  const { scrollFromLeft } = load();
  assert.equal(scrollFromLeft(0, 100, false, false), 0);
  assert.equal(scrollFromLeft(30, 100, false, false), 30);
});

test("scrollFromLeft handles the standard RTL model, 0 at the right edge and negative leftwards", () => {
  const { scrollFromLeft } = load();
  assert.equal(scrollFromLeft(0, 100, true, false), 100);
  assert.equal(scrollFromLeft(-40, 100, true, false), 60);
  assert.equal(scrollFromLeft(-100, 100, true, false), 0);
});

test("scrollFromLeft handles the older WebView RTL model, the maximum at the right edge", () => {
  const { scrollFromLeft } = load();
  assert.equal(scrollFromLeft(100, 100, true, true), 100);
  assert.equal(scrollFromLeft(60, 100, true, true), 60);
  assert.equal(scrollFromLeft(0, 100, true, true), 0);
});

test("rtlScrollIsPositive detects the older model once and removes its probe", () => {
  const doc = fakeDocument({ scrollWidth: 8, clientWidth: 4, scrollLeft: 4 });
  const ctx = load(doc);
  assert.equal(ctx.rtlScrollIsPositive(), true);
  assert.equal(ctx.rtlScrollIsPositive(), true);
  assert.equal(doc.probes, 1);
  assert.equal(doc.removed, 1);
});

test("rtlScrollIsPositive detects the standard model and caches it", () => {
  const doc = fakeDocument({ scrollWidth: 8, clientWidth: 4, scrollLeft: 0 });
  const ctx = load(doc);
  assert.equal(ctx.rtlScrollIsPositive(), false);
  doc.layout = { scrollWidth: 8, clientWidth: 4, scrollLeft: 4 };
  assert.equal(ctx.rtlScrollIsPositive(), false);
  assert.equal(doc.probes, 1);
});

test("rtlScrollIsPositive does not cache a probe without layout", () => {
  const doc = fakeDocument({ scrollWidth: 0, clientWidth: 0, scrollLeft: 0 });
  const ctx = load(doc);
  assert.equal(ctx.rtlScrollIsPositive(), false);
  doc.layout = { scrollWidth: 8, clientWidth: 4, scrollLeft: 4 };
  assert.equal(ctx.rtlScrollIsPositive(), true);
  assert.equal(doc.probes, 2);
});

test("rtlScrollIsPositive is false without a document", () => {
  const { rtlScrollIsPositive } = load();
  assert.equal(rtlScrollIsPositive(), false);
});

// Behavior tests for the card element: the sources run in a vm context with a manual clock and
// just enough DOM for the methods under test. Rendering is checked in the browser demo.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const HOUR = 3600000;
const SOURCES = ["00-header", "10-i18n", "20-util", "30-astro", "40-sky-model", "70-icons", "80-graph", "90-card", "95-editor"];

function classList() {
  const set = new Set();
  return {
    add: (c) => set.add(c),
    remove: (c) => set.delete(c),
    contains: (c) => set.has(c),
    toggle: (c, on = !set.has(c)) => (on ? set.add(c) : set.delete(c)),
  };
}

function fakeElement() {
  const handlers = {};
  const attrs = new Map();
  return {
    classList: classList(),
    addEventListener: (type, fn) => (handlers[type] ||= []).push(fn),
    fire: (type, ev) => (handlers[type] || []).forEach((fn) => fn({ type, button: 0, ...ev })),
    setAttribute: (k, v) => attrs.set(k, String(v)),
    getAttribute: (k) => (attrs.has(k) ? attrs.get(k) : null),
    removeAttribute: (k) => attrs.delete(k),
    setPointerCapture() {},
  };
}

function setup(config = {}) {
  let now = 1000000;
  let nextId = 1;
  const timers = new Map();
  const ctx = vm.createContext({
    HTMLElement: class {
      attachShadow() {
        this.shadowRoot = {};
      }
    },
    window: {},
    document: { hidden: false, removeEventListener() {} },
    navigator: { hardwareConcurrency: 8, deviceMemory: 8 },
    performance: { now: () => now },
    console: { warn() {} },
    setTimeout: (fn, ms) => (timers.set(nextId, { fn, at: now + ms }), nextId++),
    clearTimeout: (id) => timers.delete(id),
    requestAnimationFrame: () => 1,
    cancelAnimationFrame() {},
  });
  vm.runInContext(SOURCES.map((f) => readFileSync(new URL(`../src/${f}.js`, import.meta.url), "utf8")).join("\n"), ctx);
  const card = vm.runInContext("new CieloWeatherCard()", ctx);
  card._config = { ...vm.runInContext("DEFAULTS", ctx), entity: "weather.home", sensors: {}, ...config };
  card._els = { wrap: fakeElement(), hero: fakeElement(), nowBtn: fakeElement(), metrics: fakeElement(), extras: fakeElement(), graph: fakeElement(), daily: fakeElement() };
  card._connected = true;
  card._visible = true;
  card.updates = 0;
  card._updateAll = () => card.updates++;
  card._updateFocus = () => {};
  card._layout = () => {};
  const advance = async (ms) => {
    const end = now + ms;
    for (;;) {
      await new Promise((resolve) => setImmediate(resolve));
      const due = [...timers].filter(([, t]) => t.at <= end).sort((a, b) => a[1].at - b[1].at)[0];
      if (!due) break;
      timers.delete(due[0]);
      now = Math.max(now, due[1].at);
      due[1].fn();
    }
    now = end;
  };
  return { ctx, card, advance };
}

// Forecast subscriptions

function subscribe(card, reply) {
  const calls = [];
  const connection = {
    subscribeMessage: async (cb, msg) => {
      calls.push(msg.forecast_type);
      return reply(cb, msg, calls.length);
    },
  };
  card._hass = { connection, states: { "weather.home": { entity_id: "weather.home", attributes: { supported_features: 1 } } } };
  card._maybeSubscribe();
  return calls;
}

test("a refused forecast request is repeated until it is accepted", async () => {
  const { card, advance } = setup();
  const calls = subscribe(card, (cb, msg, n) => {
    if (n < 3) throw { code: "invalid_entity_id", message: "Weather entity not found" };
    cb({ forecast: [{ datetime: "2026-12-22T12:00:00Z", temperature: 9 }] });
    return () => {};
  });
  await advance(1000);
  assert.equal(calls.length, 1);
  await advance(10000);
  assert.equal(calls.length, 3);
  assert.equal(card._forecast.daily.length, 1);
  await advance(600000);
  assert.equal(calls.length, 3);
});

test("an unsupported forecast is not requested again, nor is one from a detached card", async () => {
  const unsupported = setup();
  const once = subscribe(unsupported.card, () => {
    throw { code: "forecast_not_supported" };
  });
  await unsupported.advance(600000);
  assert.equal(once.length, 1);

  const detached = setup();
  const calls = subscribe(detached.card, () => {
    throw { code: "invalid_entity_id" };
  });
  await detached.advance(500);
  detached.card._unsubscribe();
  await detached.advance(600000);
  assert.equal(calls.length, 1);
});

// Selection and scrubbing

test("a selection left on a detached card still expires", async () => {
  const { card, advance } = setup();
  const reset = () => (card._sel = card._dayKey = null);
  card._resetFocus = reset;
  card._sel = { t: 1 };
  card._touch();
  await advance(20000);
  card._detach();
  card._resumeIdle();
  await advance(24000);
  assert.ok(card._sel, "kept while time is left");
  await advance(2000);
  assert.equal(card._sel, null);

  card._dayKey = "2026-12-24";
  card._idleAt = 0;
  card._resumeIdle();
  assert.equal(card._dayKey, null, "dropped at once when it expired while detached");
});

function graphCard() {
  const s = setup();
  s.card._graph = { width: 400 };
  s.card._scrub = (ev, persist) => (s.card[persist ? "_sel" : "_hover"] = { t: ev.clientX });
  s.card._bindScroller = () => {};
  s.card._bindEvents();
  return { ...s, graph: s.card._els.graph };
}

test("scrolling the page from the graph leaves the selection alone", () => {
  const { card, graph } = graphCard();
  const touch = { pointerId: 1, pointerType: "touch" };
  graph.fire("pointerdown", { ...touch, clientX: 100 });
  assert.equal(card._sel, null);
  graph.fire("pointercancel", { ...touch, clientX: 100 });
  assert.equal(card._sel, null);

  // A slanted start selects for a moment; the previous selection comes back.
  card._sel = { t: 42 };
  graph.fire("pointerdown", { ...touch, clientX: 100 });
  graph.fire("pointermove", { ...touch, clientX: 110 });
  assert.equal(card._sel.t, 110);
  graph.fire("pointercancel", { ...touch, clientX: 110 });
  assert.equal(card._sel.t, 42);
});

test("tapping and dragging on the graph still select", () => {
  const { card, graph } = graphCard();
  const touch = { pointerId: 1, pointerType: "touch" };
  graph.fire("pointerdown", { ...touch, clientX: 100 });
  graph.fire("pointerup", { ...touch, clientX: 101 });
  assert.equal(card._sel.t, 101);

  graph.fire("pointerdown", { ...touch, clientX: 200 });
  graph.fire("pointermove", { ...touch, clientX: 240 });
  graph.fire("pointerup", { ...touch, clientX: 240 });
  assert.equal(card._sel.t, 240);

  const mouse = { pointerId: 2, pointerType: "mouse" };
  graph.fire("pointerdown", { ...mouse, clientX: 300 });
  assert.equal(card._sel.t, 300, "the mouse selects on press");
});

// Adaptive quality and WebGL recovery

function autoCard(config) {
  const s = setup({ quality: "auto", ...config });
  const { card } = s;
  card._skyTarget = {};
  card._renderer = {
    quality: "medium",
    setQuality(q) {
      this.quality = q;
    },
  };
  card._guessQuality(card._renderer);
  const frames = async (ms, seconds) => {
    for (let t = 0; t < seconds * 1000 && !card._still; t += ms) {
      await s.advance(ms);
      card._watchPerf(ms, 1000 / 30);
    }
  };
  return { ...s, frames };
}

test("auto climbs back after a temporary slowdown, up to its first tier", async () => {
  const { card, advance, frames } = autoCard();
  await frames(90, 60);
  assert.equal(card._still, true);
  assert.ok(card._els.wrap.classList.contains("still"));
  await advance(61000);
  card._stepUp();
  assert.equal(card._still, false);
  assert.equal(card._qualityName(), "lite");
  await frames(33, 200);
  assert.equal(card._qualityName(), "medium");
});

test("auto waits longer after each attempt that fails", async () => {
  const { card, frames } = autoCard();
  await frames(90, 5);
  assert.equal(card._qualityName(), "low");
  await frames(33, 90);
  assert.equal(card._qualityName(), "medium");
  await frames(90, 5);
  assert.equal(card._qualityName(), "low");
  await frames(33, 200);
  assert.equal(card._qualityName(), "low", "the second pause lasts four minutes");
  await frames(33, 60);
  assert.equal(card._qualityName(), "medium");
});

test("changing the quality option releases still frames", async () => {
  const { card, frames } = autoCard();
  await frames(90, 60);
  assert.equal(card._still, true);
  card._config.quality = "high";
  card._resetAuto();
  card._syncStill();
  assert.equal(card._still, false);
  assert.equal(card._qualityName(), "high");
});

test("software renderers stay on still frames under auto", async () => {
  const { card, advance } = autoCard();
  card._renderer.software = true;
  card._resetAuto();
  await advance(HOUR * 2);
  card._stepUp();
  assert.equal(card._still, true);
});

test("the sky gives up on WebGL after repeated losses, not after a few over many days", async () => {
  const lose = async ({ card, advance }, pause) => {
    card._releaseRenderer = () => {};
    card._ensureRenderer = () => {};
    card._requestStill = () => {};
    card._paintFallback = () => {};
    card._noGL = () => (card.gaveUp = true);
    for (let i = 0; i < 4; i++) {
      card._renderer = { lost: true };
      card._onContextLost();
      await advance(1300);
      await advance(pause);
    }
    return Boolean(card.gaveUp);
  };
  assert.equal(await lose(setup(), 24 * HOUR), false);
  assert.equal(await lose(setup(), 5000), true);
});

// Forecast data

test("hours_to_show counts hours whatever the forecast interval", () => {
  const { card } = setup({ hours_to_show: 24 });
  const span = (step, count) => {
    const hourly = Array.from({ length: count }, (_, i) => ({ t: i * step * HOUR }));
    card._model = { timelineMode: "hourly", hourly, now: 0 };
    const win = card._graphWindow();
    return [(win.t1 - win.t0) / HOUR, win.points.length];
  };
  assert.deepEqual(span(1, 96), [24, 25]);
  assert.deepEqual(span(3, 40), [24, 9]);
  assert.deepEqual(span(48, 5), [48, 2]);
});

test("rain in inches draws the same sky as the same rain in millimeters", () => {
  const { card } = setup();
  const rain = (precip, unit) => {
    card._startLoop = card._requestStill = card._paintFallback = card._paintSync = () => {};
    card._els.card = { style: { setProperty() {} } };
    card._model = { lat: 41.9, lon: 12.5, hourly: [], units: { precip: unit, wind: "km/h", temp: "°C" } };
    card._setSkyTarget({ kind: "now", t: Date.UTC(2026, 11, 22, 12), v: { cond: "rainy", precip, temp: 9 } });
    return card._skyTarget.rain;
  };
  assert.ok(Math.abs(rain(0.1, "in") - rain(2.54, "mm")) < 1e-9);
});

test("tomorrow is the next calendar day, also when daylight saving time ends", () => {
  const { ctx } = setup();
  const hass = { language: "en", locale: { time_zone: "server" }, config: { time_zone: "Europe/Rome" } };
  const now = Date.parse("2026-10-24T22:30:00Z");
  assert.equal(ctx.dateParts(now, hass).key, "2026-10-25");
  assert.equal(ctx.dateParts(now + 24 * HOUR, hass).key, "2026-10-25");
  assert.equal(ctx.nextDayKey("2026-10-25"), "2026-10-26");
  assert.equal(ctx.nextDayKey("2026-12-31"), "2027-01-01");
  assert.equal(ctx.nextDayKey("2028-02-28"), "2028-02-29");
});

// Rendering switches

test("waking up refreshes the clock at once", () => {
  const { ctx, card } = setup();
  ctx.document.hidden = true;
  card._onVisibility();
  assert.equal(card.updates, 0);
  ctx.document.hidden = false;
  card._onVisibility();
  assert.equal(card.updates, 1);
});

test("animations: false also stops the forecast icons", () => {
  const { ctx, card } = setup({ animations: false });
  card._syncStill();
  assert.ok(card._els.wrap.classList.contains("still"));
  assert.match(vm.runInContext("STYLES", ctx), /\.wrap\.still \.wi\.anim \* \{ animation: none !important; \}/);
});

test("metric chips are buttons, so the keyboard reaches them", () => {
  const { card } = setup();
  card._hass = { language: "en", states: {} };
  card._model = { units: { wind: "km/h" } };
  assert.match(card._chip("humidity", { kind: "now", v: { humidity: 60 } }), /^<button class="chip" type="button" data-metric="humidity"/);
});

// Extra entities on the wall panel

const plain = (v) => JSON.parse(JSON.stringify(v));

test("extra_entities accepts ids and objects, once each, up to six", () => {
  const { ctx } = setup();
  const read = (v) => plain(ctx.normalizeExtras(v));
  assert.deepEqual(read(["sensor.a", { entity: " lock.b ", name: " Door ", icon: "mdi:door" }]), [
    { entity: "sensor.a", name: "", icon: "" },
    { entity: "lock.b", name: "Door", icon: "mdi:door" },
  ]);
  assert.deepEqual(read(undefined), []);
  assert.deepEqual(read("sensor.a").map((x) => x.entity), ["sensor.a"]);
  assert.deepEqual(read([null, 3, {}, "", "sensor.a", "sensor.a"]).map((x) => x.entity), ["sensor.a"]);
  assert.equal(read(Array.from({ length: 9 }, (_, i) => `sensor.n${i}`)).length, 6);
});

test("extra_entities show only on the wall panel with bottom weather", () => {
  const { card } = setup();
  card._build = () => {};
  const config = { entity: "weather.home", extra_entities: ["sensor.a"] };
  card.setConfig(config);
  assert.equal(card._extras.length, 0);
  card.setConfig({ ...config, layout: "kiosk" });
  assert.equal(card._extras.length, 1);
  card.setConfig({ ...config, layout: "kiosk", weather_position: "top" });
  assert.equal(card._extras.length, 0);
});

test("a change in an extra entity redraws only the extra entities", () => {
  const { card } = setup();
  card._maybeSubscribe = () => {};
  card._extras = [{ entity: "sensor.power" }];
  let drawn = 0;
  card._renderExtras = () => drawn++;
  const weather = { entity_id: "weather.home" };
  const base = { language: "en" };
  card.hass = { ...base, states: { "weather.home": weather, "sensor.power": { state: "1" }, "sensor.other": { state: "1" } } };
  assert.deepEqual([card.updates, drawn], [1, 0]);
  const states = { ...card.hass.states };
  card.hass = { ...base, states: { ...states, "sensor.other": { state: "2" } } };
  assert.deepEqual([card.updates, drawn], [1, 0], "other entities are ignored");
  card.hass = { ...base, states: { ...states, "sensor.power": { state: "2" } } };
  assert.deepEqual([card.updates, drawn], [1, 1]);
  card.hass = { ...base, states: { ...card.hass.states, "weather.home": { ...weather } } };
  assert.equal(card.updates, 2, "the weather still redraws the card");
});

test("tapping an extra entity opens it, not the weather", () => {
  const { ctx, card } = setup();
  ctx.CustomEvent = class {
    constructor(type, init) {
      Object.assign(this, { type }, init);
    }
  };
  const opened = [];
  card.dispatchEvent = (ev) => opened.push(ev.detail.entityId);
  card._bindScroller = () => {};
  card._bindEvents();
  let stopped = 0;
  const tap = (chip) => card._els.extras.fire("click", { stopPropagation: () => stopped++, target: { closest: () => chip } });
  tap({ dataset: { entity: "lock.door" } });
  tap(null);
  assert.deepEqual(opened, ["lock.door"]);
  assert.equal(stopped, 2, "the sky behind never gets the tap");
});

test("extra entities read like Home Assistant, with a fallback", () => {
  const { card } = setup();
  const so = { state: "21.4", attributes: { unit_of_measurement: "°C" } };
  card._hass = { language: "it", formatEntityState: () => "21,4 °C" };
  assert.equal(card._stateText(so), "21,4 °C");
  assert.equal(card._stateText(undefined), "Non disponibile");
  card._hass = { language: "it" };
  assert.equal(card._stateText(so), "21.4 °C");
  assert.equal(card._stateText({ state: "unknown", attributes: {} }), "Sconosciuto");
});

test("the editor keeps extra entities as short as possible and loses nothing", () => {
  const { ctx } = setup();
  const yaml = ["sensor.a", { entity: "lock.b", name: "Front door", icon: "mdi:door", note: "kept" }];
  const form = plain(ctx.extrasToForm(yaml));
  assert.deepEqual(form.extra_ids, ["sensor.a", "lock.b"]);
  assert.deepEqual(plain(ctx.extrasFromForm(form, yaml)), yaml);

  // Reordering keeps each name with its entity; clearing a name goes back to the short form.
  assert.deepEqual(plain(ctx.extrasFromForm({ ...form, extra_ids: ["lock.b", "sensor.a"] }, yaml)), [yaml[1], yaml[0]]);
  const named = { ...form, "sensor.a": { extra_name: "Living ", extra_icon: "" } };
  assert.deepEqual(plain(ctx.extrasFromForm(named, yaml))[0], { entity: "sensor.a", name: "Living " }, "a space can be typed");
  assert.deepEqual(plain(ctx.extrasFromForm({ extra_ids: ["lock.c"] }, [{ entity: "lock.c", name: "Old" }])), ["lock.c"]);
  assert.deepEqual(plain(ctx.extrasFromForm({ extra_ids: ["sensor.b"] }, yaml)), ["sensor.b"], "removed entities go away");
});

test("the editor offers extra entities only for the wall panel with bottom weather", () => {
  const { ctx } = setup();
  const hass = { language: "en", states: { "sensor.a": { attributes: { friendly_name: "Living room" } } } };
  const section = (config) => plain(ctx.editorSchema(hass, config)).find((s) => s.name === "extra_entities");
  assert.equal(section({ extra_entities: ["sensor.a"] }), undefined);
  assert.equal(section({ layout: "kiosk", weather_position: "top", extra_entities: ["sensor.a"] }), undefined);
  const kiosk = section({ layout: "kiosk", extra_entities: ["sensor.a"] });
  assert.equal(kiosk.schema[0].name, "extra_ids");
  assert.deepEqual([kiosk.schema[1].name, kiosk.schema[1].title], ["sensor.a", "Living room"]);
});

test("the language option wins over Home Assistant's language for missing extra entities", () => {
  const { card } = setup({ language: "el" });
  card._hass = { language: "it", formatEntityState: () => "Non disponibile" };
  assert.equal(card._stateText(undefined), "Μη διαθέσιμο");
  assert.equal(card._stateText({ state: "unavailable", attributes: {} }), "Μη διαθέσιμο");
});

test("language and time_format fall back to auto when they are not valid", () => {
  const { ctx, card } = setup();
  card._build = () => {};
  const read = (config) => {
    card.setConfig({ entity: "weather.home", ...config });
    return [card._config.language, card._config.time_format];
  };
  assert.deepEqual(read({}), ["auto", "auto"]);
  assert.deepEqual(read({ language: "it", time_format: "24h" }), ["it", "24h"]);
  assert.deepEqual(read({ language: "xx", time_format: "25h" }), ["auto", "auto"]);
  assert.deepEqual(read({ language: null, time_format: null }), ["auto", "auto"]);
  assert.deepEqual(read({ language: "constructor" }), ["auto", "auto"]);
  assert.equal(ctx.normalizeLanguage("en_gb"), "en-GB", "the region is kept");
  assert.equal(ctx.normalizeLanguage("pt-BR"), "pt-BR");
  assert.equal(ctx.normalizeLanguage("en-"), "en", "a broken region is dropped");
});

test("language and time_format decide how dates and times read", () => {
  const { ctx } = setup();
  const at = Date.UTC(2026, 11, 22, 15, 5);
  const home = (language, time_format = "language") => ({ language, locale: { language, time_format, time_zone: "server" }, config: { time_zone: "UTC" } });
  const read = (hass, config) => {
    const h = ctx.localizedHass(hass, config);
    return [ctx.formatTime(at, h).replace(/\s/g, " "), ctx.formatDayLong(at, h), ctx.t(h, "today")];
  };
  const british = /^Tuesday,? 22 December$/;
  const american = /^Tuesday, December 22$/;

  const [time, day, today] = read(home("it"), { language: "en-GB" });
  assert.deepEqual([time, today], ["15:05", "Today"]);
  assert.match(day, british);
  assert.equal(read(home("it"), { language: "en" })[0], "3:05 PM");
  assert.match(read(home("it"), { language: "en" })[1], american);
  assert.match(read(home("en-GB"), { language: "en" })[1], british, "the same language keeps Home Assistant's region");
  assert.match(read(home("en-GB"), { language: "en-US" })[1], american, "unless the card asks for another one");

  assert.equal(read(home("it"), { language: "en", time_format: "24h" })[0], "15:05");
  assert.equal(read(home("it"), { time_format: "12h" })[0], "3:05 PM");
  assert.equal(read(home("en", "12"), { time_format: "24h" })[0], "15:05");
  assert.equal(read(home("en", "24"), { language: "it" })[0], "15:05", "Home Assistant's clock still applies");
  assert.match(read(home("en", "system"), { language: "it" })[1], /^marted\u00ec 22 dicembre$/);

  const hass = home("it");
  assert.equal(ctx.localizedHass(hass, { language: "auto", time_format: "auto" }), hass, "auto changes nothing");
});

test("the language option sets the layout direction, auto leaves it to the page", () => {
  const { ctx, card } = setup();
  const wrap = card._els.wrap;
  card._els.alert = { firstElementChild: {} };
  ctx.getComputedStyle = (el) => ({ direction: el.getAttribute("dir") || "ltr" });
  card._updateAll = Object.getPrototypeOf(card)._updateAll;
  const update = (language) => {
    card._config.language = language;
    card._hass = { language: "en", states: {} };
    card._lh = ctx.localizedHass(card._hass, card._config);
    card._updateAll();
    return [wrap.getAttribute("dir"), wrap.classList.contains("rtl")];
  };
  assert.deepEqual(update("he"), ["rtl", true]);
  assert.match(card._els.alert.firstElementChild.textContent, /[\u05d0-\u05ea]/, "Hebrew text");
  assert.deepEqual(update("it"), ["ltr", false]);
  assert.deepEqual(update("auto"), [null, false]);
});

test("the editor lists every language, and the region in use", () => {
  const { ctx } = setup();
  const hass = { language: "en", states: {} };
  const options = (config) => {
    const fields = plain(ctx.editorSchema(hass, config)).find((s) => s.name === "content").schema.flatMap((s) => s.schema || []);
    return fields.find((f) => f.name === "language").selector.select.options;
  };
  const all = Object.keys(plain(vm.runInContext("STRINGS", ctx)));
  assert.deepEqual(options({}).map((o) => o.value), ["auto", ...all]);
  assert.deepEqual(options({ language: "en-GB" }).pop(), { value: "en-GB", label: "English (en-GB)" });
  assert.equal(options({ language: "xx" }).length, all.length + 1);
});

test("switching regional language redraws the hourly graph immediately", () => {
  const { ctx, card } = setup({ language: "en-US" });
  const t0 = Date.UTC(2026, 11, 22, 12, 0);
  const points = [0, 3, 6].map((h) => ({ t: t0 + h * HOUR, temp: 10 + h, precip: 0, prob: 0, cond: "sunny", isDay: true }));
  card._els.hourly = { hidden: false };
  card._els.graph = { hidden: false, clientWidth: 400, innerHTML: "", querySelector: () => ({ querySelector: () => ({}) }), setAttribute() {} };
  card._els.graphEmpty = { hidden: true };
  card._els.card = { clientWidth: 400 };
  card._graphWindow = () => ({ mode: "hourly", t0, t1: t0 + 6 * HOUR, points });
  card._model = { now: t0, lat: 41.9, lon: 12.5, units: { temp: "°C", precip: "mm" } };
  const base = { language: "it", locale: { language: "it", time_format: "language", time_zone: "server" }, config: { time_zone: "UTC" } };
  card._hass = base;
  card._lh = ctx.localizedHass(base, card._config);
  card._renderGraph();
  const usSvg = card._els.graph.innerHTML;
  assert.match(usSvg, /3\s*PM/);

  card._config.language = "en-GB";
  card._lh = ctx.localizedHass(base, card._config);
  card._renderGraph();
  const gbSvg = card._els.graph.innerHTML;
  assert.match(gbSvg, /15:00/);
  assert.notEqual(gbSvg, usSvg);
});

test("tap_action runs custom actions on the sky, defaults to more-info, and disables on none", () => {
  const { ctx, card } = setup();
  ctx.CustomEvent = class {
    constructor(type, init) {
      Object.assign(this, { type }, init);
    }
  };
  const events = [];
  card.dispatchEvent = (ev) => events.push({ type: ev.type, detail: plain(ev.detail) });
  card._bindScroller = () => {};
  card._bindEvents();
  const tapHero = () => card._els.hero.fire("click", { target: { closest: () => null } });

  // Default: hass-more-info for the weather entity.
  tapHero();
  assert.deepEqual(events.pop(), { type: "hass-more-info", detail: { entityId: "weather.home" } });

  // Custom navigate action: dispatches hass-action on click and Enter key.
  card._build = () => {};
  card.setConfig({ entity: "weather.home", tap_action: { action: "navigate", navigation_path: "/lovelace/weather" } });
  tapHero();
  assert.deepEqual(events.pop(), {
    type: "hass-action",
    detail: {
      config: { entity: "weather.home", tap_action: { action: "navigate", navigation_path: "/lovelace/weather" } },
      action: "tap",
    },
  });
  let prevented = 0;
  card._els.hero.fire("keydown", { target: card._els.hero, key: "Enter", preventDefault: () => prevented++ });
  assert.equal(prevented, 1);
  assert.equal(events.pop().type, "hass-action");

  // action: none suppresses both click and Enter without calling preventDefault.
  card.setConfig({ entity: "weather.home", tap_action: { action: "none" } });
  tapHero();
  card._els.hero.fire("keydown", { target: card._els.hero, key: "Enter", preventDefault: () => prevented++ });
  assert.equal(events.length, 0);
  assert.equal(prevented, 1);
});

test("the editor exposes tap_action in Interactions without hold or double tap actions", () => {
  const { ctx } = setup();
  const hass = { language: "en", states: {} };
  for (const config of [{ layout: "card" }, { layout: "kiosk" }]) {
    const section = plain(ctx.editorSchema(hass, config)).find((s) => s.name === "interactions");
    assert.ok(section, "interactions section should exist on both layouts");
    assert.equal(section.flatten, true);
    assert.deepEqual(
      section.schema.map((f) => f.name),
      ["tap_action"]
    );
    assert.deepEqual(section.schema[0].selector, { ui_action: { default_action: "more-info" } });
    assert.deepEqual(section.schema[0].context, { entity_id: "entity" });
  }
});

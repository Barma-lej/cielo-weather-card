// Live demo: a wall panel on the first screen with its settings beside it, then the same
// sky as a card, a city gallery and the install steps. Forecast simulation lives in sim.js.
//
// Query parameters: city, cond, time (local HH:MM), lang, timefmt, scenery, quality, clock_style,
// clock_size, weather_position, theme (light, dark), show_metrics, show_hourly, show_daily, show_clock, animations, veil, metrics_blur, extra_entities (0 or 1).
// panel=0 keeps only the screen, for captures; gallery=0 leaves the city gallery out; tour=1 plays
// a time-lapse that visits every weather in turn.
// The query string follows the controls through history.replaceState, for shareable links.

import { CITIES, CONDITIONS, DemoHass, clock, localParts } from "./sim.js";

// Home Assistant element stubs

customElements.define(
  "ha-card",
  class extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" }).innerHTML = `<style>
        :host { display: block; position: relative; overflow: hidden; box-sizing: border-box;
          background: var(--ha-card-background, var(--card-background-color, #fff));
          border-radius: var(--ha-card-border-radius, 12px);
          border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color));
          box-shadow: var(--ha-card-box-shadow, none); color: var(--primary-text-color); }
      </style><slot></slot>`;
    }
  },
);

const DEMO_ICONS = {
  "mdi:home-thermometer-outline": '<path d="M12 3 3.5 10h2.5v10h12V10h2.5Z"/><path d="M12 10v4.5"/><circle cx="12" cy="16" r="1.5"/>',
  "mdi:battery-80": '<rect x="7" y="4.5" width="10" height="16.5" rx="2"/><path d="M10 2.5h4"/><rect x="9.2" y="8.5" width="5.6" height="10.3" rx="0.8" fill="currentColor" stroke="none" opacity="0.85"/>',
  "mdi:shield-home": '<path d="M12 3 4.5 6.2v5.3c0 4.8 3.2 8.7 7.5 9.8 4.3-1.1 7.5-5 7.5-9.8V6.2Z"/><path d="m9.4 12.2 1.8 1.8 3.6-3.7"/>',
};
customElements.define(
  "ha-state-icon",
  class extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" }).innerHTML =
        `<style>:host{display:inline-flex;align-items:center;justify-content:center;width:var(--mdc-icon-size,20px);height:var(--mdc-icon-size,20px)}svg{width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}</style><svg viewBox="0 0 24 24" aria-hidden="true"></svg>`;
    }
    set icon(v) {
      this._icon = v;
      this._draw();
    }
    set stateObj(s) {
      this._so = s;
      this._draw();
    }
    _draw() {
      const key = this._icon || this._so?.attributes?.icon;
      this.shadowRoot.querySelector("svg").innerHTML = DEMO_ICONS[key] || '<circle cx="12" cy="12" r="7"/>';
    }
  },
);

const $ = (id) => document.getElementById(id);
const root = document.documentElement;
const params = new URLSearchParams(location.search);
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const wide = matchMedia("(min-width: 1024px)");
const bare = params.get("panel") === "0";
if (bare) root.dataset.bare = "";

// The demo opens in the cinema tier wherever the browser can run it (WebGL 2 with float
// render targets), matching the README images. The card still steps down on devices that
// cannot keep up, and Auto stays one tap away.
// Cinema renders into floating-point targets; epic needs WebGL 2 alone.
function webgl2Capable(floatTargets) {
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    const ok = !!gl && (!floatTargets || !!gl.getExtension("EXT_color_buffer_float"));
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return ok;
  } catch {
    return false;
  }
}
const CINEMA_OK = webgl2Capable(true);
const EPIC_OK = webgl2Capable(false);

// Options

const LANGS = [
  ["en", "English"],
  ["it", "Italiano"],
  ["de", "Deutsch"],
  ["fr", "Français"],
  ["es", "Español"],
  ["pt", "Português"],
  ["cs", "Čeština"],
  ["nb", "Norsk"],
  ["hu", "Magyar"],
  ["pl", "Polski"],
  ["nl", "Nederlands"],
  ["da", "Dansk"],
  ["sv", "Svenska"],
  ["bg", "Български"],
  ["th", "ไทย"],
  ["he", "עברית"],
  ["el", "Ελληνικά"],
  ["ru", "Русский"],
];
const TIMEFMTS = [
  ["language", "Auto"],
  ["24", "24-hour"],
  ["12", "12-hour"],
];
const SCENERIES = [
  ["mountains", "Mountains"],
  ["hills", "Hills"],
  ["none", "Open"],
];
const QUALITIES = [
  ["auto", "Auto"],
  ["low", "Low"],
  ["medium", "Medium"],
  ["high", "High"],
  ["cinema", "Cinema"],
  ["epic", "Epic"],
];
const CLOCK_STYLES = [
  ["minimal", "Minimal"],
  ["stack", "Stack"],
  ["flip", "Flip"],
  ["analog", "Analog"],
];
const CLOCK_SIZES = [
  ["small", "Small"],
  ["medium", "Medium"],
  ["large", "Large"],
  ["xlarge", "XL"],
];
const WEATHER_POSITIONS = [
  ["bottom", "Bottom"],
  ["top", "Top right"],
];
const QUALITY_NOTES = {
  auto: "Picks a tier for the device and steps down when frames run slow.",
  low: "The lightest sky, for older wall tablets.",
  medium: "Soft clouds at a balanced cost.",
  high: "Detailed clouds and light.",
  cinema: "Volumetric clouds and light shafts, for powerful devices.",
  epic: "Beta: one volumetric formation per weather, lit by the real sun and moon.",
};
const TOGGLES = [
  ["show_metrics", "Metrics"],
  ["show_hourly", "Hourly graph"],
  ["show_daily", "Daily forecast"],
  ["show_clock", "Clock"],
  ["animations", "Animations"],
  ["veil", "Text veil"],
  ["metrics_blur", "Frosted metrics"],
  ["extra_entities", "Extra entities"],
];
// Boolean card options that default to false.
const OFF_BY_DEFAULT = new Set(["veil", "metrics_blur", "extra_entities"]);
const DEMO_EXTRAS = ["sensor.living_room_temperature", "sensor.home_battery", "alarm_control_panel.home"];
const YAML_KINDS = [
  ["kiosk", "Wall panel"],
  ["card", "Card"],
];
const GALLERY = [
  ["tokyo", "clear-night"],
  ["london", "rainy"],
  ["oslo", "snowy"],
  ["newyork", "lightning-rainy"],
  ["sydney", "partlycloudy"],
  ["reykjavik", "fog"],
  ["singapore", "lightning"],
  ["svalbard", "snowy"],
];
const condName = (key) => CONDITIONS.find(([k]) => k === key)?.[1] ?? (key === "clear-night" ? "Clear night" : key);

// State, hydrated from the query string

const DEFAULTS = {
  city: "rome",
  cond: "mixed",
  lang: "en",
  timefmt: "language",
  scenery: "mountains",
  quality: CINEMA_OK ? "cinema" : "auto",
  clock_style: "minimal",
  clock_size: "medium",
  weather_position: "bottom",
};
const ALLOWED = {
  city: Object.keys(CITIES),
  cond: [...CONDITIONS.map(([k]) => k), "clear-night"],
  lang: LANGS.map(([k]) => k),
  timefmt: TIMEFMTS.map(([k]) => k),
  scenery: SCENERIES.map(([k]) => k),
  quality: QUALITIES.map(([k]) => k),
  clock_style: CLOCK_STYLES.map(([k]) => k),
  clock_size: CLOCK_SIZES.map(([k]) => k),
  weather_position: WEATHER_POSITIONS.map(([k]) => k),
};
const state = { ...DEFAULTS, yamlKind: "kiosk" };
for (const key of Object.keys(DEFAULTS)) {
  const value = params.get(key);
  if (value !== null && ALLOWED[key].includes(value)) state[key] = value;
}
for (const [key] of TOGGLES) {
  const value = params.get(key);
  state[key] = value === null ? !OFF_BY_DEFAULT.has(key) : value !== "0" && value !== "false";
}

// Theme: System, Light or Dark. The page resolves it before the first paint (index.html);
// here the button cycles through the three, showing the one a click leads to.

const THEMES = ["system", "light", "dark"];
const THEME_LABEL = { system: "System", light: "Light", dark: "Dark" };
const darkQuery = matchMedia("(prefers-color-scheme: dark)");
let themePref = (() => {
  const p = params.get("theme");
  if (p === "light" || p === "dark") return p;
  try {
    const saved = localStorage.getItem("cielo-demo-theme");
    return saved === "light" || saved === "dark" ? saved : "system";
  } catch {
    return "system";
  }
})();
let themeTimer;
function applyTheme(animate) {
  const next = themePref === "system" ? (darkQuery.matches ? "dark" : "light") : themePref;
  const changed = root.dataset.theme !== next;
  if (changed && animate && !reduceMotion.matches) {
    root.classList.add("theme-shift");
    clearTimeout(themeTimer);
    themeTimer = setTimeout(() => root.classList.remove("theme-shift"), 320);
  }
  root.dataset.theme = next;
  const dest = THEMES[(THEMES.indexOf(themePref) + 1) % THEMES.length];
  for (const svg of $("theme").querySelectorAll("svg")) svg.dataset.on = String(svg.dataset.icon === dest);
  const label = `Switch to the ${THEME_LABEL[dest]} theme`;
  $("theme").setAttribute("aria-label", label);
  $("theme").title = label;
  return changed;
}
applyTheme(false);

// Time helpers

function localMinutes(city, at = Date.now()) {
  const p = localParts(at, CITIES[city].tz);
  return p.hour * 60 + p.minute;
}
function setLocalTime(minutes) {
  clock.offset += (minutes - localMinutes(state.city)) * 60000;
}
if (params.get("time")) {
  const [h, m] = params.get("time").split(":").map(Number);
  if (Number.isFinite(h)) setLocalTime(((h * 60 + (m || 0)) % 1440 + 1440) % 1440);
}
const realNow = () => Date.now() - clock.offset;
const isLive = () => Math.abs(clock.offset) < 60000 && !playTimer;

/** Approximate solar altitude in degrees, for the light along the timeline. */
function sunAltitude(ms, lat, lon) {
  const RAD = Math.PI / 180;
  const n = (ms - 946728000000) / 86400000;
  const g = (357.528 + 0.9856003 * n) * RAD;
  const lambda = (280.46 + 0.9856474 * n + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * RAD;
  const eps = (23.439 - 0.0000004 * n) * RAD;
  const dec = Math.asin(Math.sin(eps) * Math.sin(lambda));
  const ra = Math.atan2(Math.cos(eps) * Math.sin(lambda), Math.cos(lambda));
  const lst = ((280.46061837 + 360.98564736629 * n + lon) * RAD) % (2 * Math.PI);
  const ha = lst - ra;
  return Math.asin(Math.sin(lat * RAD) * Math.sin(dec) + Math.cos(lat * RAD) * Math.cos(dec) * Math.cos(ha)) / RAD;
}

// Sky colors by solar altitude: night, blue hour, twilight, golden hour, day.
const SKY = [
  [-90, [20, 26, 52]],
  [-12, [24, 32, 64]],
  [-6, [62, 64, 124]],
  [-1, [214, 120, 112]],
  [4, [244, 184, 110]],
  [14, [124, 190, 238]],
  [90, [92, 170, 232]],
];
function skyAt(alt) {
  for (let i = 1; i < SKY.length; i++) {
    const [a1, c1] = SKY[i];
    const [a0, c0] = SKY[i - 1];
    if (alt <= a1) {
      const k = (alt - a0) / (a1 - a0);
      return `rgb(${c0.map((c, j) => Math.round(c + (c1[j] - c) * k)).join(",")})`;
    }
  }
  return `rgb(${SKY[SKY.length - 1][1].join(",")})`;
}

/** Formats minutes after midnight the way the card will, following language and clock. */
function formatTime(minutes) {
  const d = new Date(Date.UTC(2026, 0, 1, Math.floor(minutes / 60) % 24, Math.round(minutes) % 60));
  const hour12 = state.timefmt === "12" ? true : state.timefmt === "24" ? false : undefined;
  return new Intl.DateTimeFormat(state.lang, { hour: "numeric", minute: "2-digit", hour12, timeZone: "UTC" }).format(d);
}

// The light of the day along the timeline, and sunrise and sunset for the city.
let dayKey = "";
let dayAlts = [];
function paintDay() {
  const city = CITIES[state.city];
  const now = Date.now();
  const p = localParts(now, city.tz);
  const key = `${state.city}|${p.key}|${state.timefmt}|${state.lang}`;
  if (key === dayKey) return;
  dayKey = key;
  const midnight = now - (p.hour * 60 + p.minute) * 60000;
  const stops = [];
  const events = [];
  dayAlts = [];
  let prev;
  for (let m = 0; m <= 1440; m += 10) {
    const alt = sunAltitude(midnight + m * 60000, city.lat, city.lon);
    dayAlts.push([m, alt]);
    stops.push(`${skyAt(alt)} ${((m / 1440) * 100).toFixed(2)}%`);
    if (prev !== undefined && prev < -0.83 !== alt < -0.83) {
      const at = m - 10 + (10 * (-0.83 - prev)) / (alt - prev);
      events.push([alt > prev ? "Sunrise" : "Sunset", at]);
    }
    prev = alt;
  }
  $("day").style.setProperty("--day", `linear-gradient(90deg, ${stops.join(", ")})`);
  $("sunOut").textContent = events.length
    ? events.map(([name, at]) => `${name} ${formatTime(at)}`).join(" · ")
    : prev > 0
      ? "Midnight sun: the sun stays above the horizon all day."
      : "Polar night: the sun stays below the horizon all day.";
}

// Card configurations

const extrasActive = () => state.extra_entities && state.weather_position !== "top";

function heroConfig() {
  return {
    type: "custom:cielo-weather-card",
    entity: "weather.demo",
    layout: "kiosk",
    scenery: state.scenery,
    quality: state.quality,
    show_metrics: state.show_metrics,
    show_hourly: state.show_hourly,
    show_daily: state.show_daily,
    show_clock: state.show_clock,
    clock_style: state.clock_style,
    clock_size: state.clock_size,
    weather_position: state.weather_position,
    animations: state.animations,
    veil: state.veil,
    metrics_blur: state.metrics_blur,
    ...(extrasActive() ? { extra_entities: DEMO_EXTRAS } : {}),
  };
}
function dashConfig() {
  return { ...heroConfig(), layout: "card", sky_height: 220 };
}
// Gallery tiles stop at high, so eight previews do not allocate eight cinema cloud volumes
// or run into the browser's limit on WebGL contexts.
function tileConfig() {
  return {
    ...heroConfig(),
    layout: "card",
    show_metrics: false,
    show_hourly: false,
    show_daily: false,
    show_clock: false,
    sky_height: 200,
    quality: state.quality === "cinema" || state.quality === "epic" ? "high" : state.quality,
  };
}

/** The YAML for a card with these settings, without the options left at their defaults. */
function yamlLines(kind) {
  const lines = [
    ["type", "custom:cielo-weather-card"],
    ["entity", "weather.home"],
  ];
  if (kind === "kiosk") lines.push(["layout", "kiosk"]);
  if (state.scenery !== "mountains") lines.push(["scenery", state.scenery]);
  if (state.quality !== "auto") lines.push(["quality", state.quality]);
  for (const key of ["show_metrics", "show_hourly", "show_daily"]) if (!state[key]) lines.push([key, "false"]);
  if (kind === "kiosk" && !state.show_clock) lines.push(["show_clock", "false"]);
  if (kind === "card" && state.show_clock) lines.push(["show_clock", "true"]);
  if (state.show_clock && state.clock_style !== "minimal") lines.push(["clock_style", state.clock_style]);
  if (state.show_clock && state.clock_size !== "medium") lines.push(["clock_size", state.clock_size]);
  if (state.timefmt !== "language") lines.push(["time_format", `${state.timefmt}h`]);
  if (kind === "kiosk" && state.weather_position !== "bottom") lines.push(["weather_position", state.weather_position]);
  if (!state.animations) lines.push(["animations", "false"]);
  if (state.veil) lines.push(["veil", "true"]);
  if (state.metrics_blur) lines.push(["metrics_blur", "true"]);
  if (kind === "kiosk" && extrasActive()) lines.push(["extra_entities", DEMO_EXTRAS]);
  return lines;
}
const yamlText = (kind) =>
  yamlLines(kind)
    .map(([k, v]) => (Array.isArray(v) ? `${k}:\n${v.map((x) => `  - ${x}`).join("\n")}` : `${k}: ${v}`))
    .join("\n");
function renderYaml() {
  $("yaml").replaceChildren(
    ...yamlLines(state.yamlKind).flatMap(([key, value], i) => {
      const k = document.createElement("span");
      k.className = "k";
      k.textContent = key;
      if (Array.isArray(value)) {
        const items = value.flatMap((x) => {
          const v = document.createElement("span");
          v.className = "v";
          v.textContent = x;
          return ["\n  - ", v];
        });
        return [...(i ? ["\n"] : []), k, ":", ...items];
      }
      const v = document.createElement("span");
      v.className = "v";
      v.textContent = value;
      return [...(i ? ["\n"] : []), k, ": ", v];
    }),
  );
}

// Controls

/** Chips: one choice among many, as buttons with aria-pressed. */
function chips(el, items, get, onChange) {
  const buttons = items.map(([key, label]) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "pillbtn";
    b.dataset.key = key;
    b.textContent = label;
    b.addEventListener("click", () => {
      if (get() !== key) onChange(key);
    });
    return b;
  });
  el.replaceChildren(...buttons);
  return {
    update() {
      for (const b of buttons) b.setAttribute("aria-pressed", String(b.dataset.key === get()));
    },
  };
}

/**
 * Sliding tabs: the pill follows the chosen tab. When the tabs do not fit on one row
 * they become a grid of equal cells, instead of a wrap that leaves one tab alone.
 * Positions are measured from rectangles and divided by the scale of the first view,
 * which shrinks under a transform while the page scrolls.
 */
const segs = [];
function segTabs(el, items, get, onChange) {
  const pill = document.createElement("span");
  pill.className = "seg2-pill";
  pill.setAttribute("aria-hidden", "true");
  const tabs = items.map(([key, label]) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "seg2-tab";
    b.setAttribute("role", "tab");
    b.dataset.key = key;
    b.textContent = label;
    b.addEventListener("click", () => {
      if (get() === key) return;
      onChange(key);
      seg.update(true);
    });
    return b;
  });
  el.replaceChildren(pill, ...tabs);
  el.addEventListener("keydown", (e) => {
    const i = tabs.findIndex((t) => t.dataset.key === get());
    let j = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") j = (i + 1) % tabs.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") j = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") j = 0;
    else if (e.key === "End") j = tabs.length - 1;
    if (j < 0) return;
    e.preventDefault();
    tabs[j].click();
    tabs[j].focus();
  });

  function move(animate) {
    const tab = tabs.find((t) => t.dataset.key === get());
    if (!tab || !el.offsetWidth) return;
    delete el.dataset.rows;
    if (el.scrollWidth > el.clientWidth + 1) el.dataset.rows = "grid";
    const wr = el.getBoundingClientRect();
    const er = tab.getBoundingClientRect();
    const k = wr.width / el.offsetWidth;
    const s = k > 0.01 ? k : 1;
    const cs = getComputedStyle(el);
    const x = (er.left - wr.left) / s - parseFloat(cs.borderLeftWidth);
    const y = (er.top - wr.top) / s - parseFloat(cs.borderTopWidth);
    if (!animate || reduceMotion.matches) pill.style.transition = "none";
    pill.style.transform = `translate(${x}px, ${y}px)`;
    pill.style.width = `${er.width / s}px`;
    pill.style.height = `${er.height / s}px`;
    if (!animate || reduceMotion.matches) {
      void pill.offsetWidth;
      pill.style.transition = "";
    }
  }
  const seg = {
    update(animate = false) {
      for (const t of tabs) {
        const on = t.dataset.key === get();
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
      }
      move(animate);
    },
  };
  new ResizeObserver(() => move(false)).observe(el);
  segs.push(seg);
  return seg;
}
document.fonts?.ready.then(() => segs.forEach((s) => s.update(false)));

/** A switch in the cell of a slider. */
function switches(el) {
  const cells = TOGGLES.map(([key, label]) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "switch";
    b.setAttribute("role", "switch");
    const text = document.createElement("span");
    text.className = "switch-label";
    text.textContent = label;
    const track = document.createElement("span");
    track.className = "switch-track";
    track.setAttribute("aria-hidden", "true");
    track.append(document.createElement("i"));
    b.append(text, track);
    b.addEventListener("click", () => {
      if (b.disabled) return;
      state[key] = !state[key];
      reconfigure();
    });
    return [key, b];
  });
  el.replaceChildren(...cells.map(([, b]) => b));
  return {
    update() {
      for (const [key, b] of cells) {
        const off = key === "extra_entities" && state.weather_position === "top";
        b.disabled = off;
        b.title = off ? "Available when Temperature is set to Bottom" : "";
        b.setAttribute("aria-checked", String(off ? false : state[key]));
      }
    },
  };
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.cssText = "position:fixed;opacity:0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    ta.remove();
    return ok;
  }
}
/** Swaps a label: out through the top blurred, back in from below. */
function swapText(el, next) {
  if (el.textContent === next) return;
  if (reduceMotion.matches) {
    el.textContent = next;
    return;
  }
  el.classList.add("is-exit");
  setTimeout(() => {
    el.textContent = next;
    el.classList.remove("is-exit");
    el.classList.add("is-enter-start");
    void el.offsetWidth;
    el.classList.remove("is-enter-start");
  }, 150);
}
function copyButton(btn, getText) {
  const text = btn.querySelector(".copy-text");
  const idle = text.textContent;
  const label = btn.getAttribute("aria-label");
  let timer;
  btn.addEventListener("click", async () => {
    if (!(await copyText(getText()))) return;
    btn.dataset.done = "true";
    btn.setAttribute("aria-label", "Copied to the clipboard");
    swapText(text, "Copied");
    clearTimeout(timer);
    timer = setTimeout(() => {
      btn.dataset.done = "false";
      btn.setAttribute("aria-label", label);
      swapText(text, idle);
    }, 1800);
  });
}

// Wiring

const controls = {
  city: chips(
    $("city"),
    Object.entries(CITIES).map(([k, c]) => [k, c.name]),
    () => state.city,
    (v) => {
      // The time of day stays the same when the city changes.
      const keep = localMinutes(state.city);
      state.city = v;
      setLocalTime(keep);
      refreshAll();
    },
  ),
  cond: chips($("cond"), CONDITIONS, () => state.cond, (v) => {
    state.cond = v;
    refreshAll();
  }),
  scenery: segTabs($("scenery"), SCENERIES, () => state.scenery, (v) => {
    state.scenery = v;
    reconfigure();
  }),
  quality: segTabs($("quality"), QUALITIES, () => state.quality, (v) => {
    state.quality = v;
    reconfigure();
  }),
  clockStyle: segTabs($("clock-style"), CLOCK_STYLES, () => state.clock_style, (v) => {
    state.clock_style = v;
    reconfigure();
  }),
  clockSize: segTabs($("clock-size"), CLOCK_SIZES, () => state.clock_size, (v) => {
    state.clock_size = v;
    reconfigure();
  }),
  weatherPos: segTabs($("weather-pos"), WEATHER_POSITIONS, () => state.weather_position, (v) => {
    state.weather_position = v;
    reconfigure();
  }),
  lang: segTabs($("lang"), LANGS, () => state.lang, (v) => {
    state.lang = v;
    dayKey = "";
    refreshAll();
  }),
  timefmt: segTabs($("timefmt"), TIMEFMTS, () => state.timefmt, (v) => {
    state.timefmt = v;
    dayKey = "";
    refreshAll();
  }),
  yamlKind: segTabs($("yaml-kind"), YAML_KINDS, () => state.yamlKind, (v) => {
    state.yamlKind = v;
    renderYaml();
  }),
  toggles: switches($("toggles")),
};

copyButton($("copy-top"), () => yamlText("kiosk"));
copyButton($("copy-yaml"), () => yamlText(state.yamlKind));
copyButton($("copy-repo"), () => "https://github.com/fabioscarparo/cielo-weather-card");

$("theme").addEventListener("click", () => {
  themePref = THEMES[(THEMES.indexOf(themePref) + 1) % THEMES.length];
  try {
    if (themePref === "system") localStorage.removeItem("cielo-demo-theme");
    else localStorage.setItem("cielo-demo-theme", themePref);
  } catch {
    /* private windows can refuse storage */
  }
  if (applyTheme(true)) refreshAll();
  else syncUrl();
});
darkQuery.addEventListener("change", () => {
  if (themePref === "system" && applyTheme(true)) refreshAll();
});

// The timeline

const ticks = $("timeTicks");
for (let h = 3; h < 24; h += 3) {
  const i = document.createElement("i");
  i.style.left = `${((h * 60) / 1439) * 100}%`;
  ticks.append(i);
}
const timeInput = $("time");
let tileFrame = 0;
timeInput.addEventListener("input", () => {
  stopPlay();
  setLocalTime(Number(timeInput.value));
  refreshMain();
  // Gallery tiles show the same instant; they follow once per frame at most.
  cancelAnimationFrame(tileFrame);
  tileFrame = requestAnimationFrame(refreshTiles);
});
// A focused range reacts to the wheel; dropping focus keeps the page scrolling instead.
timeInput.addEventListener("wheel", () => timeInput.blur(), { passive: true });
timeInput.addEventListener("pointerup", () => timeInput.blur());
timeInput.addEventListener("pointercancel", () => timeInput.blur());

$("live").addEventListener("click", () => {
  stopPlay();
  clock.offset = 0;
  refreshAll();
});

// Time-lapse: six simulated minutes every 100 ms, an hour a second.
let playTimer = null;
function setPlayIcon(playing) {
  for (const svg of $("play").querySelectorAll("svg")) svg.dataset.on = String((svg.dataset.icon === "pause") === playing);
  $("play").setAttribute("aria-pressed", String(playing));
  $("play").setAttribute("aria-label", playing ? "Pause the time-lapse" : "Play the day as a time-lapse");
}
function stopPlay() {
  if (!playTimer) return;
  clearInterval(playTimer);
  playTimer = null;
  setPlayIcon(false);
  refreshTiles();
  updateUI();
}
$("play").addEventListener("click", () => {
  if (playTimer) return stopPlay();
  setPlayIcon(true);
  let n = 0;
  // The tour slows the time-lapse to half an hour per second and moves on to the next weather
  // every 5 s, so each lap catches every condition at a different hour.
  const step = tour ? 3 : 6;
  playTimer = setInterval(() => {
    clock.offset += step * 60000;
    if (tour && n % 50 === 0) {
      state.cond = TOUR[(TOUR.indexOf(state.cond) + 1) % TOUR.length];
      refreshMain();
      updateUI();
    } else refreshMain();
    if (++n % 10 === 0) updateMeter();
  }, 100);
  updateUI();
});
setPlayIcon(false);
const tour = params.get("tour") === "1";
const TOUR = ["partlycloudy", "cloudy", "rainy", "pouring", "lightning-rainy", "hail", "snowy", "snowy-rainy", "fog", "sunny", "windy", "exceptional"];
if (tour) setTimeout(() => $("play").click(), 1500);

// Random sky: another city, another weather, and a time with some light most of the time.
const pick = (list) => list[Math.floor(Math.random() * list.length)];
$("random").addEventListener("click", () => {
  stopPlay();
  state.city = pick(Object.keys(CITIES).filter((c) => c !== state.city));
  state.cond = pick(CONDITIONS.map(([k]) => k).filter((k) => k !== state.cond && k !== "exceptional"));
  dayKey = "";
  paintDay();
  const golden = dayAlts.filter(([, a]) => a > -8 && a < 12);
  const day = dayAlts.filter(([, a]) => a >= 12);
  const night = dayAlts.filter(([, a]) => a <= -8);
  const r = Math.random();
  const pool = (r < 0.4 && golden.length ? golden : r < 0.8 && day.length ? day : night.length ? night : dayAlts).filter(
    ([m]) => m < 1440,
  );
  setLocalTime(pick(pool)[0] + Math.floor(Math.random() * 10));
  refreshAll();
});

// Settings sheet on phones and portrait tablets

const hero = $("top");
const panel = $("controls");
function syncInert() {
  panel.inert = !wide.matches && hero.dataset.sheet !== "open";
}
function setSheet(open) {
  if ((hero.dataset.sheet === "open") === open) return;
  const hadFocus = panel.contains(document.activeElement);
  hero.dataset.sheet = open ? "open" : "closed";
  $("open-controls").setAttribute("aria-expanded", String(open));
  syncInert();
  if (open) {
    requestAnimationFrame(() => segs.forEach((s) => s.update(false)));
    $("close-controls").focus({ preventScroll: true });
  } else if (hadFocus) {
    $("open-controls").focus({ preventScroll: true });
  }
}
$("open-controls").addEventListener("click", () => setSheet(hero.dataset.sheet !== "open"));
$("close-controls").addEventListener("click", () => setSheet(false));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && hero.dataset.sheet === "open") setSheet(false);
});
document.addEventListener("pointerdown", (e) => {
  if (hero.dataset.sheet !== "open") return;
  if (panel.contains(e.target) || $("open-controls").contains(e.target)) return;
  setSheet(false);
});
wide.addEventListener("change", () => {
  if (wide.matches) setSheet(false);
  syncInert();
  measurePull();
});
syncInert();

// Pulling the first view back while the page scrolls. The factor is the width of the text
// column over the width of the window, measured once per resize; on phones it is fixed, so
// the screen still steps back where the column is as wide as the window.

const below = $("below");
const timelines = CSS.supports("animation-timeline: scroll()");
let pull = 1;
let heroHeight = innerHeight;
function measurePull() {
  if (bare) return;
  if (wide.matches) {
    const cs = getComputedStyle(below);
    const column = below.offsetWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    pull = Math.min(1, column / innerWidth);
  } else {
    pull = 0.9;
  }
  heroHeight = hero.offsetHeight;
  root.style.setProperty("--pull", pull.toFixed(4));
  root.style.setProperty("--hero-h", `${heroHeight}px`);
  pullFrame();
}
let pullQueued = false;
function pullFrame() {
  pullQueued = false;
  if (timelines || bare) return;
  if (reduceMotion.matches) {
    hero.style.transform = below.style.transform = hero.style.borderRadius = hero.style.borderColor = "";
    return;
  }
  const p = Math.min(1, Math.max(0, scrollY / (innerHeight * 0.55)));
  const radius = parseFloat(getComputedStyle(hero).getPropertyValue("--r-pull")) || 16;
  hero.classList.add("js-pull");
  hero.style.transform = `scale(${1 - (1 - pull) * p})`;
  hero.style.borderRadius = `${radius * p}px`;
  hero.style.borderColor = p > 0.005 ? "var(--chrome-line)" : "transparent";
  below.style.transform = `translateY(${(pull - 1) * heroHeight * p}px)`;
}
addEventListener(
  "scroll",
  () => {
    if (hero.dataset.sheet === "open" && scrollY > 40) setSheet(false);
    if (!timelines && !pullQueued) {
      pullQueued = true;
      requestAnimationFrame(pullFrame);
    }
  },
  { passive: true },
);
addEventListener("resize", measurePull);
new ResizeObserver(measurePull).observe(below);

// Cards

let main;
let mainHass;
let dash;
let dashHass;
const tiles = [];
const hassOpts = () => ({ city: state.city, cond: state.cond, lang: state.lang, timefmt: state.timefmt });

function refreshMain() {
  if (!mainHass) return;
  mainHass.opts = hassOpts();
  mainHass.refresh();
  if (dashHass) {
    dashHass.opts = hassOpts();
    dashHass.refresh();
  }
  updateTime();
}
function refreshTiles() {
  for (const t of tiles) {
    t.hass.opts.cond = skyCond(t.city, t.cond);
    t.hass.opts.lang = state.lang;
    t.hass.opts.timefmt = state.timefmt;
    t.hass.refresh();
  }
}
function refreshAll() {
  refreshMain();
  refreshTiles();
  updateUI();
}
function reconfigure() {
  lastTier = null;
  main?.setConfig(heroConfig());
  dash?.setConfig(dashConfig());
  for (const t of tiles) t.card.setConfig(tileConfig());
  refreshAll();
}

// The card's kiosk layout fills the height it is given: the stage passes its own.
function sizeStage() {
  $("slot").style.setProperty("--cw-kiosk-height", `${$("stage").clientHeight}px`);
}

/** A clear sky is a clear night where the sun is down, and sunny where it is up. */
function skyCond(city, cond) {
  const c = CITIES[city];
  const up = sunAltitude(Date.now(), c.lat, c.lon) > -0.83;
  if (cond === "clear-night" && up) return "sunny";
  if (cond === "sunny" && !up) return "clear-night";
  return cond;
}

function buildGallery() {
  for (const [city, cond] of GALLERY) {
    const tile = document.createElement("div");
    tile.className = "tile";
    const card = document.createElement("cielo-weather-card");
    card.setConfig(tileConfig());
    const foot = document.createElement("div");
    foot.className = "tile-foot";
    const caption = document.createElement("span");
    const show = document.createElement("button");
    show.type = "button";
    show.className = "pillbtn ghost sm";
    show.textContent = "Show above";
    const t = { city, cond, card, caption, show };
    // The gallery shares one instant, so the screen takes the city and the weather as they are.
    show.addEventListener("click", () => {
      stopPlay();
      state.city = city;
      state.cond = t.hass.opts.cond;
      refreshAll();
      scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" });
    });
    foot.append(caption, show);
    tile.append(card, foot);
    $("gallery").appendChild(tile);
    t.hass = new DemoHass(card, { city, cond: skyCond(city, cond), lang: state.lang, timefmt: state.timefmt });
    tiles.push(t);
  }
}

// Labels, meter and URL

function updateTime() {
  paintDay();
  const city = CITIES[state.city];
  const minutes = localMinutes(state.city);
  const pct = (minutes / 1439) * 100;
  timeInput.value = minutes;
  $("timeFill").style.width = `${pct}%`;
  $("timeGrip").style.left = `max(5px, calc(${pct}% - 1px))`;
  const text = formatTime(minutes);
  $("timeOut").textContent = text;
  $("timeLabel").textContent = city.name;
  timeInput.setAttribute("aria-label", `Local time in ${city.name}`);
  timeInput.setAttribute("aria-valuetext", `${text} in ${city.name}`);
  $("timeNow").style.left = `${(localMinutes(state.city, realNow()) / 1439) * 100}%`;
  const live = isLive();
  $("dock").dataset.live = String(live);
  $("live").disabled = live;
  $("stage").style.setProperty("--sky", skyAt(sunAltitude(Date.now(), city.lat, city.lon)));
}

const TIER_LABEL = Object.fromEntries(QUALITIES);
let lastTier = null;
function updateMeter() {
  const city = CITIES[state.city];
  $("m-date").textContent = new Intl.DateTimeFormat(state.lang, {
    timeZone: city.tz,
    weekday: "short",
    day: "numeric",
    month: "long",
  }).format(new Date());
  $("m-sun").textContent = `${Math.round(sunAltitude(Date.now(), city.lat, city.lon))}°`;
  const liveTier = main?._renderer?.quality;
  if (liveTier) lastTier = liveTier;
  const tier = liveTier || lastTier || (main?._glFailed ? "Fallback" : null);
  $("m-tier").textContent = tier ? TIER_LABEL[tier] ?? tier : "Starting";
}

function updateUI() {
  $("clock-style-group").hidden = !state.show_clock;
  $("clock-size-group").hidden = !state.show_clock;
  for (const c of Object.values(controls)) c.update();
  $("qualityNote").textContent =
    (state.quality === "cinema" && !CINEMA_OK) || (state.quality === "epic" && !EPIC_OK)
      ? `This browser cannot run ${state.quality}, so the card draws the high tier.`
      : QUALITY_NOTES[state.quality];
  for (const t of tiles) {
    const cond = t.hass.opts.cond;
    const name = document.createElement("b");
    name.textContent = CITIES[t.city].name;
    t.caption.replaceChildren(name, ` · ${condName(cond)}`);
    const on = t.city === state.city && cond === state.cond;
    t.show.setAttribute("aria-pressed", String(on));
    t.show.textContent = on ? "On screen" : "Show above";
    t.show.setAttribute("aria-label", on ? `${CITIES[t.city].name} is on the screen above` : `Show ${CITIES[t.city].name}, ${condName(cond)}, on the screen above`);
  }
  updateTime();
  updateMeter();
  renderYaml();
  syncUrl();
}

function syncUrl() {
  const q = new URLSearchParams();
  for (const [key, value] of Object.entries(DEFAULTS)) if (state[key] !== value) q.set(key, state[key]);
  for (const [key] of TOGGLES) {
    if (key === "extra_entities" && state.weather_position === "top") continue;
    if (state[key] === OFF_BY_DEFAULT.has(key)) q.set(key, state[key] ? "1" : "0");
  }
  if (Math.abs(clock.offset) >= 60000 && !playTimer) {
    const m = localMinutes(state.city);
    q.set("time", `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`);
  }
  if (themePref !== "system") q.set("theme", themePref);
  for (const key of ["panel", "gallery"]) if (params.has(key)) q.set(key, params.get(key));
  const search = q.toString();
  history.replaceState(null, "", search ? `?${search}` : location.pathname);
}

// Live labels follow the clock while nothing plays, and the meter notices when the
// automatic tier steps down.
setInterval(() => {
  if (!playTimer) updateTime();
  updateMeter();
}, 5000);

// Loading screen

// The ring follows the real steps of a load (this script, the card bundle, the card, its
// first frame of sky), easing between them and creeping toward the next step while one is
// under way. Most of the wait is the GPU building the sky shaders before the first frame.
const LOADER_LEN = 2 * Math.PI * 32;
let loadShown = 0;
let loadTarget = 0;
let loadCeil = 0;
let loadRaf = 0;
let loadEnded = false;

function loadStep(target, ceil = target) {
  if (loadEnded) return;
  loadTarget = Math.max(loadTarget, target);
  loadCeil = Math.max(loadCeil, ceil, loadTarget);
  if (!loadRaf) loadRaf = requestAnimationFrame(loadTick);
}

function loadTick() {
  loadRaf = 0;
  if (reduceMotion.matches) loadShown = loadTarget;
  else if (loadShown < loadTarget) {
    // The last stretch runs faster: the sky is already drawn and only waits for the ring.
    const k = loadTarget === 100 ? 0.28 : 0.16;
    loadShown = Math.min(loadTarget, loadShown + Math.max(1, (loadTarget - loadShown) * k));
  }
  else loadShown += (loadCeil - loadShown) * 0.015;
  paintLoad(Math.floor(loadShown));
  if (loadShown >= 100) setTimeout(endLoad, reduceMotion.matches ? 0 : 160);
  else if (loadShown < loadCeil - 0.05) loadRaf = requestAnimationFrame(loadTick);
}

function paintLoad(p) {
  const arc = $("loaderArc");
  arc.style.strokeDashoffset = String(LOADER_LEN * (1 - p / 100));
  arc.style.opacity = p > 0 ? "1" : "0";
  $("loaderPct").textContent = p;
  $("loader").setAttribute("aria-valuenow", p);
}

function endLoad() {
  if (loadEnded) return;
  loadEnded = true;
  const el = $("loader");
  el.classList.add("done");
  setTimeout(() => (el.hidden = true), reduceMotion.matches ? 0 : 700);
}

function failLoad() {
  loadEnded = true;
  cancelAnimationFrame(loadRaf);
  $("loaderLabel").textContent = "Cielo could not load. Try reloading the page.";
}

// Resolves on the frame after the card has drawn its first sky, or has fallen back to a
// plain gradient without WebGL. Reads the card's internals, as the quality meter does.
function skyDrawn(card) {
  return new Promise((resolve) => {
    const check = () => requestAnimationFrame(card._sky || card._glFailed ? () => resolve() : check);
    check();
  });
}

loadStep(8, 15);

// Start

async function start() {
  loadStep(15, 60);
  customElements.define("home-assistant", class extends HTMLElement {});
  await import("../dist/cielo-weather-card.js");
  await customElements.whenDefined("cielo-weather-card");
  loadStep(70, 72);

  new ResizeObserver(sizeStage).observe($("stage"));
  new IntersectionObserver((entries) => {
    if (entries[entries.length - 1].isIntersecting) requestAnimationFrame(updateMeter);
  }).observe($("stage"));
  sizeStage();
  main = document.createElement("cielo-weather-card");
  main.setConfig(heroConfig());
  $("slot").appendChild(main);
  mainHass = new DemoHass(main, hassOpts());
  loadStep(80, 96);
  // A stage that starts off screen may never draw, so the loader also gives up after a while.
  Promise.race([skyDrawn(main), new Promise((resolve) => setTimeout(resolve, 15000))]).then(() => loadStep(100));

  if (!bare) {
    dash = document.createElement("cielo-weather-card");
    dash.setConfig(dashConfig());
    $("card-slot").appendChild(dash);
    dashHass = new DemoHass(dash, hassOpts());
    if (params.get("gallery") === "0") $("world").hidden = true;
    else buildGallery();
  }
  measurePull();
  updateUI();
}

updateUI();
start().catch((err) => {
  failLoad();
  throw err;
});

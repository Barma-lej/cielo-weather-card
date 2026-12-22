// Epic quality tier (beta).
// A volumetric engine renders the sky and a single cloud formation into a WebGL 2 canvas
// stacked under the card canvas. With EPIC defined (50-shader.js) the card shader skips the
// sky and terrain and composites only fog, haze, precipitation and lightning on top.
// The engine (vendor/epic-engine/, MIT) is inlined by build.mjs as EPIC_ENGINE.

// The engine's noise volume, baked once per browser origin and persisted in IndexedDB so
// page refreshes load in ~10 ms instead of re-baking on the CPU. Falls back cleanly to a
// worker (or main thread) whenever IndexedDB is unavailable.
const EPIC_DB = "cielo-epic-cache";
const EPIC_STORE = "volumes";
const EPIC_KEY = "cells-96-v1";
const EPIC_BYTES = 96 * 96 * 96 * 4;

function epicDbOpen() {
  return new Promise((resolve) => {
    try {
      if (typeof indexedDB === "undefined") return resolve(null);
      const req = indexedDB.open(EPIC_DB, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(EPIC_STORE)) req.result.createObjectStore(EPIC_STORE);
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
      req.onblocked = () => resolve(null);
    } catch (e) {
      resolve(null);
    }
  });
}

async function epicCacheRead() {
  const db = await epicDbOpen();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(EPIC_STORE, "readonly");
      const req = tx.objectStore(EPIC_STORE).get(EPIC_KEY);
      req.onsuccess = () => {
        const v = req.result;
        db.close();
        if (v instanceof Uint8Array && v.byteLength === EPIC_BYTES) resolve(v);
        else if (v instanceof ArrayBuffer && v.byteLength === EPIC_BYTES) resolve(new Uint8Array(v));
        else resolve(null);
      };
      req.onerror = () => {
        db.close();
        resolve(null);
      };
    } catch (e) {
      try {
        db.close();
      } catch (err) {
        /* Ignore close error. */
      }
      resolve(null);
    }
  });
}

async function epicCacheWrite(bytes) {
  const db = await epicDbOpen();
  if (!db) return;
  try {
    const tx = db.transaction(EPIC_STORE, "readwrite");
    tx.objectStore(EPIC_STORE).put(bytes, EPIC_KEY);
    tx.oncomplete = tx.onerror = tx.onabort = () => {
      try {
        db.close();
      } catch (err) {
        /* Ignore close error. */
      }
    };
  } catch (e) {
    try {
      db.close();
    } catch (err) {
      /* Ignore close error. */
    }
  }
}

let epicCellsPromise = null;
function epicCells() {
  if (epicCellsPromise) return epicCellsPromise;
  epicCellsPromise = (async () => {
    const cached = await epicCacheRead();
    if (cached) return cached;
    const baked = await new Promise((resolve) => {
      const bake = EPIC_ENGINE.bakeCells;
      const local = () => setTimeout(() => resolve(new Uint8Array(bake().buffer)), 0);
      let url = null;
      const release = (worker) => {
        worker.terminate();
        URL.revokeObjectURL(url);
      };
      try {
        const code = `const bake = ${bake};\nconst data = bake();\npostMessage(data, [data.buffer]);`;
        url = URL.createObjectURL(new Blob([code], { type: "text/javascript" }));
        const worker = new Worker(url);
        worker.onmessage = (e) => {
          release(worker);
          resolve(new Uint8Array(e.data.buffer));
        };
        worker.onerror = (e) => {
          e.preventDefault();
          release(worker);
          local();
        };
      } catch (e) {
        if (url) URL.revokeObjectURL(url);
        local();
      }
    });
    epicCacheWrite(baked);
    return baked;
  })();
  return epicCellsPromise;
}

// Formation and camera framing per weather condition:
//   eye      [distance from the formation center, eye height], km
//   pitch    view elevation, degrees; when omitted the card's own elevation band is used
//   fov      vertical field of view for pitched views, degrees (default 56)
//   erosion  breaks the layer into cells and gaps (default 1.38)
//   clear    no clouds: the formation is placed behind the camera, outside every ray
// Cloud decks are viewed from below with the camera pitched up, so the layer fills the frame.
const EPIC_LOOK = {
  sunny: { cloud: "cirrus", density: 0, eye: [-60, 0.2], clear: true },
  "clear-night": { cloud: "cirrus", density: 0, eye: [-60, 0.2], clear: true },
  partlycloudy: { cloud: "stratocumulus", density: 0.9, eye: [2, 0], pitch: 30 },
  cloudy: { cloud: "stratocumulus", density: 1.6, erosion: 0.5, eye: [2, 0], pitch: 30 },
  fog: { cloud: "sea", density: 1.1, eye: [2, 1.2], pitch: 8 },
  rainy: { cloud: "stratocumulus", density: 1.8, erosion: 0.6, seed: 5, eye: [2, 0], pitch: 25 },
  pouring: { cloud: "stratocumulus", density: 2.2, erosion: 0.4, seed: 5, eye: [2, 0], pitch: 25 },
  snowy: { cloud: "stratocumulus", density: 1.4, erosion: 0.7, seed: 11, eye: [2, 0], pitch: 28 },
  "snowy-rainy": { cloud: "stratocumulus", density: 1.7, erosion: 0.6, seed: 11, eye: [2, 0], pitch: 28 },
  hail: { cloud: "cumulonimbus", density: 1.5, seed: 23, eye: [11, 0], pitch: 22, fov: 64 },
  lightning: { cloud: "supercell", density: 1.3, eye: [9, 0], pitch: 22, fov: 64 },
  "lightning-rainy": { cloud: "supercell", density: 1.5, eye: [9, 0], pitch: 22, fov: 64 },
  windy: { cloud: "lenticular", density: 1, eye: [14, 0.3] },
  "windy-variant": { cloud: "lenticular", density: 1.1, eye: [14, 0.3] },
  exceptional: { cloud: "mammatus", density: 1.2, eye: [1, 0.3], pitch: 38, fov: 64 },
};
const EPIC_RGB = ["zenith", "horizon", "below", "direct", "sky", "bounce"];
const EPIC_DEG = 180 / Math.PI;

function epicMixLamp(out, a, b, t) {
  for (const k of EPIC_RGB) out[k] = [0, 1, 2].map((i) => lerp(a[k][i], b[k][i], t));
  out.mist = lerp(a.mist, b.mist, t);
  out.halo = lerp(a.halo, b.halo, t);
  return out;
}

// Engine tone-mapping curve. Applied to the lighting preset's horizon color so the card's
// fog and haze match the horizon the engine renders.
function epicFilm(x) {
  const v = (x * (1.32 * x + 0.159)) / (x * (1.32 * x + 0.95) + 0.224);
  return Math.pow(Math.max(v, 0), 0.48);
}

// Engine frame-rate cap. The card canvas (rain, snow, fog) still renders at 60 fps.
const EPIC_FPS = 30;
// Crossfade between formations, in seconds: unhurried for a live condition change, brisk
// while the forecast is browsed, so the sky keeps pace with the timeline.
const EPIC_FADE = 2.4;
const EPIC_FADE_BROWSE = 0.7;
// Target GPU time per engine frame, in ms. _measure() adjusts the render scale (fraction of
// CSS pixels, clamped to EPIC_SCALE) to stay close to it.
const EPIC_BUDGET = 8;
const EPIC_SCALE = [0.32, 0.6];

class EpicSky {
  constructor(hero, before) {
    this.canvas = document.createElement("canvas");
    this.canvas.className = "epic";
    this.canvas.setAttribute("aria-hidden", "true");
    hero.insertBefore(this.canvas, before);
    // The engine cannot rebuild its GPU state in place, so a lost context retires the layer:
    // onLost lets the card fall back at once and start a new layer on a fresh canvas.
    this.lost = false;
    this._onLost = () => {
      if (this.disposed || this.lost) return;
      this.lost = true;
      this.ready = false;
      this.onLost?.();
    };
    this.canvas.addEventListener("webglcontextlost", this._onLost);
    // Holds the last frame of the previous formation during a crossfade.
    this.fade = document.createElement("canvas");
    this.fade.className = "epic";
    this.fade.setAttribute("aria-hidden", "true");
    this.fade.style.opacity = "0";
    hero.insertBefore(this.fade, before);
    this.ready = false;
    this.failed = false;
    this.disposed = false;
    this.clock = 0;
    this.wait = 1;
    this.shift = [0, 0];
    this.windMs = null;
    this.morning = null;
    this.look = "";
    this.bake = [0, 30];
    this.scale = 0.45;
    this.css = [1, 1];
    this.gpu = 0;
    this.samples = 0;
    this.query = null;
    this.hz = [0.5, 0.6, 0.7];
    this._morningAt = 0;
    this._morningTarget = 1;
    Promise.resolve(EPIC_ENGINE)
      .then(async (m) => {
        if (this.disposed) return;
        this.started = true;
        const r = await m.createCloudRenderer(this.canvas, { glsl: m.glsl, cells: epicCells() });
        if (this.disposed || this.lost) {
          r.dispose();
          return;
        }
        this.m = m;
        this.r = r;
        this.gl = this.canvas.getContext("webgl2");
        this.timer = this.gl?.getExtension("EXT_disjoint_timer_query_webgl2") || null;
        m.lighting.cielo = epicMixLamp({ name: "Cielo", bearing: 0, elevation: 30 }, m.lighting.alpine, m.lighting.alpine, 0);
        this.low = epicMixLamp({}, m.lighting.dawn, m.lighting.dawn, 0);
        this.ready = true;
        this.onReady?.();
      })
      .catch((e) => {
        if (this.disposed || this.lost) return;
        console.warn("Cielo: the epic sky is not available here", e);
        this.failed = true;
        this.onFail?.();
      });
  }

  // Renders below CSS resolution, capped at 300k pixels. The engine's jittered temporal
  // accumulation recovers most of the detail.
  resize(cssW, cssH) {
    this.css = [cssW, cssH];
    let w = cssW * this.scale;
    let h = cssH * this.scale;
    const cap = 300000;
    if (w * h > cap) {
      const k = Math.sqrt(cap / (w * h));
      w *= k;
      h *= k;
    }
    w = Math.max(1, Math.round(w));
    h = Math.max(1, Math.round(h));
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
      this.wait = 1;
      return true;
    }
    return false;
  }

  // Interpolates the lighting preset from the sun altitude (moon, dawn or dusk, golden hour,
  // daylight), then blends toward silver under heavy cover and toward storm as the sky
  // darkens. Dawn and dusk use different presets; the morning factor is eased so the switch
  // at solar noon is seamless.
  _lamp(s, o, dt) {
    const L = this.m.lighting;
    const alt = Math.asin(clamp(s.sunDir[1], -1, 1)) * EPIC_DEG;
    if (Math.abs(o.t - this._morningAt) > 60000) {
      this._morningAt = o.t;
      this._morningTarget = sunPosition(o.t + 600000, o.lat, o.lon).alt > sunPosition(o.t, o.lat, o.lon).alt ? 1 : 0;
    }
    this.morning = this.morning == null ? this._morningTarget : lerp(this.morning, this._morningTarget, 1 - Math.exp(-dt * 1.2));
    const mf = this.morning;
    epicMixLamp(this.low, L.ember, L.dawn, mf);
    const stops = [[-9, L.moon], [lerp(-1.5, -2, mf), this.low], [lerp(7, 8, mf), L.gold], [26, L.alpine]];
    const out = L.cielo;
    if (alt <= stops[0][0]) epicMixLamp(out, stops[0][1], stops[0][1], 0);
    else if (alt >= stops[3][0]) epicMixLamp(out, stops[3][1], stops[3][1], 0);
    else {
      for (let i = 0; i < 3; i++) {
        const [a0, k0] = stops[i];
        const [a1, k1] = stops[i + 1];
        if (alt >= a0 && alt <= a1) {
          epicMixLamp(out, k0, k1, smooth(a0, a1, alt));
          break;
        }
      }
    }
    const day = smooth(-4, 4, alt);
    const grey = 0.55 * smooth(0.7, 0.97, s.cover) * day;
    if (grey > 0) epicMixLamp(out, out, L.silver, grey);
    const storm = clamp(s.dark * 1.2, 0, 1) * day;
    if (storm > 0) epicMixLamp(out, out, L.storm, storm);
    this.hz = out.horizon.map((c) => Math.pow(epicFilm(c), 2.2));
    return alt;
  }

  // Snapshots an external canvas (such as the high-tier fallback) into the fade layer
  // so the initial handoff into epic dissolves smoothly instead of popping.
  dissolveFrom(src, duration) {
    if (!src || !src.width || !src.height) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const f = this.fade;
    if (f.width !== src.width || f.height !== src.height) {
      f.width = src.width;
      f.height = src.height;
    }
    const g = f.getContext("2d");
    g.globalAlpha = 1;
    g.clearRect(0, 0, f.width, f.height);
    g.drawImage(src, 0, 0);
    f.style.transition = "none";
    f.style.opacity = "1";
    void f.offsetWidth;
    f.style.transition = `opacity ${duration}s cubic-bezier(.45, 0, .55, 1)`;
    f.style.opacity = "0";
  }

  // Snapshots the current frame into the fade canvas and fades it out over `duration` seconds.
  // A crossfade still in progress is composited into the snapshot, so back-to-back changes do
  // not pop.
  _dissolve(duration) {
    const f = this.fade;
    const shown = parseFloat(getComputedStyle(f).opacity) || 0;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const old = shown > 0.01 && f.width === w && f.height === h ? f.getContext("2d").getImageData(0, 0, w, h) : null;
    if (f.width !== w || f.height !== h) {
      f.width = w;
      f.height = h;
    }
    const g = f.getContext("2d");
    g.globalAlpha = 1;
    g.drawImage(this.canvas, 0, 0);
    if (old) {
      const t = document.createElement("canvas");
      t.width = w;
      t.height = h;
      t.getContext("2d").putImageData(old, 0, 0);
      g.globalAlpha = shown;
      g.drawImage(t, 0, 0);
    }
    f.style.transition = "none";
    f.style.opacity = "1";
    void f.offsetWidth;
    f.style.transition = `opacity ${duration}s cubic-bezier(.45, 0, .55, 1)`;
    f.style.opacity = "0";
  }

  // Reads the pending GPU timer query and keeps a moving average of the engine frame time,
  // discarding disjoint results and spikes above 2.5x the average. Every 24 samples it
  // rescales the render resolution toward EPIC_BUDGET.
  _measure() {
    const gl = this.gl;
    const T = this.timer;
    if (!T || !this.query) return;
    if (!gl.getQueryParameter(this.query, gl.QUERY_RESULT_AVAILABLE)) return;
    const ms = gl.getQueryParameter(this.query, gl.QUERY_RESULT) / 1e6;
    const disjoint = gl.getParameter(T.GPU_DISJOINT_EXT);
    gl.deleteQuery(this.query);
    this.query = null;
    if (disjoint || !(ms > 0)) return;
    if (this.gpu && ms > this.gpu * 2.5) return;
    this.gpu = this.gpu ? this.gpu * 0.85 + ms * 0.15 : ms;
    if (++this.samples < 24) return;
    this.samples = 0;
    const want = clamp(this.scale * Math.sqrt(EPIC_BUDGET / this.gpu), EPIC_SCALE[0], EPIC_SCALE[1]);
    if (Math.abs(want / this.scale - 1) < 0.12) return;
    this.scale = want;
    this.gpu = 0;
    this.resize(this.css[0], this.css[1]);
  }

  draw(s, v, o, dt, snap) {
    if (!this.ready || !o) return;
    this._measure();
    const look = EPIC_LOOK[o.cond] || EPIC_LOOK.partlycloudy;
    const lookId = JSON.stringify(look);
    const alt = this._lamp(s, o, dt);

    // Wind speed is eased to absorb sensor updates. Formations evolve faster than real time
    // and decks are advected along the wind direction, so motion is visible at card scale.
    const ms = o.windMs || 0;
    this.windMs = this.windMs == null || snap ? ms : lerp(this.windMs, ms, 1 - Math.exp(-dt * 0.4));
    const wind = Math.min(this.windMs, 25);
    this.clock += dt * (1.5 + wind * 0.3);
    const kms = (0.02 + wind * 0.006) * dt;
    this.shift = [(this.shift[0] + s.windDir[0] * kms) % 20000, (this.shift[1] + s.windDir[1] * kms) % 20000];

    this.wait += dt;
    const changed = lookId !== this.look;
    if (!snap && !changed && this.wait < 1 / EPIC_FPS - 0.002) return;
    this.wait = 0;
    if (changed) {
      if (this.look && !snap) this._dissolve(o.browsing ? EPIC_FADE_BROWSE : EPIC_FADE);
      this.look = lookId;
      this.shift = [0, 0];
    }

    // Below -6 degrees of sun altitude the moon, when up, becomes the light source. Direct
    // light is zero at the handover, so the source switch is seamless.
    const moonY = s.moonDir[1];
    const lunar = alt < -6 && moonY > 0.02;
    const dir = lunar ? s.moonDir : s.sunDir;
    const light = lunar ? smooth(0, 2.5, -6 - alt) * smooth(0.02, 0.12, moonY) : smooth(-6, -3.5, alt);
    const bearing = Math.atan2(dir[0], dir[2]) * EPIC_DEG;
    const elevation = clamp(Math.asin(clamp(dir[1], -1, 1)) * EPIC_DEG, -35, 89);
    // The light volume is baked for the light direction quantized to 1.5 degrees, and frozen
    // while direct light is off, to limit rebuilds. The camera pass uses the exact direction.
    if (light > 0.001) this.bake = [Math.round(bearing / 1.5) * 1.5, Math.round(elevation / 1.5) * 1.5];

    // Uses the card's panoramic projection, so the sun and moon match the other quality tiers
    // in position and motion. Unpitched looks reuse the card's elevation band; pitched looks
    // center the band on look.pitch.
    const [dist, eye] = look.eye;
    let band = [v.hMin, v.hMax];
    if (look.pitch != null) {
      const half = (look.fov || 56) / 2;
      band = [Math.tan((look.pitch - half) / EPIC_DEG), Math.tan((look.pitch + half) / EPIC_DEG)];
    }
    const r3 = (x) => Math.round(x * 1000) / 1000;
    const camera = { position: [0, eye, -dist], yaw: 0, pitch: 0, fov: 56, panorama: r3(v.hfov), band: band.map(r3) };
    const deck = look.cloud === "stratocumulus" || look.cloud === "sea";
    const state = {
      cloud: look.cloud,
      seed: look.seed || 18,
      density: look.density,
      erosion: look.erosion || 1.38,
      lighting: "cielo",
      bearing,
      elevation,
      bakeBearing: this.bake[0],
      bakeElevation: this.bake[1],
      light,
      lunar: lunar ? 1 : 0,
      wind: 1,
      // Decks shear at a constant rate; towers lean with the lateral wind component.
      shear: deck ? 0.3 : clamp(s.windDir[0] * (0.25 + wind * 0.05), -2, 2),
      haze: 1 + 1.6 * s.fog + 0.6 * s.haze,
      rays: 1 + 0.6 * s.sunset,
      exposure: 0,
      windShift: this.shift,
      streaks: look.clear ? 0 : 1,
    };
    if (snap) {
      this.r.still(state, camera, this.clock, 6);
      return;
    }
    const T = this.timer;
    const timed = T && !this.query && !changed;
    if (timed) {
      this.query = this.gl.createQuery();
      this.gl.beginQuery(T.TIME_ELAPSED_EXT, this.query);
    }
    this.r.draw(state, camera, this.clock, { quality: 1 });
    if (timed) this.gl.endQuery(T.TIME_ELAPSED_EXT);
  }

  dispose() {
    this.disposed = true;
    this.ready = false;
    this.canvas.removeEventListener("webglcontextlost", this._onLost);
    if (this.query) this.gl?.deleteQuery(this.query);
    this.query = null;
    this.r?.dispose();
    this.r = null;
    // Free the GPU memory now: a dropped canvas keeps its context until garbage collection,
    // and browsers cap how many can be alive at once.
    if (this.started) this.canvas.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext();
    this.canvas.remove();
    this.fade.remove();
  }
}

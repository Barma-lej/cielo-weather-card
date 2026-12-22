// Deterministic weather simulation and mock `hass` adapter shared by the interactive
// demo and README capture scripts. Excluded from the production bundle.

// Virtual clock override
// Shifts Date.now() by clock.offset ms so cards can preview any time of day.
const realNow = Date.now.bind(Date);
export const clock = { offset: 0 };
Date.now = () => realNow() + clock.offset;

// Preset cities and weather scenarios

export const CITIES = {
  rome: { name: "Rome", lat: 41.9, lon: 12.5, tz: "Europe/Rome", base: 11, amp: 4.5, wind: 9, bearing: 220 },
  oslo: { name: "Oslo", lat: 59.91, lon: 10.75, tz: "Europe/Oslo", base: -3, amp: 2, wind: 12, bearing: 200 },
  london: { name: "London", lat: 51.5, lon: -0.12, tz: "Europe/London", base: 8, amp: 2.5, wind: 18, bearing: 250 },
  newyork: { name: "New York", lat: 40.71, lon: -74.0, tz: "America/New_York", base: 3, amp: 4, wind: 15, bearing: 300 },
  tokyo: { name: "Tokyo", lat: 35.68, lon: 139.69, tz: "Asia/Tokyo", base: 9, amp: 4, wind: 8, bearing: 330 },
  sydney: { name: "Sydney", lat: -33.87, lon: 151.21, tz: "Australia/Sydney", base: 24, amp: 4, wind: 14, bearing: 60 },
  reykjavik: { name: "Reykjavik", lat: 64.15, lon: -21.94, tz: "Atlantic/Reykjavik", base: 0, amp: 1.5, wind: 22, bearing: 90 },
  singapore: { name: "Singapore", lat: 1.35, lon: 103.82, tz: "Asia/Singapore", base: 29, amp: 3, wind: 7, bearing: 30 },
  svalbard: { name: "Longyearbyen", lat: 78.22, lon: 15.65, tz: "Arctic/Longyearbyen", base: -9, amp: 1, wind: 16, bearing: 120 },
};

export const CONDITIONS = [
  ["mixed", "Changing skies"],
  ["sunny", "Sunny"],
  ["partlycloudy", "Partly cloudy"],
  ["cloudy", "Cloudy"],
  ["windy", "Windy"],
  ["windy-variant", "Windy & cloudy"],
  ["fog", "Fog"],
  ["rainy", "Rain"],
  ["pouring", "Heavy rain"],
  ["lightning", "Thunderstorm"],
  ["lightning-rainy", "Storm & rain"],
  ["snowy", "Snow"],
  ["snowy-rainy", "Rain & snow"],
  ["hail", "Hail"],
  ["exceptional", "Exceptional"],
];

// Hourly transition schedule (offset in hours) for the "mixed" scenario.
const MIX = [
  [0, "partlycloudy"],
  [3, "cloudy"],
  [5, "rainy"],
  [8, "lightning-rainy"],
  [10, "pouring"],
  [12, "rainy"],
  [14, "cloudy"],
  [17, "partlycloudy"],
  [22, "sunny"],
  [36, "partlycloudy"],
  [44, "fog"],
  [50, "cloudy"],
  [58, "snowy-rainy"],
  [62, "snowy"],
  [74, "cloudy"],
  [84, "partlycloudy"],
];
const MIX_DAYS = ["rainy", "sunny", "fog", "snowy", "partlycloudy", "lightning-rainy", "sunny", "windy"];

const LOOK = {
  sunny: { cloud: 5, prob: 0, precip: 0, hum: 0 },
  "clear-night": { cloud: 5, prob: 0, precip: 0, hum: 0 },
  partlycloudy: { cloud: 45, prob: 5, precip: 0, hum: 5 },
  cloudy: { cloud: 90, prob: 15, precip: 0, hum: 12 },
  windy: { cloud: 25, prob: 0, precip: 0, hum: -10, wind: 30 },
  "windy-variant": { cloud: 65, prob: 10, precip: 0, hum: 0, wind: 30 },
  fog: { cloud: 80, prob: 10, precip: 0, hum: 35 },
  rainy: { cloud: 95, prob: 70, precip: 0.9, hum: 28 },
  pouring: { cloud: 100, prob: 95, precip: 4.5, hum: 32 },
  lightning: { cloud: 92, prob: 45, precip: 0.3, hum: 20, wind: 10 },
  "lightning-rainy": { cloud: 100, prob: 85, precip: 3, hum: 30, wind: 15 },
  snowy: { cloud: 95, prob: 75, precip: 0.7, hum: 25 },
  "snowy-rainy": { cloud: 95, prob: 70, precip: 1.2, hum: 28 },
  hail: { cloud: 96, prob: 60, precip: 2, hum: 22, wind: 12 },
  exceptional: { cloud: 70, prob: 10, precip: 0, hum: -20, wind: 20 },
};

const RAD = Math.PI / 180;
function sunAltDeg(t, lat, lon) {
  const d = new Date(t);
  const day = (t - Date.UTC(d.getUTCFullYear(), 0, 0)) / 86400000;
  const decl = -23.44 * Math.cos((2 * Math.PI * (day + 10)) / 365) * RAD;
  const utcH = d.getUTCHours() + d.getUTCMinutes() / 60;
  const H = (utcH + lon / 15 - 12) * 15 * RAD;
  const p = lat * RAD;
  return Math.asin(Math.sin(p) * Math.sin(decl) + Math.cos(p) * Math.cos(decl) * Math.cos(H)) / RAD;
}

const partsCache = new Map();
export function localParts(t, tz) {
  let f = partsCache.get(tz);
  if (!f) {
    f = new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
    partsCache.set(tz, f);
  }
  const p = {};
  for (const x of f.formatToParts(new Date(t))) p[x.type] = x.value;
  return { key: `${p.year}-${p.month}-${p.day}`, hour: Number(p.hour) % 24, minute: Number(p.minute) };
}

function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let x = Math.imul(a ^ (a >>> 15), a | 1);
    x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

function condAt(scenario, i) {
  if (scenario !== "mixed") return scenario;
  let c = MIX[0][1];
  for (const [h, name] of MIX) if (i >= h) c = name;
  return c;
}

const nightly = (cond, alt) => (alt < -0.8 && cond === "sunny" ? "clear-night" : cond);

export function simulate(city, scenario, now) {
  const rnd = seeded(Math.floor(now / 3600000) + city.lat * 100);
  const start = Math.floor(now / 3600000) * 3600000;
  const todayKey = localParts(now, city.tz).key;
  const dayKeys = [];
  const hourly = [];
  for (let i = 0; i < 96; i++) {
    const t = start + i * 3600000;
    const lp = localParts(t, city.tz);
    if (!dayKeys.includes(lp.key)) dayKeys.push(lp.key);
    const dayIdx = dayKeys.indexOf(lp.key);
    const alt = sunAltDeg(t, city.lat, city.lon);
    const cond = nightly(condAt(scenario, i), alt);
    const look = LOOK[cond] || LOOK.cloudy;
    const wet = look.precip > 0;
    const trend = [0, 1.5, -1, -3, 0.5, 2, 1, -0.5][dayIdx] || 0;
    const temp = city.base + trend + city.amp * Math.sin(((lp.hour + lp.minute / 60 - 9) / 24) * 2 * Math.PI) - (wet ? 1.5 : 0) + (rnd() - 0.5) * 0.6;
    const wind = Math.max(0, city.wind + (look.wind || 0) + (rnd() - 0.5) * 6);
    hourly.push({
      datetime: new Date(t).toISOString(),
      condition: cond,
      temperature: Math.round(temp * 10) / 10,
      apparent_temperature: Math.round((temp - wind / 12) * 10) / 10,
      precipitation: wet ? Math.round(look.precip * (0.6 + rnd() * 0.8) * 10) / 10 : 0,
      precipitation_probability: Math.min(100, Math.max(0, Math.round(look.prob + (rnd() - 0.5) * 16))),
      cloud_coverage: Math.min(100, Math.max(0, Math.round(look.cloud + (rnd() - 0.5) * 10))),
      wind_speed: Math.round(wind),
      wind_gust_speed: Math.round(wind * 1.6),
      wind_bearing: Math.round((city.bearing + (rnd() - 0.5) * 40 + 360) % 360),
      humidity: Math.min(100, Math.max(15, Math.round(62 + look.hum + (rnd() - 0.5) * 8))),
      uv_index: Math.max(0, Math.round(Math.max(0, Math.sin(alt * RAD)) * 9 * (1 - look.cloud / 130))),
      pressure: Math.round(1016 - (wet ? 9 : 0) + (rnd() - 0.5) * 4),
      dew_point: Math.round((temp - 4 - (wet ? -2 : 2)) * 10) / 10,
    });
  }
  const daily = [];
  for (let d = 0; d < 8; d++) {
    const key = d < dayKeys.length ? dayKeys[d] : null;
    const hrs = key ? hourly.filter((h) => localParts(Date.parse(h.datetime), city.tz).key === key) : [];
    const noonish = hrs.find((h) => localParts(Date.parse(h.datetime), city.tz).hour === 13) || hrs[Math.floor(hrs.length / 2)];
    const cond = scenario === "mixed" ? (noonish && d < 3 ? noonish.condition.replace("clear-night", "sunny") : MIX_DAYS[d]) : scenario;
    const look = LOOK[cond] || LOOK.cloudy;
    const trend = [0, 1.5, -1, -3, 0.5, 2, 1, -0.5][d] || 0;
    const temps = hrs.map((h) => h.temperature);
    const hi = hrs.length >= 12 ? Math.max(...temps) : city.base + trend + city.amp - (look.precip ? 1.5 : 0);
    const lo = hrs.length >= 12 ? Math.min(...temps) : city.base + trend - city.amp - (look.precip ? 1 : 0);
    const t = start + d * 86400000;
    daily.push({
      datetime: new Date(t).toISOString(),
      condition: cond,
      temperature: Math.round(hi * 10) / 10,
      templow: Math.round(lo * 10) / 10,
      precipitation: Math.round(look.precip * 6 * 10) / 10,
      precipitation_probability: look.prob,
      wind_speed: Math.round(city.wind + (look.wind || 0)),
      wind_bearing: city.bearing,
      humidity: Math.round(62 + look.hum),
      uv_index: Math.round(4 * (1 - look.cloud / 130)),
    });
  }
  const h0 = hourly[0];
  const state = {
    entity_id: "weather.demo",
    state: h0.condition,
    attributes: {
      temperature: Math.round(h0.temperature),
      apparent_temperature: Math.round(h0.apparent_temperature),
      dew_point: h0.dew_point,
      humidity: h0.humidity,
      pressure: h0.pressure,
      wind_speed: h0.wind_speed,
      wind_gust_speed: h0.wind_gust_speed,
      wind_bearing: h0.wind_bearing,
      cloud_coverage: h0.cloud_coverage,
      uv_index: h0.uv_index,
      visibility: h0.condition === "fog" ? 0.4 : 14,
      temperature_unit: "°C",
      pressure_unit: "hPa",
      wind_speed_unit: "km/h",
      visibility_unit: "km",
      precipitation_unit: "mm",
      supported_features: 3,
      friendly_name: city.name,
      attribution: "Simulated weather data",
    },
    last_changed: new Date(now).toISOString(),
    last_updated: new Date(now).toISOString(),
    context: { id: "demo" },
  };
  return { state, hourly, daily, todayKey };
}

// Per-card mock Home Assistant connection and state provider

export class DemoHass {
  constructor(card, opts) {
    this.card = card;
    this.opts = opts;
    this.subs = new Set();
    this.refresh();
  }

  refresh() {
    const o = this.opts;
    const city = CITIES[o.city];
    this.sim = simulate(city, o.cond, Date.now());
    const lang = o.lang;
    const connection = {
      subscribeMessage: async (cb, msg) => {
        const sub = { cb, msg };
        this.subs.add(sub);
        setTimeout(() => cb({ type: msg.forecast_type, forecast: this.sim[msg.forecast_type] || [] }), 30);
        return async () => this.subs.delete(sub);
      },
    };
    this.connection ||= connection;
    const extraStates = {
      "sensor.living_room_temperature": {
        entity_id: "sensor.living_room_temperature",
        state: "21.4",
        attributes: { friendly_name: "Living room", unit_of_measurement: "°C", icon: "mdi:home-thermometer-outline" },
      },
      "sensor.home_battery": {
        entity_id: "sensor.home_battery",
        state: "84",
        attributes: { friendly_name: "Battery", unit_of_measurement: "%", icon: "mdi:battery-80" },
      },
      "alarm_control_panel.home": {
        entity_id: "alarm_control_panel.home",
        state: "Armed home",
        attributes: { friendly_name: "Alarm", icon: "mdi:shield-home" },
      },
    };
    this.card.hass = {
      states: { "weather.demo": this.sim.state, ...extraStates },
      entities: {},
      devices: {},
      areas: {},
      language: lang,
      locale: { language: lang, number_format: "language", time_format: o.timefmt || "language", time_zone: "server" },
      themes: { darkMode: o.dark ?? document.documentElement.dataset.theme === "dark" },
      formatEntityState: (so, state) => {
        if (!so || so.entity_id === "weather.demo") return state;
        const unit = so.attributes?.unit_of_measurement;
        const n = Number(so.state);
        if (Number.isFinite(n) && so.state !== "") {
          const digits = so.state.includes(".") ? 1 : 0;
          const formatted = new Intl.NumberFormat(lang, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(n);
          return unit === "%" ? `${formatted}%` : unit ? `${formatted} ${unit}` : formatted;
        }
        return so.state;
      },
      config: {
        latitude: city.lat,
        longitude: city.lon,
        time_zone: city.tz,
        location_name: city.name,
        unit_system: { temperature: "°C", wind_speed: "km/h", pressure: "hPa", length: "km" },
        version: "2026.12.0",
      },
      user: { name: "Demo", is_admin: true },
      connection: this.connection,
      callService: async () => {},
    };
    for (const s of this.subs) s.cb({ type: s.msg.forecast_type, forecast: this.sim[s.msg.forecast_type] || [] });
  }
}

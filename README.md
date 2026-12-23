<p align="center">
  <img alt="Cielo Weather Card" src="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/banner.jpg" width="100%">
</p>

<h1 align="center">Cielo Weather Card</h1>

<p align="center">
  <strong>A living sky for Home Assistant,<br>
  with interactive hourly and daily forecasts.</strong>
</p>

<p align="center">
  <a href="https://github.com/fabioscarparo/cielo-weather-card/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/fabioscarparo/cielo-weather-card?label=Release&color=3A72C3"></a>
  <a href="https://my.home-assistant.io/redirect/hacs_repository/?owner=fabioscarparo&repository=cielo-weather-card&category=plugin"><img alt="HACS Custom" src="https://img.shields.io/badge/HACS-Custom-41BDF5?logo=homeassistantcommunitystore&logoColor=fff"></a>
  <a href="https://www.home-assistant.io/"><img alt="Home Assistant 2024.1+" src="https://img.shields.io/badge/Home_Assistant-2024.1%2B-18BCF2?logo=homeassistant&logoColor=fff"></a>
  <a href="https://developer.mozilla.org/docs/Web/API/WebGL_API"><img alt="WebGL" src="https://img.shields.io/badge/WebGL-990000?logo=webgl&logoColor=fff"></a>
  <a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/License-MIT-333"></a>
  <a href="https://paypal.me/FlareZephyr"><img alt="Buy me a coffee" src="https://img.shields.io/badge/Buy_me_a_coffee-PayPal-0070BA?logo=paypal&logoColor=fff"></a>
</p>

<p align="center">
  <a href="https://cielo.fscarparo.com/"><strong>Try the live demo</strong></a> with simulated skies across nine cities, five render tiers, and every weather condition.
</p>

<p align="center">
  <a href="#installation">Installation</a> &middot;
  <a href="#showcase">Showcase</a> &middot;
  <a href="#wall-panel-mode">Wall panel</a> &middot;
  <a href="#quality-tiers--epic-sky">Quality &amp; Epic</a> &middot;
  <a href="#configuration">Configuration</a> &middot;
  <a href="#performance--architecture">Performance</a> &middot;
  <a href="#development">Development</a> &middot;
  <a href="#feedback--support">Support</a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/scrub-dark.webp">
    <img alt="Scrubbing along the hourly forecast in Rome transitions the live sky from sunset through rain and thunderstorms to sunrise and a clear morning, before gliding back to the present moment" src="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/scrub-light.webp" width="440">
  </picture>
</p>

Cielo renders a real-time atmospheric sky driven directly by your Home Assistant `weather` entity. Volumetric clouds catch the shifting light of the sun and moon over a layered landscape, while stars, lunar phases, rain, snow, hail, fog, and lightning mirror conditions outside. Solar and lunar paths follow your local coordinates, and clouds drift with the reported wind speed and direction.

Below the horizon sit frosted weather metrics, a smooth temperature curve, and a multi-day outlook. Scrub along the timeline or tap any upcoming day to watch the entire scene shift to that moment.

### Highlights

- **Works with any weather integration**: Met.no, OpenWeatherMap, AccuWeather, Pirate Weather, Open-Meteo, and legacy forecast providers (hourly, daily, and twice-daily streams).
- **Local sensor overrides**: plug in your own outdoor temperature, humidity, pressure, wind, or UV sensors under `sensors:` with automatic unit conversion and fallback.
- **Dashboard and wall panel layouts**: fits Sections and Masonry grids cleanly, or fills a mounted tablet with `layout: kiosk`, four clock styles, a frosted forecast deck, and up to six `extra_entities` over the sky.
- **Scalable rendering**: runs smoothly from older wall tablets (`low` or static frames) up to WebGL 2 volumetric clouds (`cinema`) and the dedicated `epic` cloud engine.
- **Native Home Assistant integration**: respects light and dark themes, measurement units, number formatting, 12/24-hour clocks, time zones, RTL layouts, keyboard navigation, and screen readers.
- **Visual editor and 18 languages built in**: English, Italiano, Deutsch, Français, Español, Português, Čeština, Norsk, Magyar, Polski, Nederlands, Dansk, Svenska, Български, ไทย, עברית, Ελληνικά, and Русский.

---

## Installation

### Via HACS (recommended)

[![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=fabioscarparo&repository=cielo-weather-card&category=plugin)

1. Click the badge above, or open **HACS**, select **Custom repositories** from the top-right menu, and add `https://github.com/fabioscarparo/cielo-weather-card` with category **Dashboard**.
2. Download **Cielo Weather Card** and reload your browser.
3. Add **Cielo Weather Card** from the visual dashboard card picker, or paste the minimal YAML:

```yaml
type: custom:cielo-weather-card
entity: weather.home
```

<details>
<summary><strong>Manual installation (without HACS)</strong></summary>

[![Open your Home Assistant instance and show your dashboard resources.](https://my.home-assistant.io/badges/lovelace_resources.svg)](https://my.home-assistant.io/redirect/lovelace_resources/)

1. Download `cielo-weather-card.js` from the [latest release](https://github.com/fabioscarparo/cielo-weather-card/releases/latest) (or copy `dist/cielo-weather-card.js`) into `config/www/`.
2. Click the badge above, or go to **Settings → Dashboards → Resources** (top-right menu) and add `/local/cielo-weather-card.js` as a **JavaScript module**.
3. Reload your browser.

</details>

---

## Showcase

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/wall-dark.svg">
  <img alt="Cielo Weather Card across nine global scenes: sunset in Rome, snowfall in Oslo, a partly cloudy night in Tokyo, a nighttime storm in Singapore, rain in London, midday winter light in Reykjavik, summer noon in Sydney, an evening thunderstorm in New York, and polar night in Longyearbyen" src="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/wall-light.svg">
</picture>

> Previews above are rendered by Cielo in `cinema` mode. The default `auto` tier uses lighter clouds so every device stays smooth; see [Quality tiers & Epic sky](#quality-tiers--epic-sky).

### Weather in motion

Clouds drift or race with the wind, rain and snow sweep across the horizon, and lightning flickers inside storm clouds in real time.

<table>
  <tr>
    <td align="center" width="33%"><img alt="Broken clouds glowing pink and gold above the hills of Rome at golden hour" src="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/sky-sunset.webp"><br><sub>Golden hour in Rome</sub></td>
    <td align="center" width="33%"><img alt="Lightning flashing twice through dark storm clouds and heavy rain over New York in the evening" src="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/sky-storm.webp"><br><sub>Evening storm in New York</sub></td>
    <td align="center" width="33%"><img alt="Steady rain falling from a grey morning overcast in London" src="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/sky-rain.webp"><br><sub>Morning rain in London</sub></td>
  </tr>
  <tr>
    <td align="center"><img alt="Snowflakes drifting through the low winter light of an Oslo afternoon" src="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/sky-snow.webp"><br><sub>Snowfall in Oslo</sub></td>
    <td align="center"><img alt="Clouds racing on a gale beneath the low winter sun of a Reykjavik noon" src="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/sky-wind.webp"><br><sub>Windy noon in Reykjavik</sub></td>
    <td align="center"><img alt="Stars twinkling around a half moon above the dark hills of Longyearbyen during the polar night" src="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/sky-night.webp"><br><sub>Polar night in Longyearbyen</sub></td>
  </tr>
</table>

---

## Wall panel mode

Set `layout: kiosk` to turn Cielo into a full-screen ambient display for mounted tablets. The sky fills the screen behind a large clock and date while the forecast rests on a frosted glass sheet along the bottom. Landscape views place the hourly curve and daily outlook side by side; portrait views lift the clock toward the top like a lock screen.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/kiosk-scrub-dark.webp">
    <img alt="Cielo wall panel layout on a 1280 by 800 tablet showing Rome, with a large clock above the live sky and a frosted forecast deck below as the timeline scrubs from sunset through an evening storm into morning" src="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/kiosk-scrub-light.webp">
  </picture>
</p>

```yaml
type: custom:cielo-weather-card
entity: weather.home
layout: kiosk
```

> [!TIP]
> Place the card alone in a **Panel** view to fill the viewport beneath the top bar, or drop it into a **Sections** view where it spans the full width automatically. If a kiosk integration hides the Home Assistant header bar, set `--cw-kiosk-height: 100vh` in your theme so the sky reaches the top edge.

<details>
<summary><strong>More wall panel layouts (landscape &amp; portrait)</strong></summary>
<br>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/kiosk-wall-dark.svg">
  <img alt="Four wall panel displays showcasing sunset in Rome and a thunderstorm in New York in landscape, alongside snowfall in Oslo and night skies in Tokyo in portrait" src="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/kiosk-wall-light.svg">
</picture>
</details>

---

## Quality tiers & Epic sky

The `quality` option balances visual fidelity against battery and GPU headroom. Under `auto` (default), Cielo starts at `medium` (or `low` on devices with 4 cores or 2 GB RAM at most) and steps down automatically if frame times slip, trying the richer tier again later.

| Tier | Resolution | Frame cap | Clouds & effects | Auto step-down | Best for |
| --- | --- | --- | --- | --- | --- |
| `low` | 1/3 native | 24 FPS | Lightweight clouds | Only with `auto` | Older tablets, low-power kiosks |
| `medium` | 1/2 native | 30 FPS | Standard clouds (`auto` default) | Only with `auto` | Everyday phones & tablets |
| `high` | 3/4 native | 60 FPS | Sharper cloud detail | No | Modern phones, laptops, desktops |
| `cinema` | 3/4 CSS (~0.5 MP) | 30 FPS | WebGL 2 volumetric clouds + light shafts | To `high` | Capable GPUs & desktops |
| `epic` *(beta)* | Adaptive GPU budget | 30 FPS | Dedicated volumetric cloud engine | No | High-end GPUs & showcase displays |

<details>
<summary><strong>Compare all five render tiers side by side (animated)</strong></summary>
<br>
<table>
  <tr>
    <td align="center" width="50%"><img alt="The Rome golden hour sky in the low tier, soft and slightly blurred" src="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/quality-low.webp"><br><sub><code>low</code>: gentlest load for older tablets.</sub></td>
    <td align="center" width="50%"><img alt="The Rome golden hour sky in the medium tier" src="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/quality-medium.webp"><br><sub><code>medium</code>: half resolution at 30 FPS (default starting tier for <code>auto</code>).</sub></td>
  </tr>
  <tr>
    <td align="center"><img alt="The Rome golden hour sky in the high tier, with sharper cloud edges" src="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/quality-high.webp"><br><sub><code>high</code>: three-quarters resolution with finer clouds, up to 60 FPS.</sub></td>
    <td align="center"><img alt="The Rome golden hour sky in the cinema tier, with volumetric clouds and light shafts" src="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/quality-cinema.webp"><br><sub><code>cinema</code>: WebGL 2 raymarched volumetric clouds and radial light shafts.</sub></td>
  </tr>
  <tr>
    <td align="center" colspan="2"><img alt="The Rome golden hour sky in the epic tier, a broken cloud deck glowing in the low sun" src="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/quality-epic.webp" width="50%"><br><sub><code>epic</code> (beta): dedicated volumetric cloud engine.</sub></td>
  </tr>
</table>
</details>

### Epic sky (beta)

Set `quality: epic` to hand the sky over to a bundled volumetric cloud engine. Each weather condition renders its own full-frame formation lit by the real sun and moon (broken stratocumulus, towering supercells, lenticular clouds, polar moonlit decks), while Cielo composites fog, rain, snow, hail, stars, and lightning on top.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/epic-scrub-dark.webp">
    <img alt="The epic tier in Rome: scrubbing the hourly forecast dissolves one cloud formation into the next, from a golden afternoon through rain and a night storm to a clear morning" src="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/epic-scrub-light.webp" width="440">
  </picture>
</p>

```yaml
type: custom:cielo-weather-card
entity: weather.home
quality: epic
```

> [!NOTE]
> **Epic is currently in beta.** It requires WebGL 2 and a capable GPU, and intentionally hides the landscape silhouette so the clouds fill the entire frame. Unlike `auto` and `cinema`, it never steps down automatically if frames drop, so pick a lighter tier if it stutters on your hardware.

<details>
<summary><strong>More Epic sky previews (9 formations &amp; wall panel)</strong></summary>
<br>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/epic-wall-dark.svg">
  <img alt="Nine cards in the epic tier, one per cloud formation: golden hour in Rome, snow in Oslo, a moonlit partly cloudy night in Tokyo, a thunderstorm at dusk in Singapore, fog in London, lenticular clouds over windy Reykjavik, a hailstorm in Sydney, evening rain in New York, and an overcast polar night in Longyearbyen" src="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/epic-wall-light.svg">
</picture>
<br><br>
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/epic-kiosk-scrub-dark.webp">
    <img alt="The epic tier on a 1280 by 800 wall panel in Rome, the timeline scrubbing from a golden afternoon through an evening storm into morning while the clouds reshape behind the clock" src="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/epic-kiosk-scrub-light.webp">
  </picture>
</p>
</details>

---

## Configuration

Every option below is available in the built-in Home Assistant visual editor as well as in YAML.

### Core & layout

| Option | Default | Description |
| --- | --- | --- |
| `entity` | **Required** | Target Home Assistant `weather` entity. |
| `name` | Entity name | Custom title displayed over the sky. |
| `layout` | `card` | Standard dashboard `card` or full-screen `kiosk` wall panel. |
| `sky_height` | `220` | Sky height in pixels for `card` layout (`140` to `420` in editor, `120` to `600` in YAML). |
| `language` | `auto` | Language of the card. `auto` follows Home Assistant; otherwise one of `en`, `it`, `de`, `fr`, `es`, `pt`, `cs`, `nb`, `hu`, `pl`, `nl`, `da`, `sv`, `bg`, `ru`, `th`, `he`, or `el`. Add a region, such as `en-GB`, for its own date and time style. |
| `time_format` | `auto` | Clock format in the whole card: `auto`, `12h`, or `24h`. `auto` follows Home Assistant, where the format can depend on the language. |
| `scenery` | `mountains` | Horizon silhouette: `mountains`, `hills`, or `none`. |
| `tap_action` | `more-info` | Home Assistant action triggered when tapping the sky (`more-info`, `navigate`, `url`, `perform-action`, `assist`, or `none`). Metric badges, extra entities, and the forecast keep their own interactions. |

### Clock & wall panel

| Option | Default | Description |
| --- | --- | --- |
| `show_clock` | `true` (`kiosk`) / `false` (`card`) | Display the clock and date overlay over the sky. |
| `clock_style` | `minimal` | Clock face style: `minimal`, `stack`, `flip`, or `analog`. |
| `clock_size` | `medium` | Clock scale: `small`, `medium`, `large`, or `xlarge`. Scales only the clock; date size stays steady and can be tuned via `--cw-date-scale`. |
| `swap_clock` | `false` | `card` layout only: puts the clock on the left under the title, as on the wall panel, and the temperature on the right. |
| `extra_entities` | None | `kiosk` layout only (with `weather_position: bottom`): up to 6 Home Assistant entities shown over the sky. See [Extra entities](#extra-entities-extra_entities). |
| `weather_position` | `bottom` | `kiosk` layout only: `bottom` keeps temperature, condition, and highs/lows beside the clock; `top` moves them to the top-right corner opposite the title (disabling `extra_entities`). |

### Metrics & forecasts

| Option | Default | Description |
| --- | --- | --- |
| `show_metrics` | `true` | Show frosted metric badges along the lower horizon. |
| `metrics` | `wind`, `humidity`, `precipitation`, `uv_index`, `pressure` | Ordered badge list. Also supports `feels_like`, `wind_gust`, `visibility`, `dew_point`, `cloud_coverage`, `sunrise`, and `sunset`. Only metrics reported by the weather entity (or overridden in `sensors`) are shown. |
| `show_hourly` | `true` | Show the interactive hourly temperature and precipitation curve. |
| `hours_to_show` | `24` | Number of hours plotted on the curve, from `6` to `72`. |
| `show_daily` | `true` | Show the multi-day forecast strip. |
| `forecast_days` | `7` | Number of days displayed, from `1` to `14`. |
| `decimals` | `0` | Decimal places for temperatures, from `0` to `2`. |

### Rendering & appearance

| Option | Default | Description |
| --- | --- | --- |
| `quality` | `auto` | Rendering tier: `auto`, `low`, `medium`, `high`, `cinema`, or `epic` (beta). |
| `animations` | `true` | Set to `false` for crisp minute-by-minute static snapshots. |
| `parallax` | `true` | Subtle landscape depth shift following the pointer. |
| `veil` | `false` | Subtle daytime shading behind sky text for legibility over fog, snow, or bright clouds; fades out automatically at night. |
| `metrics_blur` | `false` | Frosted glass metric chips that blur the sky behind them (matching glass clock styles). Disables edge fades when scrolling the metric strip. |

### Custom sensors (`sensors`)

Override any current ("Now") reading with your own Home Assistant sensor while keeping sky conditions and forecasts from `entity`. Units convert automatically (`°F`/`°C`/`K`, `m/s`/`km/h`/`mph`/`kn`, `Pa`/`kPa`/`mbar`/`inHg`/`hPa`, `m`/`km`/`mi`, `mm`/`in` including `/h` rates), unavailable sensors fall back to `entity`, and tapping an overridden metric badge opens that sensor's own more-info history dialog.

| Key under `sensors` | Overrides |
| --- | --- |
| `temperature` | Current temperature over the sky |
| `feels_like` | Apparent ("Feels like") temperature |
| `humidity` | Current humidity |
| `pressure` | Atmospheric pressure |
| `dew_point` | Dew point temperature |
| `wind_speed` | Wind speed (also drives cloud drift speed) |
| `wind_gust` | Wind gusts |
| `wind_bearing` | Wind direction (`0` to `360` degrees or compass text such as `SW`) |
| `precipitation` | Current precipitation amount or rate |
| `uv_index` | UV index |
| `visibility` | Visibility distance |
| `cloud_coverage` | Cloud cover percentage (also adjusts sky cloud cover) |

### Extra entities (`extra_entities`)

Show up to 6 entities of your home over the sky of the wall panel (`layout: kiosk` with `weather_position: bottom`), such as room temperatures, the alarm, or energy use. You can configure them in YAML or in the **Extra entities** section of the visual editor. They are separate from the weather: `sensors` replaces weather readings, while `extra_entities` adds to them and keeps showing the current state as you scrub the forecast.

```yaml
type: custom:cielo-weather-card
entity: weather.home
layout: kiosk
extra_entities:
  - sensor.living_room_temperature
  - entity: alarm_control_panel.home
    name: Alarm
    icon: mdi:shield-home
```

| Key | Default | Description |
| --- | --- | --- |
| `entity` | **Required** | Any entity id. A plain id in the list works too. |
| `name` | Entity name | Label above the state. |
| `icon` | Entity icon | Any `mdi:` icon. |

They sit in the top corner opposite the title and scroll sideways when the screen is too narrow for all of them. When `weather_position: top` is active, `extra_entities` are disabled so the top-right corner stays clear for the temperature block. Tapping one opens its more-info dialog. Their states come from Home Assistant, so they stay in its language when the card uses another `language`.

### CSS theme variables

| Variable | Default | Purpose |
| --- | --- | --- |
| `--cw-kiosk-height` | `calc(100vh - var(--header-height, 56px))` | Minimum height of `layout: kiosk` (set to `100vh` when hiding the HA header bar). |
| `--cw-clock-scale` | Preset (`0.78` to `1.56`) | Overrides `clock_size` with a custom multiplier in themes or `card-mod`. |
| `--cw-date-scale` | `1` | Independently scales the date label beneath the clock. |

### Complete example

```yaml
type: custom:cielo-weather-card
entity: weather.home
name: Home
quality: cinema
sensors:
  temperature: sensor.outdoor_temperature
  humidity: sensor.outdoor_humidity
  pressure: sensor.outdoor_pressure
metrics:
  - feels_like
  - wind
  - precipitation
  - sunrise
  - sunset
hours_to_show: 36
forecast_days: 5
sky_height: 260
scenery: hills
```

### Controls

- **Tap action & more-info**: tap the sky to run `tap_action` (`more-info` by default, or `navigate`, `url`, `perform-action`, `assist`, or `none`). Metric badges still open their history dialog (`sensors:` overrides open that sensor's own), and each of the `extra_entities` opens its own.
- **Scrub through the hours**: drag across the temperature curve or step with the arrow keys.
- **Inspect another day**: tap any day in the forecast strip to preview midday conditions, then tap **Now** to return.
- **Auto-reset**: returns automatically to live conditions after 45 seconds of inactivity.

---

## Performance & Architecture

All rendering runs client-side on the viewing device (phone, tablet, or browser), adding **zero load** to your Home Assistant host, even on a Raspberry Pi.

- **Scaled resolution & frame caps**: draws at a fraction of native pixel density, capped between 15 FPS (`lite`) and 60 FPS (`high`).
- **Idle suspension & context pooling**: pauses off-screen cards and background tabs, and caps active WebGL contexts so scrolling pages never exhaust mobile GPU limits.
- **Adaptive step-down**: `quality: auto` selects an initial preset from hardware concurrency and device memory, stepping down through `medium`, `low`, `lite`, and minute-interval snapshots if frame times exceed budget. Richer tiers are tried again after a minute, then at growing intervals if the device still cannot keep up.
- **Smooth navigation**: caches forecasts per Home Assistant connection so view switches render complete on frame 1, coalesces initial forecast streams, and repaints synchronously on resize.
- **Hardware & accessibility fallbacks**: detects software WebGL renderers (VMs, unaccelerated kiosks) and switches to static frames, falls back to a matched CSS sky gradient when WebGL is unavailable, and honors both `animations: false` and `prefers-reduced-motion`.

<details>
<summary><strong>Technical deep dive: Cinema &amp; Epic WebGL 2 engines</strong></summary>

- **Cinema tier (`quality: cinema`)**: Uses WebGL 2 to bake tileable 3D Perlin-Worley (`128³`) and detail (`64³`) cloud volumes once per context (~9 MB VRAM), raymarches volumetric clouds at 3/4 CSS resolution (capped at ~0.5 MP) into ping-pong `RGBA16F` history buffers with temporal reprojection, warms up fresh/post-resize frames with 4 averaged passes, and composites radial light shafts. Devices without WebGL 2 or float/half-float color targets fall back cleanly to `high`, and sustained frame drops step down once to `high`.
- **Epic tier (`quality: epic`, beta)**: Runs its volumetric cloud engine (`vendor/epic-engine/`, MIT) at up to 30 FPS on a dedicated WebGL 2 canvas beneath Cielo's 60 FPS weather overlay (fog, rain, snow, hail, stars, and lightning). Its deterministic `96³` value/Worley noise volume (`~3.4 MiB`) is baked in a background Web Worker and persisted in the browser's IndexedDB (client-side only, created only when `quality: epic` is selected), allowing subsequent page refreshes to open directly into Epic in ~140 ms. When the browser exposes `EXT_disjoint_timer_query_webgl2`, render resolution scales dynamically to an 8 ms GPU budget. Devices without WebGL 2 fall back to `high`; WebGL context loss falls back to `high` while rebuilding on a fresh canvas (staying on `high` after three losses within a minute).

</details>

---

## Development

Cielo is written in dependency-free ES2020 JavaScript (checked in CI for older wall-tablet WebViews). `build.mjs` concatenates the ordered source modules in `src/` alongside `vendor/epic-engine/` into `dist/cielo-weather-card.js`.

```bash
npm run build
npm test
```

To run the interactive demo locally, serve the repository root and open `http://localhost:8787/demo/`:

```bash
python3 -m http.server 8787
```

Query parameters set the initial scene and stay synced with the controls for shareable links (for example `?city=oslo&cond=snowy&time=16:30&theme=dark&lang=it&quality=epic`). You can also pass `layout=landscape` or `layout=portrait` for wall panels, `panel=0` to isolate the card, or `tour=1` for a time-lapse cycling across every condition.

### Contributing translations

Translations live in `src/10-i18n.js` (`STRINGS`, `CARDINAL_LETTERS`, and `LANGUAGE_NAMES`, plus `RTL_LANGUAGES` for right-to-left languages). To add or refine a language, open a Pull Request editing `src/10-i18n.js` or use the [translation form](https://github.com/fabioscarparo/cielo-weather-card/issues/new?template=translation.yml). `npm test` verifies key and placeholder parity across every language automatically.

---

## Feedback & Support

Found a bug, have a feature idea, or want to add a language?

<p>
  <a href="https://github.com/fabioscarparo/cielo-weather-card/issues/new?template=bug_report.yml"><img alt="Report a bug" src="https://img.shields.io/badge/Report_a_bug-D73A4A?style=for-the-badge&logo=github&logoColor=fff"></a>
  <a href="https://github.com/fabioscarparo/cielo-weather-card/issues/new?template=feature_request.yml"><img alt="Request a feature" src="https://img.shields.io/badge/Request_a_feature-3A72C3?style=for-the-badge&logo=github&logoColor=fff"></a>
  <a href="https://github.com/fabioscarparo/cielo-weather-card/issues/new?template=translation.yml"><img alt="Add a translation" src="https://img.shields.io/badge/Add_a_translation-0E8A16?style=for-the-badge&logo=googletranslate&logoColor=fff"></a>
</p>

Enjoying Cielo? Consider buying me a coffee to help keep the skies moving and support ongoing development.

<a href="https://paypal.me/FlareZephyr"><img alt="Buy me a coffee via PayPal" src="https://img.shields.io/badge/Buy_me_a_coffee-PayPal-0070BA?style=for-the-badge&logo=paypal&logoColor=fff"></a>

## License

Released under the [MIT License](LICENSE). The bundled epic cloud engine in `vendor/epic-engine/` retains its own MIT license notice.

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
  <a href="https://cielo.fscarparo.com/"><strong>Try the live demo</strong></a> with simulated skies across nine cities and every weather condition.
</p>

<p align="center">
  <a href="#wall-panel-mode">Wall panel</a> &middot;
  <a href="#quality-tiers">Quality tiers</a> &middot;
  <a href="#epic-sky-beta">Epic sky</a> &middot;
  <a href="#installation">Installation</a> &middot;
  <a href="#configuration">Configuration</a> &middot;
  <a href="#performance">Performance</a> &middot;
  <a href="#support">Support</a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/scrub-dark.webp">
    <img alt="Scrubbing along the hourly forecast in Rome transitions the live sky from sunset through rain and thunderstorms to sunrise and a clear morning, before gliding back to the present moment" src="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/scrub-light.webp" width="440">
  </picture>
</p>

Cielo renders a real-time atmospheric sky driven directly by your Home Assistant weather entity. Volumetric clouds catch the shifting light of the sun and moon over a layered landscape, while stars, lunar phases, rain, snow, hail, fog, and lightning mirror the conditions outside. Solar and lunar paths follow your local coordinates, and clouds drift with the reported wind speed and direction.

Below the horizon sit key weather metrics, a smooth temperature curve, and a multi-day outlook. Scrub along the timeline or tap any upcoming day to watch the entire scene shift to that moment.

### Highlights

- **Any weather integration**: works out of the box with Met.no, OpenWeatherMap, AccuWeather, Pirate Weather, Open-Meteo, and more.
- **Current and legacy forecast APIs**: supports hourly, daily, and twice-daily streams, with automatic fallback for older providers.
- **Theme and locale aware**: honors your light/dark theme, units, number formatting, 12/24-hour clock, and time zone.
- **Dashboard and wall layouts**: fits Sections and Masonry grids cleanly, or expands into a full-screen kiosk display.
- **Scalable rendering tiers**: runs smoothly from older wall tablets to high-end GPUs with volumetric raymarched clouds.
- **Visual editor and accessibility**: fully configurable from the UI, with keyboard navigation and screen reader labels.
- **17 languages built in**: English, Italiano, Deutsch, Français, Español, Português, Čeština, Norsk, Magyar, Polski, Nederlands, Dansk, Svenska, Български, ไทย, עברית, and Ελληνικά.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/wall-dark.svg">
  <img alt="Cielo Weather Card across nine global scenes: sunset in Rome, snowfall in Oslo, a partly cloudy night in Tokyo, a nighttime storm in Singapore, rain in London, midday winter light in Reykjavik, summer noon in Sydney, an evening thunderstorm in New York, and polar night in Longyearbyen" src="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/wall-light.svg">
</picture>

> Every preview above is rendered by the card itself in the `cinema` tier unless noted otherwise. The default `auto` tier uses lighter clouds to stay smooth on any device; see [Quality tiers](#quality-tiers).

## Weather in motion

The sky never stands still. Clouds drift or race with the wind, rain and snow sweep across the view, and lightning flickers inside storm clouds, all paced in real time.

<table>
  <tr>
    <td align="center" width="50%"><img alt="Broken clouds glowing pink and gold above the hills of Rome at golden hour" src="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/sky-sunset.webp"><br><sub>Golden hour in Rome</sub></td>
    <td align="center" width="50%"><img alt="Lightning flashing twice through dark storm clouds and heavy rain over New York in the evening" src="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/sky-storm.webp"><br><sub>Evening thunderstorm in New York</sub></td>
  </tr>
  <tr>
    <td align="center"><img alt="Steady rain falling from a grey morning overcast in London" src="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/sky-rain.webp"><br><sub>Morning rain in London</sub></td>
    <td align="center"><img alt="Snowflakes drifting through the low winter light of an Oslo afternoon" src="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/sky-snow.webp"><br><sub>Snowfall in Oslo</sub></td>
  </tr>
  <tr>
    <td align="center"><img alt="Clouds racing on a gale beneath the low winter sun of a Reykjavik noon" src="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/sky-wind.webp"><br><sub>A windy noon in Reykjavik</sub></td>
    <td align="center"><img alt="Stars twinkling around a half moon above the dark hills of Longyearbyen during the polar night" src="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/sky-night.webp"><br><sub>Moonlit polar night in Longyearbyen</sub></td>
  </tr>
</table>

## Wall panel mode

Set `layout: kiosk` to turn Cielo into a dedicated ambient display for mounted tablets. The sky stretches edge to edge behind a large clock and date, while the forecast rests on a frosted glass deck along the bottom. In landscape, the hourly curve and daily outlook sit side by side; in portrait, the clock rises to the top like a lock screen to keep the horizon open.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/kiosk-scrub-dark.webp">
    <img alt="Cielo wall panel layout on a 1280 by 800 tablet showing Rome, with a large clock above the live sky and a frosted forecast deck below as the timeline scrubs from sunset through an evening storm into morning" src="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/kiosk-scrub-light.webp">
  </picture>
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/kiosk-wall-dark.svg">
  <img alt="Four wall panel displays showcasing sunset in Rome and a thunderstorm in New York in landscape, alongside snowfall in Oslo and night skies in Tokyo in portrait" src="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/kiosk-wall-light.svg">
</picture>

```yaml
type: custom:cielo-weather-card
entity: weather.home
layout: kiosk
```

> [!TIP]
> Place the card alone in a **Panel** view to fill the viewport beneath the top bar, or drop it into a **Sections** view where it spans the full width automatically. If a kiosk integration hides the Home Assistant header bar, add `cw-kiosk-height: 100vh` to your theme so the sky reaches the top edge.

## Quality tiers

The `quality` option balances visual detail against battery and GPU headroom. On `auto` (default), Cielo starts at `medium`, or `low` on devices with 4 cores or 2 GB RAM at most, and steps down automatically if frame times slip.

| Tier | Resolution | Frame cap | Clouds & effects | Auto step-down | Best for |
| --- | --- | --- | --- | --- | --- |
| `low` | 1/3 native | 24 FPS | Lightweight clouds | Only with `auto` | Older tablets, low-power kiosks |
| `medium` | 1/2 native | 30 FPS | Standard clouds (`auto` default) | Only with `auto` | Everyday phones & tablets |
| `high` | 3/4 native | 60 FPS | Sharper cloud detail | No | Modern phones, laptops, desktops |
| `cinema` | 3/4 CSS (~0.5 MP) | 30 FPS | WebGL 2 volumetric clouds + light shafts | To `high` | Capable GPUs & desktops |
| `epic` *(beta)* | Adaptive GPU budget | 30 FPS | Dedicated volumetric cloud engine | No | High-end GPUs & showcase displays |

The loops below show the same golden hour in Rome, each rendered at its own tier's native settings:

<table>
  <tr>
    <td align="center" width="50%"><img alt="The Rome golden hour sky in the low tier, soft and slightly blurred" src="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/quality-low.webp"><br><sub><code>low</code>: the gentlest load for older tablets.</sub></td>
    <td align="center" width="50%"><img alt="The Rome golden hour sky in the medium tier" src="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/quality-medium.webp"><br><sub><code>medium</code>: half resolution at 30 FPS, where <code>auto</code> starts on most devices.</sub></td>
  </tr>
  <tr>
    <td align="center"><img alt="The Rome golden hour sky in the high tier, with sharper cloud edges" src="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/quality-high.webp"><br><sub><code>high</code>: three-quarters resolution with finer clouds, up to 60 FPS.</sub></td>
    <td align="center"><img alt="The Rome golden hour sky in the cinema tier, with volumetric clouds and light shafts" src="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/quality-cinema.webp"><br><sub><code>cinema</code>: WebGL 2 raymarched volumetric clouds and radial light shafts.</sub></td>
  </tr>
  <tr>
    <td align="center" colspan="2"><img alt="The Rome golden hour sky in the epic tier, a broken cloud deck glowing in the low sun" src="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/quality-epic.webp" width="50%"><br><sub><code>epic</code> (beta): a dedicated volumetric cloud engine, detailed below.</sub></td>
  </tr>
</table>

## Epic sky (beta)

Set `quality: epic` to hand the sky over to a dedicated volumetric cloud engine bundled with the card. Every weather condition gets its own full-frame cloud formation lit by the real sun and moon: broken stratocumulus at golden hour, a towering supercell over a tropical dusk, lenticular clouds above a windy Reykjavik noon, or a moonlit deck over the polar night. Fog, rain, snow, hail, and lightning remain rendered by Cielo on top so weather conditions stay immediately readable.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/epic-scrub-dark.webp">
    <img alt="The epic tier in Rome: scrubbing the hourly forecast dissolves one cloud formation into the next, from a golden afternoon through rain and a night storm to a clear morning" src="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/epic-scrub-light.webp" width="440">
  </picture>
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/epic-wall-dark.svg">
  <img alt="Nine cards in the epic tier, one per cloud formation: golden hour in Rome, snow in Oslo, a moonlit partly cloudy night in Tokyo, a thunderstorm at dusk in Singapore, fog in London, lenticular clouds over windy Reykjavik, a hailstorm in Sydney, evening rain in New York, and an overcast polar night in Longyearbyen" src="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/epic-wall-light.svg">
</picture>

On a wall panel, the cloud formation spans the entire display behind the clock and forecast sheet.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/epic-kiosk-scrub-dark.webp">
    <img alt="The epic tier on a 1280 by 800 wall panel in Rome, the timeline scrubbing from a golden afternoon through an evening storm into morning while the clouds reshape behind the clock" src="https://raw.githubusercontent.com/fabioscarparo/cielo-weather-card/main/images/epic-kiosk-scrub-light.webp">
  </picture>
</p>

```yaml
type: custom:cielo-weather-card
entity: weather.home
quality: epic
```

> [!NOTE]
> **Epic is currently in beta.** It requires WebGL 2 and a capable GPU, and hides the landscape silhouette so the clouds fill the frame. Unlike `auto` and `cinema`, it does not step down automatically if frames drop, so choose a lighter tier if it stutters on your device. See [Performance](#performance) for GPU budgeting details.

## Installation

### Via HACS (recommended)

[![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=fabioscarparo&repository=cielo-weather-card&category=plugin)

1. Click the badge above, or open **HACS**, select **Custom repositories** from the top-right menu, and add `https://github.com/fabioscarparo/cielo-weather-card` with category **Dashboard**.
2. Download **Cielo Weather Card** and reload your browser.

### Manual installation

[![Open your Home Assistant instance and show your dashboard resources.](https://my.home-assistant.io/badges/lovelace_resources.svg)](https://my.home-assistant.io/redirect/lovelace_resources/)

1. Copy `dist/cielo-weather-card.js` to `config/www/`.
2. Click the badge above, or go to **Settings → Dashboards → Resources** (top-right menu) and add `/local/cielo-weather-card.js` as a **JavaScript module**.
3. Reload your browser.

## Configuration

Add the card from the visual dashboard editor by searching for **Cielo**, or configure it directly in YAML:

```yaml
type: custom:cielo-weather-card
entity: weather.home
```

### Core & layout

| Option | Default | Description |
| --- | --- | --- |
| `entity` | **Required** | Target Home Assistant `weather` entity. |
| `name` | Entity name | Custom title displayed over the sky. |
| `layout` | `card` | Standard dashboard `card` or full-screen `kiosk` wall panel. |
| `sky_height` | `220` | Sky height in pixels for `card` layout, from 140 to 420. |
| `scenery` | `mountains` | Horizon silhouette: `mountains`, `hills`, or `none`. |

### Clock & wall panel

| Option | Default | Description |
| --- | --- | --- |
| `show_clock` | `true` (`kiosk`) / `false` (`card`) | Display the clock and date overlay over the sky. |
| `clock_style` | `minimal` | Clock face style: `minimal`, `stack`, `flip`, or `analog`. |
| `clock_size` | `medium` | Clock scale: `small`, `medium`, `large`, or `xlarge` (also overridable via `--cw-clock-scale`). Date size stays fixed and can be scaled separately with `--cw-date-scale`. |
| `swap_clock` | `false` | `card` layout only: puts the clock on the left under the title, as on the wall panel, and the temperature on the right. |
| `weather_position` | `bottom` | `kiosk` layout only: `bottom` keeps temperature, condition, and highs/lows beside the clock; `top` moves them to the top-right corner opposite the title. |

### Metrics & forecasts

| Option | Default | Description |
| --- | --- | --- |
| `show_metrics` | `true` | Show frosted metric badges along the lower horizon. |
| `metrics` | `wind`, `humidity`, `precipitation`, `uv_index`, `pressure` | Ordered badge list. Also supports `feels_like`, `wind_gust`, `visibility`, `dew_point`, `cloud_coverage`, `sunrise`, and `sunset`. Only metrics reported by the selected weather entity are shown. |
| `show_hourly` | `true` | Show the interactive hourly temperature and precipitation curve. |
| `hours_to_show` | `24` | Number of hours plotted on the curve, from 6 to 72. |
| `show_daily` | `true` | Show the multi-day forecast strip. |
| `forecast_days` | `7` | Number of days displayed, from 1 to 14. |
| `decimals` | `0` | Decimal places for temperatures, from 0 to 2. |

### Rendering & appearance

| Option | Default | Description |
| --- | --- | --- |
| `quality` | `auto` | Rendering tier: `auto`, `low`, `medium`, `high`, `cinema`, or `epic` (beta). See [Quality tiers](#quality-tiers). |
| `animations` | `true` | Set to `false` for static minute-by-minute frames. |
| `parallax` | `true` | Subtle landscape depth shift following the pointer. |
| `veil` | `false` | Subtle daytime shading behind sky text for legibility over fog, snow, or bright clouds; fades out at night. |
| `metrics_blur` | `false` | Frosted glass metric chips that blur the sky behind them (matching the glass clock styles). Disables the chip strip's edge fade when scrolling. |

### Custom sensors (`sensors`)

You can override any current ("Now") weather reading with a dedicated local sensor while keeping sky conditions and forecasts from `entity`. Units are converted automatically to match your weather entity (for example `°F` to `°C`, `m/s` to `km/h`, `Pa` or `inHg` to `hPa`), unavailable sensors fall back smoothly to `entity`, and tapping an overridden metric badge opens that sensor's more-info dialog.

| Key under `sensors` | Overrides |
| --- | --- |
| `temperature` | Current temperature displayed over the sky |
| `feels_like` | Apparent ("Feels like") temperature |
| `humidity` | Current humidity |
| `pressure` | Atmospheric pressure |
| `dew_point` | Dew point temperature |
| `wind_speed` | Wind speed (also drives cloud drift speed) |
| `wind_gust` | Wind gusts |
| `wind_bearing` | Wind direction (numeric degrees `0` to `360` or compass letters such as `SW`) |
| `precipitation` | Current precipitation amount or rate |
| `uv_index` | UV index |
| `visibility` | Visibility distance |
| `cloud_coverage` | Cloud cover percentage (also adjusts sky cloud cover) |

### Complete example

```yaml
type: custom:cielo-weather-card
entity: weather.home
name: Home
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

## Controls

- **Native more-info dialog**: tap the sky or any metric badge (badges backed by a custom sensor in `sensors` open that sensor's own history dialog).
- **Scrub through the hours**: drag across the temperature curve or step with the arrow keys.
- **Inspect another day**: tap any day in the forecast strip to preview midday conditions, then tap **Now** to return.
- **Auto-reset**: returns automatically to live conditions after 45 seconds of inactivity.

## Performance

All rendering runs client-side on the viewing device (phone, tablet, or browser), adding **zero load** to your Home Assistant host, even on a Raspberry Pi.

- **Scaled canvas & frame caps**: renders at a fraction of native pixel density, capped between 15 and 60 FPS by preset.
- **Idle pause**: suspends rendering when the card scrolls out of view, the tab goes to the background, or the dashboard closes.
- **Adaptive step-down**: `quality: auto` selects a starting tier from CPU cores and device memory, then steps down through `medium`, `low`, `lite`, and minute-interval snapshots if frame times slip.
- **Hardware & accessibility fallbacks**: switches straight to static rendering on software GPUs (VMs, basic kiosks), falls back to a matched CSS sky gradient when WebGL is unavailable, and honors both `animations: false` and the OS reduced-motion preference.

On older wall tablets, `quality: low` or `animations: false` gives the lowest power footprint.

<details>
<summary><strong>Technical details: Cinema &amp; Epic WebGL 2 engines</strong></summary>

- **Cinema tier (`quality: cinema`)**: Uses WebGL 2 to precompute tileable 3D Perlin-Worley cloud volumes (~9 MB VRAM), raymarches clouds at 3/4 CSS resolution (up to ~0.5 MP) with temporal reprojection, and adds radial light shafts. Devices without WebGL 2 or floating-point render targets fall back cleanly to `high`, and sustained frame drops automatically step down to `high`.
- **Epic tier (`quality: epic`, beta)**: Runs its cloud engine at up to 30 FPS beneath Cielo's own canvas, keeping fog, precipitation, and lightning at full frame rate. The engine bakes its noise volume once per page in a background worker and dynamically scales resolution to a GPU time budget whenever the browser exposes GPU timing. Devices without WebGL 2 fall back to `high`; all other devices stay on `epic` even when frames slow down. If the browser reclaims the engine's WebGL context, Cielo displays `high` while restarting the engine on a fresh canvas, and remains on `high` after three context losses within a minute.

</details>

## Development

Cielo is written in dependency-free JavaScript. `build.mjs` concatenates modules in `src/` in filename order into `dist/cielo-weather-card.js`, alongside the epic cloud engine in `vendor/epic-engine/`.

```bash
npm run build
npm test
```

To run the interactive demo locally, serve the repository root and open `http://localhost:8787/demo/`:

```bash
python3 -m http.server 8787
```

URL parameters set the initial scene and stay in sync as you tweak controls, making any state shareable (e.g., `?city=oslo&cond=snowy&time=16:30&theme=dark&lang=it&quality=epic`). You can also append `layout=landscape` or `layout=portrait` for wall panels, `panel=0` to isolate the card, or `tour=1` for a time-lapse across every weather condition.

## Support

Enjoying Cielo? Consider buying me a coffee. Your support keeps the skies moving and helps make Cielo even better.

<a href="https://paypal.me/FlareZephyr"><img alt="Buy me a coffee via PayPal" src="https://img.shields.io/badge/Buy_me_a_coffee-PayPal-0070BA?style=for-the-badge&logo=paypal&logoColor=fff"></a>

## License

Released under the [MIT License](LICENSE). The bundled epic cloud engine in `vendor/epic-engine/` retains its own MIT license notice.

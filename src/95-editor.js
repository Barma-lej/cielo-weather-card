// Visual configuration editor backed by Home Assistant's ha-form schema renderer.

async function loadHaForm() {
  if (customElements.get("ha-form")) return;
  try {
    const helpers = await window.loadCardHelpers?.();
    const card = await helpers?.createCardElement({ type: "entities", entities: [] });
    await card?.constructor?.getConfigElement?.();
  } catch (err) {
    /* Fall back to YAML editing if ha-form cannot be loaded. */
  }
}

// The form keeps `extra_entities` as { extra_ids, [id]: { extra_name, extra_icon } }, so each picked
// entity gets its own name and icon fields.
function extrasToForm(value) {
  const list = normalizeExtras(value);
  const form = { extra_ids: list.map((x) => x.entity) };
  const raw = [].concat(value || []);
  for (const { entity } of list) {
    const item = raw.find((x) => x && typeof x === "object" && x.entity === entity) || {};
    form[entity] = { extra_name: item.name || "", extra_icon: item.icon || "" };
  }
  return form;
}

// Entities without a name and an icon go back to plain ids. Other keys written by hand are kept.
function extrasFromForm(form, previous) {
  const raw = [].concat(previous || []);
  return [...new Set([].concat(form?.extra_ids || []))].filter(Boolean).slice(0, MAX_EXTRAS).map((entity) => {
    const item = { ...raw.find((x) => x && typeof x === "object" && x.entity === entity), entity };
    const { extra_name: name, extra_icon: icon } = form[entity] || {};
    delete item.name;
    delete item.icon;
    if (name) item.name = name;
    if (icon) item.icon = icon;
    return Object.keys(item).length > 1 ? item : entity;
  });
}

function editorSchema(hass, config) {
  const kiosk = config?.layout === "kiosk";
  const showClock = config?.show_clock !== undefined ? Boolean(config.show_clock) : kiosk;
  const showExtras = kiosk && config?.weather_position !== "top";
  const opt = (prefix, values) => values.map((value) => ({ value, label: t(hass, `${prefix}_${value}`) }));
  // Reuse the shared "Automatic" label.
  const autoOption = { value: "auto", label: t(hass, "quality_auto") };
  const languages = Object.keys(STRINGS).map((value) => ({ value, label: LANGUAGE_NAMES[value] || value }));
  // A region typed in YAML, such as "en-GB", joins the list so the picker is not left blank.
  const region = config?.language;
  const regionBase = normalizeLanguage(region).split("-")[0];
  if (region && regionBase !== "auto" && !STRINGS[region]) languages.push({ value: region, label: `${LANGUAGE_NAMES[regionBase]} (${region})` });
  return [
    { name: "entity", required: true, selector: { entity: { filter: { domain: "weather" } } } },
    {
      type: "grid",
      name: "",
      schema: [
        { name: "name", selector: { text: {} } },
        { name: "layout", selector: { select: { mode: "dropdown", options: opt("layout", ["card", "kiosk"]) } } },
      ],
    },
    {
      name: "content",
      type: "expandable",
      flatten: true,
      title: t(hass, "section_content"),
      schema: [
        {
          type: "grid",
          name: "",
          schema: [
            { name: "show_metrics", selector: { boolean: {} } },
            { name: "show_hourly", selector: { boolean: {} } },
            { name: "show_daily", selector: { boolean: {} } },
            { name: "show_clock", selector: { boolean: {} } },
          ],
        },
        ...(showClock
          ? [
              {
                type: "grid",
                name: "",
                schema: [
                  { name: "clock_style", selector: { select: { mode: "dropdown", options: opt("clock_style", CLOCK_STYLES) } } },
                  { name: "clock_size", selector: { select: { mode: "dropdown", options: opt("clock_size", CLOCK_SIZES) } } },
                ],
              },
              ...(kiosk ? [] : [{ name: "swap_clock", selector: { boolean: {} } }]),
            ]
          : []),
        ...(kiosk
          ? [{ name: "weather_position", selector: { select: { mode: "dropdown", options: opt("weather_position", WEATHER_POSITIONS) } } }]
          : []),
        {
          name: "metrics",
          selector: {
            select: {
              multiple: true,
              reorder: true,
              mode: "list",
              options: METRIC_KEYS.map((value) => ({ value, label: t(hass, value) })),
            },
          },
        },
        {
          type: "grid",
          name: "",
          schema: [
            { name: "hours_to_show", selector: { number: { min: 6, max: 72, step: 1, mode: "box" } } },
            { name: "forecast_days", selector: { number: { min: 1, max: 14, step: 1, mode: "box" } } },
            { name: "decimals", selector: { number: { min: 0, max: 2, step: 1, mode: "box" } } },
          ],
        },
        {
          type: "grid",
          name: "",
          schema: [
            {
              name: "language",
              selector: {
                select: {
                  mode: "dropdown",
                  options: [autoOption, ...languages],
                },
              },
            },
            {
              name: "time_format",
              selector: {
                select: {
                  mode: "dropdown",
                  options: [autoOption, { value: "12h", label: "12h" }, { value: "24h", label: "24h" }],
                },
              },
            },
          ],
        },
      ],
    },
    {
      name: "sky",
      type: "expandable",
      flatten: true,
      title: t(hass, "section_sky"),
      schema: [
        {
          type: "grid",
          name: "",
          schema: [
            { name: "scenery", selector: { select: { mode: "dropdown", options: opt("scenery", ["mountains", "hills", "none"]) } } },
            { name: "quality", selector: { select: { mode: "dropdown", options: opt("quality", ["auto", "low", "medium", "high", "cinema", "epic"]) } } },
          ],
        },
        ...(kiosk ? [] : [{ name: "sky_height", selector: { number: { min: 140, max: 420, step: 10, mode: "slider", unit_of_measurement: "px" } } }]),
        {
          type: "grid",
          name: "",
          schema: [
            { name: "animations", selector: { boolean: {} } },
            { name: "parallax", selector: { boolean: {} } },
            { name: "veil", selector: { boolean: {} } },
            { name: "metrics_blur", selector: { boolean: {} } },
          ],
        },
      ],
    },
    ...(showExtras
      ? [
          {
            name: "extra_entities",
            type: "expandable",
            title: t(hass, "section_extra"),
            schema: [
              { name: "extra_ids", selector: { entity: { multiple: true, reorder: true } } },
              ...normalizeExtras(config.extra_entities).map(({ entity }) => ({
                name: entity,
                type: "expandable",
                title: hass.states?.[entity]?.attributes?.friendly_name || entity,
                schema: [
                  {
                    type: "grid",
                    name: "",
                    schema: [
                      { name: "extra_name", selector: { text: {} } },
                      { name: "extra_icon", selector: { icon: {} } },
                    ],
                  },
                ],
              })),
            ],
          },
        ]
      : []),
    {
      name: "interactions",
      type: "expandable",
      flatten: true,
      title: t(hass, "section_interactions"),
      schema: [
        {
          name: "tap_action",
          selector: { ui_action: { default_action: "more-info" } },
          context: { entity_id: "entity" },
        },
      ],
    },
    {
      name: "sensors",
      type: "expandable",
      title: t(hass, "section_sensors"),
      schema: [
        {
          type: "grid",
          name: "",
          schema: SENSOR_KEYS.map((name) => ({
            name,
            selector: { entity: { filter: { domain: ["sensor", "number", "input_number"] } } },
          })),
        },
      ],
    },
  ];
}

class CieloWeatherCardEditor extends HTMLElement {
  setConfig(config) {
    this._config = config;
    this._render();
  }

  set hass(hass) {
    const langChanged = this._hass?.language !== hass?.language;
    this._hass = hass;
    if (langChanged) this._schema = null;
    this._render();
  }

  connectedCallback() {
    loadHaForm()
      .then(() => customElements.whenDefined("ha-form"))
      .then(() => this._render());
  }

  _render() {
    if (!this._hass || !this._config || !customElements.get("ha-form")) return;
    if (!this._form) {
      this._form = document.createElement("ha-form");
      this._form.addEventListener("value-changed", (ev) => {
        const config = { ...ev.detail.value };
        const prevLayout = this._config.layout || DEFAULTS.layout;
        const nextLayout = config.layout || DEFAULTS.layout;
        // Preserve layout-specific show_clock default when switching layout without an explicit override.
        if (prevLayout !== nextLayout && this._config.show_clock === undefined) delete config.show_clock;
        for (const [key, value] of Object.entries(DEFAULTS)) {
          if (JSON.stringify(config[key]) === JSON.stringify(value)) delete config[key];
        }
        if (config.show_clock === (nextLayout === "kiosk")) delete config.show_clock;
        if (config.sensors && typeof config.sensors === "object") {
          const clean = {};
          for (const k of SENSOR_KEYS) {
            const v = config.sensors[k];
            if (typeof v === "string" && v.trim()) clean[k] = v.trim();
          }
          if (Object.keys(clean).length) config.sensors = clean;
          else delete config.sensors;
        } else {
          delete config.sensors;
        }
        config.extra_entities = extrasFromForm(config.extra_entities, this._config.extra_entities);
        if (!config.extra_entities.length) delete config.extra_entities;
        for (const key of Object.keys(config)) if (config[key] === "" || config[key] === undefined || config[key] === null) delete config[key];
        this._config = config;
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
      });
      this.appendChild(this._form);
    }
    // Rebuild the ha-form schema whenever a language, the layout, clock/extra visibility, or the extra entities change.
    const kiosk = this._config.layout === "kiosk";
    const showClock = this._config.show_clock !== undefined ? Boolean(this._config.show_clock) : kiosk;
    const showExtras = kiosk && this._config.weather_position !== "top";
    const extras = extrasToForm(this._config.extra_entities);
    const key = `${langOf(this._hass)}|${kiosk}|${showClock}|${showExtras}|${extras.extra_ids}|${this._config.language}`;
    if (this._schemaKey !== key) {
      this._schema = editorSchema(this._hass, this._config);
      this._schemaKey = key;
    }
    this._form.hass = this._hass;
    this._form.data = { ...DEFAULTS, show_clock: kiosk, ...this._config, sensors: { ...(this._config.sensors || {}) }, extra_entities: extras };
    this._form.schema = this._schema;
    this._form.computeLabel = (s) => t(this._hass, `editor_${s.name}`, null) ?? t(this._hass, s.name, null) ?? s.name;
    this._form.computeHelper = (s) => t(this._hass, `helper_${s.name}`, null);
  }
}

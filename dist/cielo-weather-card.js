// ---- 00-header.js ----
/*!
 * Cielo Weather Card 0.4.0
 * A living sky for Home Assistant weather entities.
 * Generated from src/ via build.mjs. Edit the source modules rather than this bundle.
 */
const VERSION = "0.4.0";
const CARD_TYPE = "cielo-weather-card";
const EDITOR_TYPE = "cielo-weather-card-editor";

const CLOCK_SIZES = ["small", "medium", "large", "xlarge"];
const CLOCK_STYLES = ["minimal", "stack", "flip", "analog"];
const WEATHER_POSITIONS = ["bottom", "top"];
const TIME_FORMATS = ["auto", "12h", "24h"];

// show_clock is intentionally omitted from DEFAULTS because its default depends on layout
// (true in kiosk wall panels, false in standard dashboard cards).
const DEFAULTS = {
  show_metrics: true,
  show_hourly: true,
  show_daily: true,
  metrics: ["wind", "humidity", "precipitation", "uv_index", "pressure"],
  hours_to_show: 24,
  forecast_days: 7,
  sky_height: 220,
  scenery: "mountains",
  quality: "auto",
  animations: true,
  parallax: true,
  veil: false,
  metrics_blur: false,
  decimals: 0,
  layout: "card",
  clock_style: "minimal",
  clock_size: "medium",
  swap_clock: false,
  weather_position: "bottom",
  language: "auto",
  time_format: "auto",
};

const METRIC_KEYS = [
  "feels_like",
  "wind",
  "wind_gust",
  "humidity",
  "precipitation",
  "uv_index",
  "pressure",
  "visibility",
  "dew_point",
  "cloud_coverage",
  "sunrise",
  "sunset",
];

// Most entities shown by `extra_entities`, so they stay on one line on a landscape tablet.
const MAX_EXTRAS = 6;

// Supported current-weather sensor overrides under `config.sensors`.
const SENSOR_KEYS = [
  "temperature",
  "feels_like",
  "humidity",
  "pressure",
  "dew_point",
  "wind_speed",
  "wind_gust",
  "wind_bearing",
  "precipitation",
  "uv_index",
  "visibility",
  "cloud_coverage",
];

// ---- 10-i18n.js ----
// Card-owned UI strings. Weather condition labels prefer Home Assistant's built-in
// localization via hass.formatEntityState; cond_* entries serve as fallbacks.
const STRINGS = {
  en: {
    now: "Now",
    today: "Today",
    tomorrow: "Tomorrow",
    feels_like: "Feels like",
    high: "High",
    low: "Low",
    humidity: "Humidity",
    wind: "Wind",
    wind_gust: "Gusts",
    precipitation: "Precipitation",
    uv_index: "UV index",
    pressure: "Pressure",
    visibility: "Visibility",
    dew_point: "Dew point",
    cloud_coverage: "Cloud cover",
    sunrise: "Sunrise",
    sunset: "Sunset",
    polar_night: "Polar night",
    midnight_sun: "Midnight sun",
    uv_low: "Low",
    uv_moderate: "Moderate",
    uv_high: "High",
    uv_very_high: "Very high",
    uv_extreme: "Extreme",
    entity_missing: "Weather entity not found: {entity}",
    no_entity: "Select a weather entity in the card settings to get started.",
    hourly_missing: "Hourly forecast is not available for this day.",
    graph_label: "Hourly forecast. Use the arrow keys to move through the hours.",
    back_to_now: "Return to current weather",
    open_details: "Open weather details",
    cond_sunny: "Sunny",
    "cond_clear-night": "Clear night",
    cond_partlycloudy: "Partly cloudy",
    cond_cloudy: "Cloudy",
    cond_fog: "Fog",
    cond_rainy: "Rain",
    cond_pouring: "Heavy rain",
    cond_lightning: "Thunderstorm",
    "cond_lightning-rainy": "Storm & rain",
    cond_snowy: "Snow",
    "cond_snowy-rainy": "Rain & snow",
    cond_hail: "Hail",
    cond_windy: "Windy",
    "cond_windy-variant": "Windy & cloudy",
    cond_exceptional: "Exceptional",
    cond_unavailable: "Unavailable",
    cond_unknown: "Unknown",
    editor_entity: "Weather entity",
    editor_name: "Display name",
    editor_extra_name: "Display name",
    editor_show_metrics: "Metrics",
    editor_show_hourly: "Hourly graph",
    editor_show_daily: "Daily forecast",
    editor_metrics: "Visible metrics",
    editor_hours_to_show: "Hours shown",
    editor_forecast_days: "Forecast days",
    editor_decimals: "Temperature decimals",
    editor_sky_height: "Sky height",
    editor_scenery: "Landscape",
    editor_quality: "Render quality",
    editor_animations: "Animations",
    editor_parallax: "Pointer parallax",
    section_content: "Forecast & metrics",
    section_sky: "Sky & atmosphere",
    section_sensors: "Custom sensors",
    section_extra: "Extra entities",
    editor_extra_ids: "Entities on the wall panel",
    section_interactions: "Interactions",
    editor_tap_action: "Tap behavior",
    helper_tap_action: "Runs when tapping the sky. Metric badges, extra entities, and the forecast keep their own interactions.",
    helper_extra_ids: "Up to 6 entities shown over the sky, in addition to the weather. Tap one to open its details.",
    editor_extra_icon: "Icon",
    editor_temperature: "Temperature",
    editor_wind_speed: "Wind speed",
    editor_wind_bearing: "Wind direction",
    scenery_mountains: "Mountains",
    scenery_hills: "Hills",
    scenery_none: "Open horizon",
    quality_auto: "Automatic",
    quality_low: "Low (battery saver)",
    quality_medium: "Balanced",
    quality_high: "High",
    quality_cinema: "Cinema (powerful devices)",
    quality_epic: "Epic (beta, powerful devices)",
    helper_name: "Leave blank to use the weather entity's name.",
    helper_metrics: "Only metrics provided by the selected weather entity are shown.",
    helper_quality: "Automatic adapts rendering detail to keep motion smooth on every device.",
    helper_animations: "When disabled, Cielo renders a crisp still frame refreshed every minute.",
    helper_parallax: "Subtly shifts the landscape layers as your pointer moves across the sky.",
    editor_veil: "Text veil",
    helper_veil: "Softly shades bright daytime skies behind the text to keep it legible.",
    editor_metrics_blur: "Frosted metrics",
    helper_metrics_blur: "Blurs the sky behind the metric chips, like the glass clock styles.",
    editor_layout: "Layout",
    layout_card: "Card",
    layout_kiosk: "Wall panel",
    editor_show_clock: "Clock and date",
    editor_clock_style: "Clock style",
    clock_style_minimal: "Minimal",
    clock_style_stack: "Stacked",
    clock_style_flip: "Flip",
    clock_style_analog: "Analog",
    editor_clock_size: "Clock size",
    clock_size_small: "Small",
    clock_size_medium: "Medium",
    clock_size_large: "Large",
    clock_size_xlarge: "Extra large",
    editor_swap_clock: "Swap clock and temperature",
    helper_swap_clock: "Puts the clock on the left under the name, as on the wall panel, and the temperature on the right.",
    editor_weather_position: "Temperature position",
    weather_position_bottom: "Bottom",
    weather_position_top: "Top right",
    helper_layout: "Wall panel turns a Panel view into a full-screen living sky with a large clock and translucent forecast.",
    editor_language: "Language",
    editor_time_format: "Time format",
  },
  it: {
    now: "Adesso",
    today: "Oggi",
    tomorrow: "Domani",
    feels_like: "Percepita",
    high: "Max",
    low: "Min",
    humidity: "Umidità",
    wind: "Vento",
    wind_gust: "Raffiche",
    precipitation: "Precipitazioni",
    uv_index: "Indice UV",
    pressure: "Pressione",
    visibility: "Visibilità",
    dew_point: "Punto di rugiada",
    cloud_coverage: "Nuvolosità",
    sunrise: "Alba",
    sunset: "Tramonto",
    polar_night: "Notte polare",
    midnight_sun: "Sole di mezzanotte",
    uv_low: "Basso",
    uv_moderate: "Moderato",
    uv_high: "Alto",
    uv_very_high: "Molto alto",
    uv_extreme: "Estremo",
    entity_missing: "Entità meteo non trovata: {entity}",
    no_entity: "Seleziona un'entità meteo nelle impostazioni della card per iniziare.",
    hourly_missing: "Previsione oraria non disponibile per questa giornata.",
    graph_label: "Previsione oraria. Usa i tasti freccia per scorrere le ore.",
    back_to_now: "Torna alle condizioni attuali",
    open_details: "Apri i dettagli meteo",
    cond_sunny: "Soleggiato",
    "cond_clear-night": "Notte serena",
    cond_partlycloudy: "Parzialmente nuvoloso",
    cond_cloudy: "Nuvoloso",
    cond_fog: "Nebbia",
    cond_rainy: "Pioggia",
    cond_pouring: "Pioggia intensa",
    cond_lightning: "Temporale",
    "cond_lightning-rainy": "Temporale con pioggia",
    cond_snowy: "Neve",
    "cond_snowy-rainy": "Pioggia e neve",
    cond_hail: "Grandine",
    cond_windy: "Ventoso",
    "cond_windy-variant": "Ventoso e nuvoloso",
    cond_exceptional: "Eccezionale",
    cond_unavailable: "Non disponibile",
    cond_unknown: "Sconosciuto",
    editor_entity: "Entità meteo",
    editor_name: "Nome visualizzato",
    editor_extra_name: "Nome visualizzato",
    editor_show_metrics: "Metriche",
    editor_show_hourly: "Grafico orario",
    editor_show_daily: "Previsione giornaliera",
    editor_metrics: "Metriche visibili",
    editor_hours_to_show: "Ore nel grafico",
    editor_forecast_days: "Giorni di previsione",
    editor_decimals: "Decimali temperatura",
    editor_sky_height: "Altezza del cielo",
    editor_scenery: "Paesaggio",
    editor_quality: "Qualità grafica",
    editor_animations: "Animazioni",
    editor_parallax: "Effetto parallasse",
    section_content: "Previsioni e metriche",
    section_sky: "Cielo e atmosfera",
    section_sensors: "Sensori personalizzati",
    section_extra: "Entità extra",
    editor_extra_ids: "Entità sul pannello a parete",
    section_interactions: "Interazioni",
    editor_tap_action: "Azione al tocco",
    helper_tap_action: "Si attiva toccando il cielo. Metriche, entità extra e previsioni mantengono le proprie interazioni.",
    helper_extra_ids: "Fino a 6 entità mostrate sul cielo, in aggiunta al meteo. Toccane una per aprirne i dettagli.",
    editor_extra_icon: "Icona",
    editor_temperature: "Temperatura",
    editor_wind_speed: "Velocità del vento",
    editor_wind_bearing: "Direzione del vento",
    scenery_mountains: "Montagne",
    scenery_hills: "Colline",
    scenery_none: "Orizzonte aperto",
    quality_auto: "Automatica",
    quality_low: "Bassa (risparmio energetico)",
    quality_medium: "Bilanciata",
    quality_high: "Alta",
    quality_cinema: "Cinema (dispositivi potenti)",
    quality_epic: "Epica (beta, dispositivi potenti)",
    helper_name: "Lascia vuoto per usare il nome dell'entità meteo.",
    helper_metrics: "Vengono mostrate solo le metriche fornite dall'entità meteo selezionata.",
    helper_quality: "Automatica adatta il dettaglio grafico per mantenere la fluidità su ogni dispositivo.",
    helper_animations: "Se disattivate, il cielo resta fisso in un fotogramma nitido aggiornato ogni minuto.",
    helper_parallax: "Muove delicatamente i piani del paesaggio mentre il puntatore attraversa il cielo.",
    editor_veil: "Velatura testo",
    helper_veil: "Attenua leggermente i cieli chiari diurni dietro il testo per mantenerlo sempre leggibile.",
    editor_metrics_blur: "Metriche sfocate",
    helper_metrics_blur: "Sfoca il cielo dietro le chip delle metriche, come gli stili di orologio in vetro.",
    editor_layout: "Layout",
    layout_card: "Card",
    layout_kiosk: "Pannello a parete",
    editor_show_clock: "Orologio e data",
    editor_clock_style: "Stile orologio",
    clock_style_minimal: "Minimal",
    clock_style_stack: "Impilato",
    clock_style_flip: "Flip",
    clock_style_analog: "Analogico",
    editor_clock_size: "Dimensione orologio",
    clock_size_small: "Piccola",
    clock_size_medium: "Media",
    clock_size_large: "Grande",
    clock_size_xlarge: "Molto grande",
    editor_swap_clock: "Scambia orologio e temperatura",
    helper_swap_clock: "Mette l'orologio a sinistra sotto il nome, come nel pannello a parete, e la temperatura a destra.",
    editor_weather_position: "Posizione della temperatura",
    weather_position_bottom: "In basso",
    weather_position_top: "In alto a destra",
    helper_layout: "Pannello a parete trasforma una vista Pannello in un display a tutto schermo con cielo vivo, grande orologio e previsioni.",
    editor_language: "Lingua",
    editor_time_format: "Formato ora",
  },
  de: {
    now: "Jetzt",
    today: "Heute",
    tomorrow: "Morgen",
    feels_like: "Gefühlt",
    high: "Max",
    low: "Min",
    humidity: "Luftfeuchte",
    wind: "Wind",
    wind_gust: "Böen",
    precipitation: "Niederschlag",
    uv_index: "UV-Index",
    pressure: "Luftdruck",
    visibility: "Sichtweite",
    dew_point: "Taupunkt",
    cloud_coverage: "Bewölkung",
    sunrise: "Sonnenaufgang",
    sunset: "Sonnenuntergang",
    polar_night: "Polarnacht",
    midnight_sun: "Mitternachtssonne",
    uv_low: "Niedrig",
    uv_moderate: "Mäßig",
    uv_high: "Hoch",
    uv_very_high: "Sehr hoch",
    uv_extreme: "Extrem",
    entity_missing: "Wetter-Entität nicht gefunden: {entity}",
    no_entity: "Wähle in den Karteneinstellungen eine Wetter-Entität aus, um zu beginnen.",
    hourly_missing: "Für diesen Tag ist keine stündliche Vorhersage verfügbar.",
    graph_label: "Stündliche Vorhersage. Nutze die Pfeiltasten, um durch die Stunden zu wechseln.",
    back_to_now: "Zurück zum aktuellen Wetter",
    open_details: "Wetterdetails öffnen",
    cond_sunny: "Sonnig",
    "cond_clear-night": "Klare Nacht",
    cond_partlycloudy: "Teilweise bewölkt",
    cond_cloudy: "Bewölkt",
    cond_fog: "Nebel",
    cond_rainy: "Regen",
    cond_pouring: "Starkregen",
    cond_lightning: "Gewitter",
    "cond_lightning-rainy": "Gewitter mit Regen",
    cond_snowy: "Schnee",
    "cond_snowy-rainy": "Schneeregen",
    cond_hail: "Hagel",
    cond_windy: "Windig",
    "cond_windy-variant": "Windig und bewölkt",
    cond_exceptional: "Außergewöhnlich",
    cond_unavailable: "Nicht verfügbar",
    cond_unknown: "Unbekannt",
    editor_entity: "Wetter-Entität",
    editor_name: "Anzeigename",
    editor_extra_name: "Anzeigename",
    editor_show_metrics: "Messwerte",
    editor_show_hourly: "Stundengrafik",
    editor_show_daily: "Tagesvorhersage",
    editor_metrics: "Angezeigte Messwerte",
    editor_hours_to_show: "Stunden im Verlauf",
    editor_forecast_days: "Vorhersagetage",
    editor_decimals: "Nachkommastellen",
    editor_sky_height: "Höhe des Himmels",
    editor_scenery: "Landschaft",
    editor_quality: "Darstellungsqualität",
    editor_animations: "Animationen",
    editor_parallax: "Parallax-Effekt",
    section_content: "Vorhersage & Messwerte",
    section_sky: "Himmel & Atmosphäre",
    section_sensors: "Eigene Sensoren",
    section_extra: "Zusätzliche Entitäten",
    editor_extra_ids: "Entitäten auf dem Wandpanel",
    section_interactions: "Interaktionen",
    editor_tap_action: "Tippverhalten",
    helper_tap_action: "Wird beim Tippen auf den Himmel ausgeführt. Messwerte, zusätzliche Entitäten und die Vorhersage behalten ihre eigenen Interaktionen.",
    helper_extra_ids: "Bis zu 6 Entitäten über dem Himmel, zusätzlich zum Wetter. Antippen öffnet die Details.",
    editor_extra_icon: "Symbol",
    editor_temperature: "Temperatur",
    editor_wind_speed: "Windgeschwindigkeit",
    editor_wind_bearing: "Windrichtung",
    scenery_mountains: "Berge",
    scenery_hills: "Hügel",
    scenery_none: "Offener Horizont",
    quality_auto: "Automatisch",
    quality_low: "Niedrig (energiesparend)",
    quality_medium: "Ausgewogen",
    quality_high: "Hoch",
    quality_cinema: "Kino (leistungsstarke Geräte)",
    quality_epic: "Episch (Beta, leistungsstarke Geräte)",
    helper_name: "Leer lassen, um den Namen der Wetter-Entität zu verwenden.",
    helper_metrics: "Es werden nur Messwerte angezeigt, die von der ausgewählten Wetter-Entität bereitgestellt werden.",
    helper_quality: "Automatisch passt die Detailstufe an, damit der Himmel auf jedem Gerät flüssig bleibt.",
    helper_animations: "Im ausgeschalteten Zustand zeigt Cielo ein klares Standbild, das jede Minute aktualisiert wird.",
    helper_parallax: "Bewegt die Landschaftsebenen sanft mit, wenn der Zeiger über den Himmel fährt.",
    editor_veil: "Textschleier",
    helper_veil: "Dunkelt den hellen Tageshimmel hinter dem Text sanft ab, damit er gut lesbar bleibt.",
    editor_metrics_blur: "Messwerte mit Milchglas",
    helper_metrics_blur: "Zeichnet den Himmel hinter den Messwerten weich, wie bei den Glas-Uhrstilen.",
    editor_layout: "Layout",
    layout_card: "Karte",
    layout_kiosk: "Wandpanel",
    editor_show_clock: "Uhr und Datum",
    editor_clock_style: "Uhrstil",
    clock_style_minimal: "Minimal",
    clock_style_stack: "Gestapelt",
    clock_style_flip: "Klappzahlen",
    clock_style_analog: "Analog",
    editor_clock_size: "Uhrgröße",
    clock_size_small: "Klein",
    clock_size_medium: "Mittel",
    clock_size_large: "Groß",
    clock_size_xlarge: "Sehr groß",
    editor_swap_clock: "Uhr und Temperatur tauschen",
    helper_swap_clock: "Zeigt die Uhr links unter dem Namen, wie beim Wandpanel, und die Temperatur rechts.",
    editor_weather_position: "Position der Temperatur",
    weather_position_bottom: "Unten",
    weather_position_top: "Oben rechts",
    helper_layout: "Wandpanel verwandelt eine Panel-Ansicht in ein Vollbild-Display mit lebendigem Himmel, großer Uhr und Vorhersage.",
    editor_language: "Sprache",
    editor_time_format: "Zeitformat",
  },
  fr: {
    now: "Maintenant",
    today: "Aujourd'hui",
    tomorrow: "Demain",
    feels_like: "Ressenti",
    high: "Max",
    low: "Min",
    humidity: "Humidité",
    wind: "Vent",
    wind_gust: "Rafales",
    precipitation: "Précipitations",
    uv_index: "Indice UV",
    pressure: "Pression",
    visibility: "Visibilité",
    dew_point: "Point de rosée",
    cloud_coverage: "Couverture nuageuse",
    sunrise: "Lever du soleil",
    sunset: "Coucher du soleil",
    polar_night: "Nuit polaire",
    midnight_sun: "Soleil de minuit",
    uv_low: "Faible",
    uv_moderate: "Modéré",
    uv_high: "Élevé",
    uv_very_high: "Très élevé",
    uv_extreme: "Extrême",
    entity_missing: "Entité météo introuvable : {entity}",
    no_entity: "Sélectionnez une entité météo dans les réglages de la carte pour commencer.",
    hourly_missing: "Aucune prévision horaire disponible pour cette journée.",
    graph_label: "Prévision horaire. Utilisez les flèches pour parcourir les heures.",
    back_to_now: "Revenir aux conditions actuelles",
    open_details: "Ouvrir les détails météo",
    cond_sunny: "Ensoleillé",
    "cond_clear-night": "Nuit dégagée",
    cond_partlycloudy: "Partiellement nuageux",
    cond_cloudy: "Nuageux",
    cond_fog: "Brouillard",
    cond_rainy: "Pluie",
    cond_pouring: "Pluie forte",
    cond_lightning: "Orage",
    "cond_lightning-rainy": "Orage et pluie",
    cond_snowy: "Neige",
    "cond_snowy-rainy": "Pluie et neige",
    cond_hail: "Grêle",
    cond_windy: "Venteux",
    "cond_windy-variant": "Venteux et nuageux",
    cond_exceptional: "Exceptionnel",
    cond_unavailable: "Indisponible",
    cond_unknown: "Inconnu",
    editor_entity: "Entité météo",
    editor_name: "Nom affiché",
    editor_extra_name: "Nom affiché",
    editor_show_metrics: "Indicateurs",
    editor_show_hourly: "Graphique horaire",
    editor_show_daily: "Prévision quotidienne",
    editor_metrics: "Indicateurs affichés",
    editor_hours_to_show: "Heures affichées",
    editor_forecast_days: "Jours de prévision",
    editor_decimals: "Décimales de température",
    editor_sky_height: "Hauteur du ciel",
    editor_scenery: "Paysage",
    editor_quality: "Qualité graphique",
    editor_animations: "Animations",
    editor_parallax: "Effet de parallaxe",
    section_content: "Prévisions et indicateurs",
    section_sky: "Ciel et atmosphère",
    section_sensors: "Capteurs personnalisés",
    section_extra: "Entités supplémentaires",
    editor_extra_ids: "Entités du panneau mural",
    section_interactions: "Interactions",
    editor_tap_action: "Comportement à l'appui",
    helper_tap_action: "S'exécute en appuyant sur le ciel. Les indicateurs, les entités supplémentaires et les prévisions conservent leurs propres interactions.",
    helper_extra_ids: "Jusqu'à 6 entités affichées sur le ciel, en plus de la météo. Touchez-en une pour ouvrir ses détails.",
    editor_extra_icon: "Icône",
    editor_temperature: "Température",
    editor_wind_speed: "Vitesse du vent",
    editor_wind_bearing: "Direction du vent",
    scenery_mountains: "Montagnes",
    scenery_hills: "Collines",
    scenery_none: "Horizon dégagé",
    quality_auto: "Automatique",
    quality_low: "Basse (économie d'énergie)",
    quality_medium: "Équilibrée",
    quality_high: "Élevée",
    quality_cinema: "Cinéma (appareils puissants)",
    quality_epic: "Épique (bêta, appareils puissants)",
    helper_name: "Laissez vide pour reprendre le nom de l'entité météo.",
    helper_metrics: "Seuls les indicateurs fournis par l'entité météo sélectionnée sont affichés.",
    helper_quality: "Automatique ajuste le niveau de détail pour préserver la fluidité sur chaque appareil.",
    helper_animations: "Une fois désactivées, Cielo affiche une image fixe nette actualisée chaque minute.",
    helper_parallax: "Déplace subtilement les plans du paysage au passage du pointeur sur le ciel.",
    editor_veil: "Voile sous le texte",
    helper_veil: "Assombrit légèrement les ciels clairs en journée derrière le texte pour préserver sa lisibilité.",
    editor_metrics_blur: "Indicateurs givrés",
    helper_metrics_blur: "Floute le ciel derrière les indicateurs, comme les styles d'horloge en verre.",
    editor_layout: "Disposition",
    layout_card: "Carte",
    layout_kiosk: "Panneau mural",
    editor_show_clock: "Horloge et date",
    editor_clock_style: "Style d'horloge",
    clock_style_minimal: "Minimal",
    clock_style_stack: "Empilé",
    clock_style_flip: "À volets",
    clock_style_analog: "Analogique",
    editor_clock_size: "Taille de l'horloge",
    clock_size_small: "Petite",
    clock_size_medium: "Moyenne",
    clock_size_large: "Grande",
    clock_size_xlarge: "Très grande",
    editor_swap_clock: "Inverser l'horloge et la température",
    helper_swap_clock: "Place l'horloge à gauche sous le nom, comme sur le panneau mural, et la température à droite.",
    editor_weather_position: "Position de la température",
    weather_position_bottom: "En bas",
    weather_position_top: "En haut à droite",
    helper_layout: "Panneau mural transforme une vue panneau en écran complet avec ciel vivant, grande horloge et prévisions translucides.",
    editor_language: "Langue",
    editor_time_format: "Format de l'heure",
  },
  es: {
    now: "Ahora",
    today: "Hoy",
    tomorrow: "Mañana",
    feels_like: "Sensación",
    high: "Máx",
    low: "Mín",
    humidity: "Humedad",
    wind: "Viento",
    wind_gust: "Ráfagas",
    precipitation: "Precipitación",
    uv_index: "Índice UV",
    pressure: "Presión",
    visibility: "Visibilidad",
    dew_point: "Punto de rocío",
    cloud_coverage: "Nubosidad",
    sunrise: "Amanecer",
    sunset: "Atardecer",
    polar_night: "Noche polar",
    midnight_sun: "Sol de medianoche",
    uv_low: "Bajo",
    uv_moderate: "Moderado",
    uv_high: "Alto",
    uv_very_high: "Muy alto",
    uv_extreme: "Extremo",
    entity_missing: "Entidad meteorológica no encontrada: {entity}",
    no_entity: "Selecciona una entidad meteorológica en los ajustes de la tarjeta para empezar.",
    hourly_missing: "No hay previsión por horas disponible para este día.",
    graph_label: "Previsión por horas. Usa las flechas para recorrer las horas.",
    back_to_now: "Volver al tiempo actual",
    open_details: "Abrir detalles del tiempo",
    cond_sunny: "Soleado",
    "cond_clear-night": "Noche despejada",
    cond_partlycloudy: "Parcialmente nublado",
    cond_cloudy: "Nublado",
    cond_fog: "Niebla",
    cond_rainy: "Lluvia",
    cond_pouring: "Lluvia intensa",
    cond_lightning: "Tormenta",
    "cond_lightning-rainy": "Tormenta con lluvia",
    cond_snowy: "Nieve",
    "cond_snowy-rainy": "Aguanieve",
    cond_hail: "Granizo",
    cond_windy: "Ventoso",
    "cond_windy-variant": "Ventoso y nublado",
    cond_exceptional: "Excepcional",
    cond_unavailable: "No disponible",
    cond_unknown: "Desconocido",
    editor_entity: "Entidad meteorológica",
    editor_name: "Nombre visible",
    editor_extra_name: "Nombre visible",
    editor_show_metrics: "Métricas",
    editor_show_hourly: "Gráfico por horas",
    editor_show_daily: "Previsión diaria",
    editor_metrics: "Métricas visibles",
    editor_hours_to_show: "Horas mostradas",
    editor_forecast_days: "Días de previsión",
    editor_decimals: "Decimales de temperatura",
    editor_sky_height: "Altura del cielo",
    editor_scenery: "Paisaje",
    editor_quality: "Calidad gráfica",
    editor_animations: "Animaciones",
    editor_parallax: "Efecto paralaje",
    section_content: "Previsión y métricas",
    section_sky: "Cielo y atmósfera",
    section_sensors: "Sensores personalizados",
    section_extra: "Entidades adicionales",
    editor_extra_ids: "Entidades del panel de pared",
    section_interactions: "Interacciones",
    editor_tap_action: "Comportamiento al tocar",
    helper_tap_action: "Se ejecuta al tocar el cielo. Las métricas, las entidades adicionales y la previsión mantienen sus propias interacciones.",
    helper_extra_ids: "Hasta 6 entidades sobre el cielo, además del tiempo. Toca una para abrir sus detalles.",
    editor_extra_icon: "Icono",
    editor_temperature: "Temperatura",
    editor_wind_speed: "Velocidad del viento",
    editor_wind_bearing: "Dirección del viento",
    scenery_mountains: "Montañas",
    scenery_hills: "Colinas",
    scenery_none: "Horizonte abierto",
    quality_auto: "Automática",
    quality_low: "Baja (ahorro de batería)",
    quality_medium: "Equilibrada",
    quality_high: "Alta",
    quality_cinema: "Cine (dispositivos potentes)",
    quality_epic: "Épica (beta, dispositivos potentes)",
    helper_name: "Déjalo vacío para usar el nombre de la entidad meteorológica.",
    helper_metrics: "Solo se muestran las métricas proporcionadas por la entidad meteorológica seleccionada.",
    helper_quality: "Automática ajusta el detalle gráfico para mantener la fluidez en cualquier dispositivo.",
    helper_animations: "Cuando están desactivadas, Cielo muestra una imagen fija nítida actualizada cada minuto.",
    helper_parallax: "Desplaza con suavidad los planos del paisaje al mover el puntero sobre el cielo.",
    editor_veil: "Velo de texto",
    helper_veil: "Atenúa con suavidad los cielos claros de día detrás del texto para mantenerlo legible.",
    editor_metrics_blur: "Métricas esmeriladas",
    helper_metrics_blur: "Desenfoca el cielo detrás de las métricas, como los estilos de reloj de cristal.",
    editor_layout: "Diseño",
    layout_card: "Tarjeta",
    layout_kiosk: "Panel de pared",
    editor_show_clock: "Reloj y fecha",
    editor_clock_style: "Estilo del reloj",
    clock_style_minimal: "Minimal",
    clock_style_stack: "Apilado",
    clock_style_flip: "Solapas",
    clock_style_analog: "Analógico",
    editor_clock_size: "Tamaño del reloj",
    clock_size_small: "Pequeño",
    clock_size_medium: "Mediano",
    clock_size_large: "Grande",
    clock_size_xlarge: "Muy grande",
    editor_swap_clock: "Intercambiar reloj y temperatura",
    helper_swap_clock: "Coloca el reloj a la izquierda bajo el nombre, como en el panel de pared, y la temperatura a la derecha.",
    editor_weather_position: "Posición de la temperatura",
    weather_position_bottom: "Abajo",
    weather_position_top: "Arriba a la derecha",
    helper_layout: "Panel de pared convierte una vista de panel en una pantalla completa con cielo vivo, reloj grande y previsión translúcida.",
    editor_language: "Idioma",
    editor_time_format: "Formato de hora",
  },
  cs: {
    now: "Teď",
    today: "Dnes",
    tomorrow: "Zítra",
    feels_like: "Pocitově",
    high: "Max",
    low: "Min",
    humidity: "Vlhkost",
    wind: "Vítr",
    wind_gust: "Nárazy",
    precipitation: "Srážky",
    uv_index: "UV index",
    pressure: "Tlak",
    visibility: "Viditelnost",
    dew_point: "Rosný bod",
    cloud_coverage: "Oblačnost",
    sunrise: "Východ slunce",
    sunset: "Západ slunce",
    polar_night: "Polární noc",
    midnight_sun: "Půlnoční slunce",
    uv_low: "Nízký",
    uv_moderate: "Střední",
    uv_high: "Vysoký",
    uv_very_high: "Velmi vysoký",
    uv_extreme: "Extrémní",
    entity_missing: "Entita počasí nebyla nalezena: {entity}",
    no_entity: "Pro začátek vyberte v nastavení karty entitu počasí.",
    hourly_missing: "Hodinová předpověď pro tento den není k dispozici.",
    graph_label: "Hodinová předpověď. Mezi hodinami se posunete šipkami.",
    back_to_now: "Zpět na aktuální počasí",
    open_details: "Otevřít podrobnosti o počasí",
    cond_sunny: "Slunečno",
    "cond_clear-night": "Jasná noc",
    cond_partlycloudy: "Polojasno",
    cond_cloudy: "Oblačno",
    cond_fog: "Mlha",
    cond_rainy: "Déšť",
    cond_pouring: "Silný déšť",
    cond_lightning: "Bouřka",
    "cond_lightning-rainy": "Bouřka s deštěm",
    cond_snowy: "Sněžení",
    "cond_snowy-rainy": "Déšť se sněhem",
    cond_hail: "Krupobití",
    cond_windy: "Větrno",
    "cond_windy-variant": "Větrno a oblačno",
    cond_exceptional: "Výjimečné počasí",
    cond_unavailable: "Nedostupné",
    cond_unknown: "Neznámé",
    editor_entity: "Entita počasí",
    editor_name: "Zobrazovaný název",
    editor_extra_name: "Zobrazovaný název",
    editor_show_metrics: "Údaje",
    editor_show_hourly: "Hodinový graf",
    editor_show_daily: "Denní předpověď",
    editor_metrics: "Zobrazené údaje",
    editor_hours_to_show: "Počet hodin",
    editor_forecast_days: "Počet dní předpovědi",
    editor_decimals: "Desetinná místa teploty",
    editor_sky_height: "Výška oblohy",
    editor_scenery: "Krajina",
    editor_quality: "Kvalita vykreslování",
    editor_animations: "Animace",
    editor_parallax: "Paralaxa podle ukazatele",
    section_content: "Předpověď a údaje",
    section_sky: "Obloha a atmosféra",
    section_sensors: "Vlastní senzory",
    section_extra: "Další entity",
    editor_extra_ids: "Entity na nástěnném panelu",
    section_interactions: "Interakce",
    editor_tap_action: "Akce při klepnutí",
    helper_tap_action: "Spustí se klepnutím na oblohu. Údaje, další entity a předpověď si zachovávají vlastní interakce.",
    helper_extra_ids: "Až 6 entit zobrazených na obloze spolu s počasím. Klepnutím otevřete jejich podrobnosti.",
    editor_extra_icon: "Ikona",
    editor_temperature: "Teplota",
    editor_wind_speed: "Rychlost větru",
    editor_wind_bearing: "Směr větru",
    scenery_mountains: "Hory",
    scenery_hills: "Kopce",
    scenery_none: "Otevřený obzor",
    quality_auto: "Automatická",
    quality_low: "Nízká (šetří baterii)",
    quality_medium: "Vyvážená",
    quality_high: "Vysoká",
    quality_cinema: "Kino (výkonná zařízení)",
    quality_epic: "Epická (beta, výkonná zařízení)",
    helper_name: "Ponechte prázdné, chcete-li použít název entity počasí.",
    helper_metrics: "Zobrazí se pouze údaje, které poskytuje vybraná entita počasí.",
    helper_quality: "Automatická úroveň přizpůsobí detail vykreslování tak, aby pohyb zůstal plynulý na každém zařízení.",
    helper_animations: "Když jsou vypnuté, Cielo zobrazí ostrý statický snímek obnovovaný každou minutu.",
    helper_parallax: "Při pohybu ukazatele po obloze se vrstvy krajiny jemně posouvají.",
    editor_veil: "Závoj pod textem",
    helper_veil: "Přes den jemně ztmaví světlou oblohu za textem, aby zůstal dobře čitelný.",
    editor_metrics_blur: "Matné údaje",
    helper_metrics_blur: "Rozostří oblohu za údaji, stejně jako skleněné styly hodin.",
    editor_layout: "Rozvržení",
    layout_card: "Karta",
    layout_kiosk: "Nástěnný panel",
    editor_show_clock: "Hodiny a datum",
    editor_clock_style: "Styl hodin",
    clock_style_minimal: "Minimalistický",
    clock_style_stack: "Nad sebou",
    clock_style_flip: "Překlápěcí",
    clock_style_analog: "Analogový",
    editor_clock_size: "Velikost hodin",
    clock_size_small: "Malá",
    clock_size_medium: "Střední",
    clock_size_large: "Velká",
    clock_size_xlarge: "Extra velká",
    editor_swap_clock: "Prohodit hodiny a teplotu",
    helper_swap_clock: "Umístí hodiny vlevo pod název, jako na nástěnném panelu, a teplotu vpravo.",
    editor_weather_position: "Umístění teploty",
    weather_position_bottom: "Dole",
    weather_position_top: "Vpravo nahoře",
    helper_layout: "Nástěnný panel promění zobrazení typu Panel v celoobrazovkovou živou oblohu s velkými hodinami a průsvitnou předpovědí.",
    editor_language: "Jazyk",
    editor_time_format: "Formát času",
  },
  nb: {
    now: "Nå",
    today: "I dag",
    tomorrow: "I morgen",
    feels_like: "Føles som",
    high: "Maks",
    low: "Min",
    humidity: "Luftfuktighet",
    wind: "Vind",
    wind_gust: "Vindkast",
    precipitation: "Nedbør",
    uv_index: "UV-indeks",
    pressure: "Lufttrykk",
    visibility: "Sikt",
    dew_point: "Duggpunkt",
    cloud_coverage: "Skydekke",
    sunrise: "Soloppgang",
    sunset: "Solnedgang",
    polar_night: "Mørketid",
    midnight_sun: "Midnattssol",
    uv_low: "Lav",
    uv_moderate: "Moderat",
    uv_high: "Høy",
    uv_very_high: "Svært høy",
    uv_extreme: "Ekstrem",
    entity_missing: "Fant ikke værentiteten: {entity}",
    no_entity: "Velg en værentitet i kortinnstillingene for å komme i gang.",
    hourly_missing: "Timevarsel er ikke tilgjengelig for denne dagen.",
    graph_label: "Timevarsel. Bruk piltastene for å bla gjennom timene.",
    back_to_now: "Tilbake til været nå",
    open_details: "Åpne værdetaljer",
    cond_sunny: "Sol",
    "cond_clear-night": "Klart",
    cond_partlycloudy: "Delvis skyet",
    cond_cloudy: "Skyet",
    cond_fog: "Tåke",
    cond_rainy: "Regn",
    cond_pouring: "Kraftig regn",
    cond_lightning: "Tordenvær",
    "cond_lightning-rainy": "Tordenvær med regn",
    cond_snowy: "Snø",
    "cond_snowy-rainy": "Sludd",
    cond_hail: "Hagl",
    cond_windy: "Vindfullt",
    "cond_windy-variant": "Vindfullt og skyet",
    cond_exceptional: "Uvanlig vær",
    cond_unavailable: "Utilgjengelig",
    cond_unknown: "Ukjent",
    editor_entity: "Værentitet",
    editor_name: "Visningsnavn",
    editor_extra_name: "Visningsnavn",
    editor_show_metrics: "Målinger",
    editor_show_hourly: "Timegraf",
    editor_show_daily: "Dagsprognose",
    editor_metrics: "Synlige målinger",
    editor_hours_to_show: "Timer i grafen",
    editor_forecast_days: "Prognosedager",
    editor_decimals: "Desimaler på temperatur",
    editor_sky_height: "Himmelhøyde",
    editor_scenery: "Landskap",
    editor_quality: "Renderingskvalitet",
    editor_animations: "Animasjoner",
    editor_parallax: "Parallakse med peker",
    section_content: "Prognose og målinger",
    section_sky: "Himmel og atmosfære",
    section_sensors: "Egendefinerte sensorer",
    section_extra: "Ekstra entiteter",
    editor_extra_ids: "Entiteter på veggpanelet",
    section_interactions: "Interaksjoner",
    editor_tap_action: "Trykkhandling",
    helper_tap_action: "Kjøres når du trykker på himmelen. Målinger, ekstra entiteter og prognosen beholder sine egne interaksjoner.",
    helper_extra_ids: "Opptil 6 entiteter over himmelen, i tillegg til været. Trykk på en for å åpne detaljene.",
    editor_extra_icon: "Ikon",
    editor_temperature: "Temperatur",
    editor_wind_speed: "Vindhastighet",
    editor_wind_bearing: "Vindretning",
    scenery_mountains: "Fjell",
    scenery_hills: "Åser",
    scenery_none: "Åpen horisont",
    quality_auto: "Automatisk",
    quality_low: "Lav (strømsparing)",
    quality_medium: "Balansert",
    quality_high: "Høy",
    quality_cinema: "Kino (kraftige enheter)",
    quality_epic: "Episk (beta, kraftige enheter)",
    helper_name: "La stå tomt for å bruke navnet til værentiteten.",
    helper_metrics: "Bare målinger som leveres av den valgte værentiteten vises.",
    helper_quality: "Automatisk tilpasser detaljnivået slik at bevegelsen forblir jevn på alle enheter.",
    helper_animations: "Når dette er av, viser Cielo et skarpt stillbilde som oppdateres hvert minutt.",
    helper_parallax: "Skyver landskapslagene forsiktig når pekeren beveger seg over himmelen.",
    editor_veil: "Slør bak teksten",
    helper_veil: "Demper lys daghimmel forsiktig bak teksten, slik at den forblir lett å lese.",
    editor_metrics_blur: "Frostede målinger",
    helper_metrics_blur: "Gjør himmelen bak målingene uskarp, som glassstilene for klokken.",
    editor_layout: "Oppsett",
    layout_card: "Kort",
    layout_kiosk: "Veggpanel",
    editor_show_clock: "Klokke og dato",
    editor_clock_style: "Klokkestil",
    clock_style_minimal: "Minimal",
    clock_style_stack: "Stablet",
    clock_style_flip: "Flipp",
    clock_style_analog: "Analog",
    editor_clock_size: "Klokkestørrelse",
    clock_size_small: "Liten",
    clock_size_medium: "Middels",
    clock_size_large: "Stor",
    clock_size_xlarge: "Ekstra stor",
    editor_swap_clock: "Bytt plass på klokke og temperatur",
    helper_swap_clock: "Viser klokken til venstre under navnet, som på veggpanelet, og temperaturen til høyre.",
    editor_weather_position: "Plassering av temperatur",
    weather_position_bottom: "Nederst",
    weather_position_top: "Øverst til høyre",
    helper_layout: "Veggpanel gjør en panelvisning om til en fullskjerm med levende himmel, stor klokke og gjennomsiktig prognose.",
    editor_language: "Språk",
    editor_time_format: "Tidsformat",
  },
  sv: {
    now: "Nu",
    today: "Idag",
    tomorrow: "Imorgon",
    feels_like: "Känns som",
    high: "Högst",
    low: "Lägst",
    humidity: "Luftfuktighet",
    wind: "Vind",
    wind_gust: "Vindbyar",
    precipitation: "Nederbörd",
    uv_index: "UV-index",
    pressure: "Lufttryck",
    visibility: "Sikt",
    dew_point: "Daggpunkt",
    cloud_coverage: "Molntäcke",
    sunrise: "Soluppgång",
    sunset: "Solnedgång",
    polar_night: "Polarnatt",
    midnight_sun: "Midnattssol",
    uv_low: "Låg",
    uv_moderate: "Måttlig",
    uv_high: "Hög",
    uv_very_high: "Mycket hög",
    uv_extreme: "Extrem",
    entity_missing: "Väderentiteten hittades inte: {entity}",
    no_entity: "Välj en väderentitet i kortinställningarna för att komma igång.",
    hourly_missing: "Timprognos är inte tillgänglig för den här dagen.",
    graph_label: "Timprognos. Använd piltangenterna för att bläddra mellan timmarna.",
    back_to_now: "Tillbaka till vädret just nu",
    open_details: "Öppna väderdetaljer",
    cond_sunny: "Soligt",
    "cond_clear-night": "Klart",
    cond_partlycloudy: "Delvis molnigt",
    cond_cloudy: "Molnigt",
    cond_fog: "Dimma",
    cond_rainy: "Regn",
    cond_pouring: "Kraftigt regn",
    cond_lightning: "Åska",
    "cond_lightning-rainy": "Åska och regn",
    cond_snowy: "Snö",
    "cond_snowy-rainy": "Snöblandat regn",
    cond_hail: "Hagel",
    cond_windy: "Blåsigt",
    "cond_windy-variant": "Blåsigt och molnigt",
    cond_exceptional: "Exceptionellt",
    cond_unavailable: "Otillgänglig",
    cond_unknown: "Okänd",
    editor_entity: "Väderentitet",
    editor_name: "Visningsnamn",
    editor_extra_name: "Visningsnamn",
    editor_show_metrics: "Mätvärden",
    editor_show_hourly: "Timgraf",
    editor_show_daily: "Dagsprognos",
    editor_metrics: "Synliga mätvärden",
    editor_hours_to_show: "Timmar som visas",
    editor_forecast_days: "Prognosdagar",
    editor_decimals: "Decimaler för temperatur",
    editor_sky_height: "Himlens höjd",
    editor_scenery: "Landskap",
    editor_quality: "Renderingskvalitet",
    editor_animations: "Animationer",
    editor_parallax: "Pekarparallax",
    section_content: "Prognos och mätvärden",
    section_sky: "Himmel och atmosfär",
    section_sensors: "Anpassade sensorer",
    section_extra: "Extra entiteter",
    editor_extra_ids: "Entiteter på väggpanelen",
    section_interactions: "Interaktioner",
    editor_tap_action: "Tryckbeteende",
    helper_tap_action: "Körs när du trycker på himlen. Mätvärden, extra entiteter och prognosen behåller sina egna interaktioner.",
    helper_extra_ids: "Upp till 6 entiteter över himlen, utöver vädret. Tryck på en för att öppna detaljerna.",
    editor_extra_icon: "Ikon",
    editor_temperature: "Temperatur",
    editor_wind_speed: "Vindhastighet",
    editor_wind_bearing: "Vindriktning",
    scenery_mountains: "Berg",
    scenery_hills: "Kullar",
    scenery_none: "Öppen horisont",
    quality_auto: "Automatisk",
    quality_low: "Låg (batterisparläge)",
    quality_medium: "Balanserad",
    quality_high: "Hög",
    quality_cinema: "Cinema (kraftfulla enheter)",
    quality_epic: "Episk (beta, kraftfulla enheter)",
    helper_name: "Lämna tomt för att använda väderentitetens namn.",
    helper_metrics: "Endast mätvärden som tillhandahålls av den valda väderentiteten visas.",
    helper_quality: "Automatisk anpassar renderingsdetaljerna så att rörelserna förblir jämna på alla enheter.",
    helper_animations: "När den är avstängd visar Cielo en skarp stillbild som uppdateras varje minut.",
    helper_parallax: "Förskjuter landskapslagren försiktigt när pekaren rör sig över himlen.",
    editor_veil: "Textslöja",
    helper_veil: "Skuggar ljusa dagshimlar försiktigt bakom texten så att den förblir läsbar.",
    editor_metrics_blur: "Frostade mätvärden",
    helper_metrics_blur: "Suddar himlen bakom mätvärdesbrickorna, som glasklockorna.",
    editor_layout: "Layout",
    layout_card: "Kort",
    layout_kiosk: "Väggpanel",
    editor_show_clock: "Klocka och datum",
    editor_clock_style: "Klockstil",
    clock_style_minimal: "Minimal",
    clock_style_stack: "Staplad",
    clock_style_flip: "Flip",
    clock_style_analog: "Analog",
    editor_clock_size: "Klockstorlek",
    clock_size_small: "Liten",
    clock_size_medium: "Medel",
    clock_size_large: "Stor",
    clock_size_xlarge: "Extra stor",
    editor_swap_clock: "Byt plats på klocka och temperatur",
    helper_swap_clock: "Visar klockan till vänster under namnet, som på väggpanelen, och temperaturen till höger.",
    editor_weather_position: "Temperaturens placering",
    weather_position_bottom: "Nederst",
    weather_position_top: "Uppe till höger",
    helper_layout: "Väggpanel förvandlar en panelvy till en levande helskärmshimmel med stor klocka och genomskinlig prognos.",
    editor_language: "Språk",
    editor_time_format: "Tidsformat",
  },
  bg: {
    now: "Сега",
    today: "Днес",
    tomorrow: "Утре",
    feels_like: "Усеща се като",
    high: "Макс.",
    low: "Мин.",
    humidity: "Влажност",
    wind: "Вятър",
    wind_gust: "Пориви",
    precipitation: "Валежи",
    uv_index: "УВ индекс",
    pressure: "Налягане",
    visibility: "Видимост",
    dew_point: "Точка на оросяване",
    cloud_coverage: "Облачност",
    sunrise: "Изгрев",
    sunset: "Залез",
    polar_night: "Полярна нощ",
    midnight_sun: "Полярен ден",
    uv_low: "Нисък",
    uv_moderate: "Умерен",
    uv_high: "Висок",
    uv_very_high: "Много висок",
    uv_extreme: "Екстремен",
    entity_missing: "Обектът за времето не е намерен: {entity}",
    no_entity: "Изберете обект за времето в настройките на картата, за да започнете.",
    hourly_missing: "Няма почасова прогноза за този ден.",
    graph_label: "Почасова прогноза. Използвайте клавишите със стрелки, за да се придвижвате по часовете.",
    back_to_now: "Към времето в момента",
    open_details: "Отваряне на подробности за времето",
    cond_sunny: "Слънчево",
    "cond_clear-night": "Ясна нощ",
    cond_partlycloudy: "Частична облачност",
    cond_cloudy: "Облачно",
    cond_fog: "Мъгла",
    cond_rainy: "Дъжд",
    cond_pouring: "Проливен дъжд",
    cond_lightning: "Гръмотевична буря",
    "cond_lightning-rainy": "Гръмотевична буря с дъжд",
    cond_snowy: "Сняг",
    "cond_snowy-rainy": "Дъжд и сняг",
    cond_hail: "Градушка",
    cond_windy: "Ветровито",
    "cond_windy-variant": "Ветровито и облачно",
    cond_exceptional: "Екстремни условия",
    cond_unavailable: "Недостъпно",
    cond_unknown: "Неизвестно",
    editor_entity: "Обект за времето",
    editor_name: "Име",
    editor_extra_name: "Име",
    editor_show_metrics: "Показатели",
    editor_show_hourly: "Почасова графика",
    editor_show_daily: "Дневна прогноза",
    editor_metrics: "Видими показатели",
    editor_hours_to_show: "Брой часове",
    editor_forecast_days: "Брой дни",
    editor_decimals: "Десетични знаци за температурата",
    editor_sky_height: "Височина на прозореца",
    editor_scenery: "Пейзаж",
    editor_quality: "Качество на изобразяване",
    editor_animations: "Анимации",
    editor_parallax: "Паралакс при движение на показалеца",
    section_content: "Прогноза и показатели",
    section_sky: "Небе и атмосфера",
    section_sensors: "Потребителски сензори",
    section_extra: "Допълнителни обекти",
    editor_extra_ids: "Обекти на стенния панел",
    section_interactions: "Взаимодействия",
    editor_tap_action: "Действие при докосване",
    helper_tap_action: "Изпълнява се при докосване на небето. Показателите, допълнителните обекти и прогнозата запазват своите взаимодействия.",
    helper_extra_ids: "До 6 обекта върху небето, в допълнение към времето. Докоснете обект, за да отворите подробностите.",
    editor_extra_icon: "Икона",
    editor_temperature: "Температура",
    editor_wind_speed: "Скорост на вятъра",
    editor_wind_bearing: "Посока на вятъра",
    scenery_mountains: "Планини",
    scenery_hills: "Хълмове",
    scenery_none: "Открит хоризонт",
    quality_auto: "Автоматично",
    quality_low: "Ниско (пести батерията)",
    quality_medium: "Балансирано",
    quality_high: "Високо",
    quality_cinema: "Кино (за мощни устройства)",
    quality_epic: "Епично (бета, за мощни устройства)",
    helper_name: "Оставете празно, за да се използва името на обекта за времето.",
    helper_metrics: "Показват се само показателите, предоставени от избрания обект за времето.",
    helper_quality: "Автоматичният режим настройва детайлността, така че движението да е плавно на всяко устройство.",
    helper_animations: "Когато са изключени, Cielo показва ясен неподвижен кадър, който се обновява всяка минута.",
    helper_parallax: "Леко измества слоевете на пейзажа, докато показалецът се движи по небето.",
    editor_veil: "Затъмняване зад текста",
    helper_veil: "Леко затъмнява яркото дневно небе зад текста, за да се чете лесно.",
    editor_metrics_blur: "Матиран фон на показателите",
    helper_metrics_blur: "Размива небето зад показателите, както при стъклените стилове на часовника.",
    editor_layout: "Оформление",
    layout_card: "Карта",
    layout_kiosk: "Стенен панел",
    editor_show_clock: "Часовник и дата",
    editor_clock_style: "Стил на часовника",
    clock_style_minimal: "Минималистичен",
    clock_style_stack: "На два реда",
    clock_style_flip: "С прелистване",
    clock_style_analog: "Аналогов",
    editor_clock_size: "Размер на часовника",
    clock_size_small: "Малък",
    clock_size_medium: "Среден",
    clock_size_large: "Голям",
    clock_size_xlarge: "Много голям",
    editor_swap_clock: "Размяна на часовника и температурата",
    helper_swap_clock: "Поставя часовника вляво под името, както на стенния панел, а температурата вдясно.",
    editor_weather_position: "Позиция на температурата",
    weather_position_bottom: "Долу",
    weather_position_top: "Горе вдясно",
    helper_layout: "Стенният панел превръща изгледа тип „Панел“ в живо небе на цял екран с голям часовник и полупрозрачна прогноза.",
    editor_language: "Език",
    editor_time_format: "Формат на часа",
  },
  hu: {
    now: "Most",
    today: "Ma",
    tomorrow: "Holnap",
    feels_like: "Hőérzet",
    high: "Max",
    low: "Min",
    humidity: "Páratartalom",
    wind: "Szél",
    wind_gust: "Széllökések",
    precipitation: "Csapadék",
    uv_index: "UV-index",
    pressure: "Légnyomás",
    visibility: "Látótávolság",
    dew_point: "Harmatpont",
    cloud_coverage: "Felhőzet",
    sunrise: "Napkelte",
    sunset: "Napnyugta",
    polar_night: "Sarki éjszaka",
    midnight_sun: "Éjféli nap",
    uv_low: "Alacsony",
    uv_moderate: "Mérsékelt",
    uv_high: "Magas",
    uv_very_high: "Nagyon magas",
    uv_extreme: "Extrém",
    entity_missing: "Az időjárási entitás nem található: {entity}",
    no_entity: "A kezdéshez válassz egy időjárási entitást a kártya beállításaiban.",
    hourly_missing: "Erre a napra nem érhető el óránkénti előrejelzés.",
    graph_label: "Óránkénti előrejelzés. A nyílakkal válthatsz az órák között.",
    back_to_now: "Vissza az aktuális időjáráshoz",
    open_details: "Időjárási részletek megnyitása",
    cond_sunny: "Napos",
    "cond_clear-night": "Derült éjszaka",
    cond_partlycloudy: "Részben felhős",
    cond_cloudy: "Felhős",
    cond_fog: "Ködös",
    cond_rainy: "Eső",
    cond_pouring: "Heves esőzés",
    cond_lightning: "Zivatar",
    "cond_lightning-rainy": "Zivatar esővel",
    cond_snowy: "Havazás",
    "cond_snowy-rainy": "Havas eső",
    cond_hail: "Jégeső",
    cond_windy: "Szeles",
    "cond_windy-variant": "Szeles és felhős",
    cond_exceptional: "Rendkívüli időjárás",
    cond_unavailable: "Nem elérhető",
    cond_unknown: "Ismeretlen",
    editor_entity: "Időjárás entitás",
    editor_name: "Megjelenített név",
    editor_extra_name: "Megjelenített név",
    editor_show_metrics: "Meteorológiai adatok",
    editor_show_hourly: "Óránkénti grafikon",
    editor_show_daily: "Napi előrejelzés",
    editor_metrics: "Megjelenített adatok",
    editor_hours_to_show: "Megjelenített órák száma",
    editor_forecast_days: "Előrejelzési napok száma",
    editor_decimals: "Hőmérséklet tizedesjegyei",
    editor_sky_height: "Égbolt magassága",
    editor_scenery: "Táj",
    editor_quality: "Megjelenítési minőség",
    editor_animations: "Animációk",
    editor_parallax: "Parallaxis hatás",
    section_content: "Előrejelzés és meteorológiai adatok",
    section_sky: "Égbolt és légkör",
    section_sensors: "Egyéni szenzorok",
    section_extra: "További entitások",
    editor_extra_ids: "Entitások a fali kijelzőn",
    section_interactions: "Interakciók",
    editor_tap_action: "Koppintási művelet",
    helper_tap_action: "Az égboltra koppintva fut le. A meteorológiai adatok, a további entitások és az előrejelzés megőrzik saját interakcióikat.",
    helper_extra_ids: "Legfeljebb 6 entitás az égbolt felett, az időjárás mellett. Koppintson egyre a részletek megnyitásához.",
    editor_extra_icon: "Ikon",
    editor_temperature: "Hőmérséklet",
    editor_wind_speed: "Szélsebesség",
    editor_wind_bearing: "Szélirány",
    scenery_mountains: "Hegyek",
    scenery_hills: "Dombok",
    scenery_none: "Nyílt horizont",
    quality_auto: "Automatikus",
    quality_low: "Alacsony (energiatakarékos)",
    quality_medium: "Kiegyensúlyozott",
    quality_high: "Magas",
    quality_cinema: "Mozi (nagy teljesítményű eszközökhöz)",
    quality_epic: "Epikus (béta, nagy teljesítményű eszközökhöz)",
    helper_name: "Hagyd üresen az időjárási entitás nevének használatához.",
    helper_metrics: "Csak a kiválasztott időjárási entitás által biztosított adatok jelennek meg.",
    helper_quality: "Az automatikus beállítás a megjelenítés részletességét az eszköz teljesítményéhez igazítja a folyamatos animáció érdekében.",
    helper_animations: "Kikapcsolt állapotban a Cielo percenként frissülő, éles állóképet jelenít meg.",
    helper_parallax: "Az egérmutató mozgásakor finoman elmozdítja a tájkép rétegeit.",
    editor_veil: "Szövegfátyol",
    helper_veil: "Nappal finoman sötétíti a világos eget a szöveg mögött a jobb olvashatóság érdekében.",
    editor_metrics_blur: "Matt adatok",
    helper_metrics_blur: "Elmossa az eget az adatok mögött, mint az üveg órastílusoknál.",
    editor_layout: "Elrendezés",
    layout_card: "Kártya",
    layout_kiosk: "Fali kijelző",
    editor_show_clock: "Óra és dátum",
    editor_clock_style: "Óra stílusa",
    clock_style_minimal: "Minimalista",
    clock_style_stack: "Egymás alatti",
    clock_style_flip: "Lapozós",
    clock_style_analog: "Analóg",
    editor_clock_size: "Óra mérete",
    clock_size_small: "Kicsi",
    clock_size_medium: "Közepes",
    clock_size_large: "Nagy",
    clock_size_xlarge: "Extra nagy",
    editor_swap_clock: "Óra és hőmérséklet felcserélése",
    helper_swap_clock: "Az órát balra, a név alá teszi, mint a fali kijelzőn, a hőmérsékletet pedig jobbra.",
    editor_weather_position: "Hőmérséklet helye",
    weather_position_bottom: "Lent",
    weather_position_top: "Fent jobbra",
    helper_layout: "A fali kijelző a panelnézetet teljes képernyős, animált égbolttá alakítja nagy órával és áttetsző előrejelzési szekcióval.",
    editor_language: "Nyelv",
    editor_time_format: "Időformátum",
  },
  pl: {
    now: "Teraz",
    today: "Dziś",
    tomorrow: "Jutro",
    feels_like: "Odczuwalna",
    high: "Maks.",
    low: "Min.",
    humidity: "Wilgotność",
    wind: "Wiatr",
    wind_gust: "Porywy wiatru",
    precipitation: "Opady",
    uv_index: "Indeks UV",
    pressure: "Ciśnienie",
    visibility: "Widoczność",
    dew_point: "Punkt rosy",
    cloud_coverage: "Zachmurzenie",
    sunrise: "Wschód słońca",
    sunset: "Zachód słońca",
    polar_night: "Noc polarna",
    midnight_sun: "Dzień polarny",
    uv_low: "Niski",
    uv_moderate: "Umiarkowany",
    uv_high: "Wysoki",
    uv_very_high: "Bardzo wysoki",
    uv_extreme: "Ekstremalny",
    entity_missing: "Nie znaleziono encji pogodowej {entity}.",
    no_entity: "Aby rozpocząć, wybierz encję pogodową w ustawieniach karty.",
    hourly_missing: "Brak prognozy godzinowej na ten dzień.",
    graph_label: "Prognoza godzinowa. Użyj klawiszy strzałek, aby przechodzić między godzinami.",
    back_to_now: "Wróć do aktualnej pogody",
    open_details: "Pokaż szczegóły pogody",
    cond_sunny: "Słonecznie",
    "cond_clear-night": "Bezchmurna noc",
    cond_partlycloudy: "Częściowe zachmurzenie",
    cond_cloudy: "Pochmurno",
    cond_fog: "Mgła",
    cond_rainy: "Deszcz",
    cond_pouring: "Ulewa",
    cond_lightning: "Burza",
    "cond_lightning-rainy": "Burza z deszczem",
    cond_snowy: "Śnieg",
    "cond_snowy-rainy": "Deszcz ze śniegiem",
    cond_hail: "Grad",
    cond_windy: "Wietrznie",
    "cond_windy-variant": "Wietrznie i pochmurno",
    cond_exceptional: "Nietypowe warunki",
    cond_unavailable: "Dane niedostępne",
    cond_unknown: "Stan nieznany",
    editor_entity: "Encja pogodowa",
    editor_name: "Wyświetlana nazwa",
    editor_extra_name: "Wyświetlana nazwa",
    editor_show_metrics: "Parametry pogodowe",
    editor_show_hourly: "Wykres godzinowy",
    editor_show_daily: "Prognoza dzienna",
    editor_metrics: "Widoczne parametry",
    editor_hours_to_show: "Liczba godzin na wykresie",
    editor_forecast_days: "Liczba dni prognozy",
    editor_decimals: "Miejsca po przecinku dla temperatury",
    editor_sky_height: "Wysokość nieba",
    editor_scenery: "Krajobraz",
    editor_quality: "Jakość renderowania",
    editor_animations: "Animacje",
    editor_parallax: "Efekt paralaksy",
    section_content: "Prognoza i parametry pogodowe",
    section_sky: "Niebo i atmosfera",
    section_sensors: "Własne sensory",
    section_extra: "Dodatkowe encje",
    editor_extra_ids: "Encje na panelu ściennym",
    section_interactions: "Interakcje",
    editor_tap_action: "Akcja po dotknięciu",
    helper_tap_action: "Uruchamiana po dotknięciu nieba. Parametry, dodatkowe encje i prognoza zachowują własne interakcje.",
    helper_extra_ids: "Do 6 encji wyświetlanych na tle nieba, obok pogody. Dotknij encji, aby otworzyć szczegóły.",
    editor_extra_icon: "Ikona",
    editor_temperature: "Temperatura",
    editor_wind_speed: "Prędkość wiatru",
    editor_wind_bearing: "Kierunek wiatru",
    scenery_mountains: "Góry",
    scenery_hills: "Wzgórza",
    scenery_none: "Otwarty horyzont",
    quality_auto: "Automatyczna",
    quality_low: "Niska (oszczędzanie energii)",
    quality_medium: "Zrównoważona",
    quality_high: "Wysoka",
    quality_cinema: "Kinowa (wydajne urządzenia)",
    quality_epic: "Epicka (beta, wydajne urządzenia)",
    helper_name: "Pozostaw to pole puste, aby użyć nazwy encji pogodowej.",
    helper_metrics: "Wyświetlane są tylko parametry udostępniane przez wybraną encję pogodową.",
    helper_quality: "W trybie automatycznym Cielo dostosowuje poziom szczegółów, aby zachować płynność animacji na każdym urządzeniu.",
    helper_animations: "Po wyłączeniu animacji Cielo wyświetla nieruchomy obraz odświeżany co minutę.",
    helper_parallax: "Warstwy krajobrazu delikatnie przesuwają się wraz z ruchem wskaźnika po niebie.",
    editor_veil: "Cień za tekstem",
    helper_veil: "W dzień delikatnie przyciemnia jasne niebo za tekstem, aby zachować jego czytelność.",
    editor_metrics_blur: "Matowe parametry",
    helper_metrics_blur: "Rozmywa niebo za parametrami pogodowymi, jak w szklanych stylach zegara.",
    editor_layout: "Układ",
    layout_card: "Karta",
    layout_kiosk: "Panel ścienny",
    editor_show_clock: "Zegar i data",
    editor_clock_style: "Styl zegara",
    clock_style_minimal: "Minimalistyczny",
    clock_style_stack: "Godziny nad minutami",
    clock_style_flip: "Klapkowy",
    clock_style_analog: "Analogowy",
    editor_clock_size: "Rozmiar zegara",
    clock_size_small: "Mały",
    clock_size_medium: "Średni",
    clock_size_large: "Duży",
    clock_size_xlarge: "Bardzo duży",
    editor_swap_clock: "Zamień zegar i temperaturę",
    helper_swap_clock: "Umieszcza zegar po lewej pod nazwą, jak w panelu ściennym, a temperaturę po prawej.",
    editor_weather_position: "Położenie temperatury",
    weather_position_bottom: "Na dole",
    weather_position_top: "U góry po prawej",
    helper_layout: "W układzie „Panel ścienny” widok typu „Panel” wyświetla na całym ekranie animowane niebo, duży zegar i prognozę pogody na półprzezroczystym tle.",
    editor_language: "Język",
    editor_time_format: "Format czasu",
  },
  nl: {
    now: "Nu",
    today: "Vandaag",
    tomorrow: "Morgen",
    feels_like: "Voelt als",
    high: "Max",
    low: "Min",
    humidity: "Luchtvochtigheid",
    wind: "Wind",
    wind_gust: "Windstoten",
    precipitation: "Neerslag",
    uv_index: "UV-index",
    pressure: "Luchtdruk",
    visibility: "Zicht",
    dew_point: "Dauwpunt",
    cloud_coverage: "Bewolking",
    sunrise: "Zonsopkomst",
    sunset: "Zonsondergang",
    polar_night: "Poolnacht",
    midnight_sun: "Middernachtzon",
    uv_low: "Laag",
    uv_moderate: "Matig",
    uv_high: "Hoog",
    uv_very_high: "Zeer hoog",
    uv_extreme: "Extreem",
    entity_missing: "Weerentiteit niet gevonden: {entity}",
    no_entity: "Kies een weerentiteit in de kaartinstellingen om te beginnen.",
    hourly_missing: "Voor deze dag is geen verwachting per uur beschikbaar.",
    graph_label: "Verwachting per uur. Gebruik de pijltjestoetsen om door de uren te gaan.",
    back_to_now: "Terug naar het huidige weer",
    open_details: "Weerdetails openen",
    cond_sunny: "Zonnig",
    "cond_clear-night": "Heldere nacht",
    cond_partlycloudy: "Half bewolkt",
    cond_cloudy: "Bewolkt",
    cond_fog: "Mist",
    cond_rainy: "Regen",
    cond_pouring: "Zware regen",
    cond_lightning: "Onweer",
    "cond_lightning-rainy": "Onweer met regen",
    cond_snowy: "Sneeuw",
    "cond_snowy-rainy": "Natte sneeuw",
    cond_hail: "Hagel",
    cond_windy: "Winderig",
    "cond_windy-variant": "Winderig en bewolkt",
    cond_exceptional: "Uitzonderlijk",
    cond_unavailable: "Niet beschikbaar",
    cond_unknown: "Onbekend",
    editor_entity: "Weerentiteit",
    editor_name: "Weergavenaam",
    editor_extra_name: "Weergavenaam",
    editor_show_metrics: "Meetwaarden",
    editor_show_hourly: "Uurgrafiek",
    editor_show_daily: "Dagverwachting",
    editor_metrics: "Zichtbare meetwaarden",
    editor_hours_to_show: "Aantal uren",
    editor_forecast_days: "Aantal verwachtingsdagen",
    editor_decimals: "Decimalen temperatuur",
    editor_sky_height: "Hoogte van de lucht",
    editor_scenery: "Landschap",
    editor_quality: "Weergavekwaliteit",
    editor_animations: "Animaties",
    editor_parallax: "Parallax met aanwijzer",
    section_content: "Verwachting & meetwaarden",
    section_sky: "Lucht & atmosfeer",
    section_sensors: "Aangepaste sensoren",
    section_extra: "Extra entiteiten",
    editor_extra_ids: "Entiteiten op het wandpaneel",
    section_interactions: "Interacties",
    editor_tap_action: "Tikgedrag",
    helper_tap_action: "Wordt uitgevoerd wanneer je op de lucht tikt. Meetwaarden, extra entiteiten en de verwachting behouden hun eigen interacties.",
    helper_extra_ids: "Tot 6 entiteiten boven de lucht, naast het weer. Tik op een entiteit om de details te openen.",
    editor_extra_icon: "Pictogram",
    editor_temperature: "Temperatuur",
    editor_wind_speed: "Windsnelheid",
    editor_wind_bearing: "Windrichting",
    scenery_mountains: "Bergen",
    scenery_hills: "Heuvels",
    scenery_none: "Open horizon",
    quality_auto: "Automatisch",
    quality_low: "Laag (energiebesparend)",
    quality_medium: "Gebalanceerd",
    quality_high: "Hoog",
    quality_cinema: "Bioscoop (krachtige apparaten)",
    quality_epic: "Episch (bèta, krachtige apparaten)",
    helper_name: "Laat leeg om de naam van de weerentiteit te gebruiken.",
    helper_metrics: "Alleen meetwaarden die door de geselecteerde weerentiteit worden geleverd, worden weergegeven.",
    helper_quality: "Automatisch past het detailniveau aan zodat de beweging op elk apparaat vloeiend blijft.",
    helper_animations: "Uitgeschakeld toont Cielo een scherp stilstaand beeld dat elke minuut wordt ververst.",
    helper_parallax: "Verschuift de landschapslagen subtiel terwijl de aanwijzer over de lucht beweegt.",
    editor_veil: "Sluier achter tekst",
    helper_veil: "Maakt een lichte daglucht achter de tekst subtiel donkerder voor betere leesbaarheid.",
    editor_metrics_blur: "Matglazen meetwaarden",
    helper_metrics_blur: "Vervaagt de lucht achter de meetwaarden, zoals bij de glazen klokstijlen.",
    editor_layout: "Indeling",
    layout_card: "Kaart",
    layout_kiosk: "Wandpaneel",
    editor_show_clock: "Klok en datum",
    editor_clock_style: "Klokstijl",
    clock_style_minimal: "Minimaal",
    clock_style_stack: "Gestapeld",
    clock_style_flip: "Klapcijfers",
    clock_style_analog: "Analoog",
    editor_clock_size: "Klokgrootte",
    clock_size_small: "Klein",
    clock_size_medium: "Middel",
    clock_size_large: "Groot",
    clock_size_xlarge: "Extra groot",
    editor_swap_clock: "Klok en temperatuur omwisselen",
    helper_swap_clock: "Zet de klok links onder de naam, zoals op het wandpaneel, en de temperatuur rechts.",
    editor_weather_position: "Positie van de temperatuur",
    weather_position_bottom: "Onderaan",
    weather_position_top: "Rechtsboven",
    helper_layout: "Wandpaneel maakt van een paneelweergave een schermvullend display met levende lucht, grote klok en doorschijnende verwachting.",
    editor_language: "Taal",
    editor_time_format: "Tijdnotatie",
  },
  da: {
    now: "Nu",
    today: "I dag",
    tomorrow: "I morgen",
    feels_like: "Føles som",
    high: "Maks",
    low: "Min",
    humidity: "Luftfugtighed",
    wind: "Vind",
    wind_gust: "Vindstød",
    precipitation: "Nedbør",
    uv_index: "UV-indeks",
    pressure: "Lufttryk",
    visibility: "Sigtbarhed",
    dew_point: "Dugpunkt",
    cloud_coverage: "Skydække",
    sunrise: "Solopgang",
    sunset: "Solnedgang",
    polar_night: "Polarnat",
    midnight_sun: "Midnatssol",
    uv_low: "Lav",
    uv_moderate: "Moderat",
    uv_high: "Høj",
    uv_very_high: "Meget høj",
    uv_extreme: "Ekstrem",
    entity_missing: "Vejrentiteten blev ikke fundet: {entity}",
    no_entity: "Vælg en vejrentitet i kortets indstillinger for at komme i gang.",
    hourly_missing: "Timeprognose er ikke tilgængelig for denne dag.",
    graph_label: "Timeprognose. Brug piletasterne til at bladre gennem timerne.",
    back_to_now: "Tilbage til vejret nu",
    open_details: "Åbn vejrdetaljer",
    cond_sunny: "Solrigt",
    "cond_clear-night": "Klart",
    cond_partlycloudy: "Delvist overskyet",
    cond_cloudy: "Overskyet",
    cond_fog: "Tåge",
    cond_rainy: "Regn",
    cond_pouring: "Kraftig regn",
    cond_lightning: "Tordenvejr",
    "cond_lightning-rainy": "Tordenvejr og regn",
    cond_snowy: "Sne",
    "cond_snowy-rainy": "Slud",
    cond_hail: "Hagl",
    cond_windy: "Blæsende",
    "cond_windy-variant": "Blæsende og overskyet",
    cond_exceptional: "Usædvanligt vejr",
    cond_unavailable: "Utilgængelig",
    cond_unknown: "Ukendt",
    editor_entity: "Vejrentitet",
    editor_name: "Visningsnavn",
    editor_extra_name: "Visningsnavn",
    editor_show_metrics: "Målinger",
    editor_show_hourly: "Timegraf",
    editor_show_daily: "Dagsprognose",
    editor_metrics: "Synlige målinger",
    editor_hours_to_show: "Timer i grafen",
    editor_forecast_days: "Prognosedage",
    editor_decimals: "Decimaler på temperatur",
    editor_sky_height: "Himmelhøjde",
    editor_scenery: "Landskab",
    editor_quality: "Renderingskvalitet",
    editor_animations: "Animationer",
    editor_parallax: "Parallakse med markøren",
    section_content: "Prognose og målinger",
    section_sky: "Himmel og atmosfære",
    section_sensors: "Tilpassede sensorer",
    section_extra: "Ekstra entiteter",
    editor_extra_ids: "Entiteter på vægpanelet",
    section_interactions: "Interaktioner",
    editor_tap_action: "Trykhandling",
    helper_tap_action: "Køres, når du trykker på himlen. Målinger, ekstra entiteter og prognosen bevarer deres egne interaktioner.",
    helper_extra_ids: "Op til 6 entiteter over himlen, ud over vejret. Tryk på en for at åbne detaljerne.",
    editor_extra_icon: "Ikon",
    editor_temperature: "Temperatur",
    editor_wind_speed: "Vindhastighed",
    editor_wind_bearing: "Vindretning",
    scenery_mountains: "Bjerge",
    scenery_hills: "Bakker",
    scenery_none: "Åben horisont",
    quality_auto: "Automatisk",
    quality_low: "Lav (strømbesparende)",
    quality_medium: "Balanceret",
    quality_high: "Høj",
    quality_cinema: "Biograf (kraftige enheder)",
    quality_epic: "Episk (beta, kraftige enheder)",
    helper_name: "Lad feltet stå tomt for at bruge vejrentitetens navn.",
    helper_metrics: "Kun målinger, der leveres af den valgte vejrentitet, vises.",
    helper_quality: "Automatisk tilpasser detaljeniveauet, så bevægelserne forbliver jævne på alle enheder.",
    helper_animations: "Når animationer er slået fra, viser Cielo et skarpt stillbillede, der opdateres hvert minut.",
    helper_parallax: "Forskyder landskabslagene let, når markøren bevæger sig hen over himlen.",
    editor_veil: "Slør bag teksten",
    helper_veil: "Dæmper en lys daghimmel let bag teksten, så den forbliver let at læse.",
    editor_metrics_blur: "Frostede målinger",
    helper_metrics_blur: "Slører himlen bag målingerne, ligesom glasstilene for uret.",
    editor_layout: "Layout",
    layout_card: "Kort",
    layout_kiosk: "Vægpanel",
    editor_show_clock: "Ur og dato",
    editor_clock_style: "Urstil",
    clock_style_minimal: "Minimal",
    clock_style_stack: "Stablet",
    clock_style_flip: "Flip",
    clock_style_analog: "Analog",
    editor_clock_size: "Urstørrelse",
    clock_size_small: "Lille",
    clock_size_medium: "Mellem",
    clock_size_large: "Stor",
    clock_size_xlarge: "Ekstra stor",
    editor_swap_clock: "Byt om på ur og temperatur",
    helper_swap_clock: "Viser uret til venstre under navnet, som på vægpanelet, og temperaturen til højre.",
    editor_weather_position: "Placering af temperatur",
    weather_position_bottom: "Nederst",
    weather_position_top: "Øverst til højre",
    helper_layout: "Vægpanel gør en panelvisning til en fuldskærm med levende himmel, stort ur og gennemsigtig prognose.",
    editor_language: "Sprog",
    editor_time_format: "Tidsformat",
  },
  he: {
    now: "עכשיו",
    today: "היום",
    tomorrow: "מחר",
    feels_like: "מורגש כמו",
    high: "מקס׳",
    low: "מינ׳",
    humidity: "לחות",
    wind: "רוח",
    wind_gust: "משבים",
    precipitation: "משקעים",
    uv_index: "מדד UV",
    pressure: "לחץ אוויר",
    visibility: "ראות",
    dew_point: "נקודת טל",
    cloud_coverage: "כיסוי עננים",
    sunrise: "זריחה",
    sunset: "שקיעה",
    polar_night: "לילה קוטבי",
    midnight_sun: "שמש חצות",
    uv_low: "נמוך",
    uv_moderate: "בינוני",
    uv_high: "גבוה",
    uv_very_high: "גבוה מאוד",
    uv_extreme: "קיצוני",
    entity_missing: "ישות מזג האוויר לא נמצאה: {entity}",
    no_entity: "בחרו ישות מזג אוויר בהגדרות הכרטיס כדי להתחיל.",
    hourly_missing: "אין תחזית שעתית ליום זה.",
    graph_label: "תחזית שעתית. השתמשו במקשי החצים כדי לעבור בין השעות.",
    back_to_now: "חזרה למזג האוויר הנוכחי",
    open_details: "פתיחת פרטי מזג האוויר",
    cond_sunny: "שמשי",
    "cond_clear-night": "לילה בהיר",
    cond_partlycloudy: "מעונן חלקית",
    cond_cloudy: "מעונן",
    cond_fog: "ערפל",
    cond_rainy: "גשום",
    cond_pouring: "גשם חזק",
    cond_lightning: "סופת רעמים",
    "cond_lightning-rainy": "סופת רעמים וגשם",
    cond_snowy: "שלג",
    "cond_snowy-rainy": "גשם ושלג",
    cond_hail: "ברד",
    cond_windy: "סוער",
    "cond_windy-variant": "סוער ומעונן",
    cond_exceptional: "חריג",
    cond_unavailable: "לא זמין",
    cond_unknown: "לא ידוע",
    editor_entity: "ישות מזג אוויר",
    editor_name: "שם לתצוגה",
    editor_extra_name: "שם לתצוגה",
    editor_show_metrics: "מדדים",
    editor_show_hourly: "גרף שעתי",
    editor_show_daily: "תחזית יומית",
    editor_metrics: "מדדים מוצגים",
    editor_hours_to_show: "שעות בגרף",
    editor_forecast_days: "ימי תחזית",
    editor_decimals: "ספרות אחרי הנקודה בטמפרטורה",
    editor_sky_height: "גובה השמיים",
    editor_scenery: "נוף",
    editor_quality: "איכות רינדור",
    editor_animations: "אנימציות",
    editor_parallax: "פרלקסה לפי הסמן",
    section_content: "תחזית ומדדים",
    section_sky: "שמיים ואטמוספרה",
    section_sensors: "חיישנים מותאמים אישית",
    section_extra: "ישויות נוספות",
    editor_extra_ids: "ישויות בפאנל הקיר",
    section_interactions: "אינטראקציות",
    editor_tap_action: "פעולה בהקשה",
    helper_tap_action: "מופעלת בהקשה על השמיים. מדדים, ישויות נוספות והתחזית שומרים על האינטראקציות שלהם.",
    helper_extra_ids: "עד 6 ישויות מעל השמיים, בנוסף למזג האוויר. הקישו על ישות כדי לפתוח את הפרטים שלה.",
    editor_extra_icon: "סמל",
    editor_temperature: "טמפרטורה",
    editor_wind_speed: "מהירות רוח",
    editor_wind_bearing: "כיוון רוח",
    scenery_mountains: "הרים",
    scenery_hills: "גבעות",
    scenery_none: "אופק פתוח",
    quality_auto: "אוטומטית",
    quality_low: "נמוכה (חיסכון בסוללה)",
    quality_medium: "מאוזנת",
    quality_high: "גבוהה",
    quality_cinema: "קולנועית (מכשירים חזקים)",
    quality_epic: "אפית (בטא, מכשירים חזקים)",
    helper_name: "השאירו ריק כדי להשתמש בשם של ישות מזג האוויר.",
    helper_metrics: "מוצגים רק מדדים המסופקים על ידי ישות מזג האוויר שנבחרה.",
    helper_quality: "במצב אוטומטי רמת הפירוט מותאמת כדי לשמור על תנועה חלקה בכל מכשיר.",
    helper_animations: "כשהאנימציות כבויות, Cielo מציג תמונה סטטית חדה שמתעדכנת כל דקה.",
    helper_parallax: "מזיז בעדינות את שכבות הנוף כשהסמן נע על פני השמיים.",
    editor_veil: "הצללה מאחורי הטקסט",
    helper_veil: "מכהה בעדינות שמיים בהירים ביום מאחורי הטקסט כדי לשמור על קריאות.",
    editor_metrics_blur: "מדדים מטושטשים",
    helper_metrics_blur: "מטשטש את השמיים מאחורי המדדים, כמו סגנונות השעון מזכוכית.",
    editor_layout: "פריסה",
    layout_card: "כרטיס",
    layout_kiosk: "פאנל קיר",
    editor_show_clock: "שעון ותאריך",
    editor_clock_style: "סגנון שעון",
    clock_style_minimal: "מינימלי",
    clock_style_stack: "מוערם",
    clock_style_flip: "מתהפך",
    clock_style_analog: "אנלוגי",
    editor_clock_size: "גודל שעון",
    clock_size_small: "קטן",
    clock_size_medium: "בינוני",
    clock_size_large: "גדול",
    clock_size_xlarge: "גדול מאוד",
    editor_swap_clock: "החלפת השעון והטמפרטורה",
    helper_swap_clock: "מציב את השעון מימין מתחת לשם, כמו בפאנל הקיר, ואת הטמפרטורה משמאל.",
    editor_weather_position: "מיקום הטמפרטורה",
    weather_position_bottom: "למטה",
    weather_position_top: "למעלה משמאל",
    helper_layout: "פאנל קיר הופך תצוגת פאנל למסך מלא עם שמיים חיים, שעון גדול ותחזית שקופה למחצה.",
    editor_language: "שפה",
    editor_time_format: "פורמט זמן",
  },
  pt: {
    now: "Agora",
    today: "Hoje",
    tomorrow: "Amanhã",
    feels_like: "Sensação",
    high: "Máx",
    low: "Mín",
    humidity: "Humidade",
    wind: "Vento",
    wind_gust: "Rajadas",
    precipitation: "Precipitação",
    uv_index: "Índice UV",
    pressure: "Pressão",
    visibility: "Visibilidade",
    dew_point: "Ponto de orvalho",
    cloud_coverage: "Nebulosidade",
    sunrise: "Nascer do sol",
    sunset: "Pôr do sol",
    polar_night: "Noite polar",
    midnight_sun: "Sol da meia-noite",
    uv_low: "Baixo",
    uv_moderate: "Moderado",
    uv_high: "Alto",
    uv_very_high: "Muito alto",
    uv_extreme: "Extremo",
    entity_missing: "Entidade meteorológica não encontrada: {entity}",
    no_entity: "Selecione uma entidade meteorológica nas definições do cartão para começar.",
    hourly_missing: "A previsão horária não está disponível para este dia.",
    graph_label: "Previsão horária. Use as teclas de seta para percorrer as horas.",
    back_to_now: "Voltar ao tempo atual",
    open_details: "Abrir os detalhes do tempo",
    cond_sunny: "Céu limpo",
    "cond_clear-night": "Noite limpa",
    cond_partlycloudy: "Parcialmente nublado",
    cond_cloudy: "Nublado",
    cond_fog: "Nevoeiro",
    cond_rainy: "Chuva",
    cond_pouring: "Chuva forte",
    cond_lightning: "Trovoada",
    "cond_lightning-rainy": "Trovoada com chuva",
    cond_snowy: "Neve",
    "cond_snowy-rainy": "Chuva e neve",
    cond_hail: "Granizo",
    cond_windy: "Ventoso",
    "cond_windy-variant": "Ventoso e nublado",
    cond_exceptional: "Excecional",
    cond_unavailable: "Indisponível",
    cond_unknown: "Desconhecido",
    editor_entity: "Entidade meteorológica",
    editor_name: "Nome apresentado",
    editor_extra_name: "Nome apresentado",
    editor_show_metrics: "Métricas",
    editor_show_hourly: "Gráfico horário",
    editor_show_daily: "Previsão diária",
    editor_metrics: "Métricas visíveis",
    editor_hours_to_show: "Horas no gráfico",
    editor_forecast_days: "Dias de previsão",
    editor_decimals: "Casas decimais da temperatura",
    editor_sky_height: "Altura do céu",
    editor_scenery: "Paisagem",
    editor_quality: "Qualidade gráfica",
    editor_animations: "Animações",
    editor_parallax: "Efeito de paralaxe",
    section_content: "Previsão e métricas",
    section_sky: "Céu e atmosfera",
    section_sensors: "Sensores personalizados",
    section_extra: "Entidades extra",
    editor_extra_ids: "Entidades no painel de parede",
    section_interactions: "Interações",
    editor_tap_action: "Comportamento ao tocar",
    helper_tap_action: "É executada ao tocar no céu. As métricas, as entidades extra e a previsão mantêm as suas próprias interações.",
    helper_extra_ids: "Até 6 entidades sobre o céu, além do tempo. Toque numa para abrir os detalhes.",
    editor_extra_icon: "Ícone",
    editor_temperature: "Temperatura",
    editor_wind_speed: "Velocidade do vento",
    editor_wind_bearing: "Direção do vento",
    scenery_mountains: "Montanhas",
    scenery_hills: "Colinas",
    scenery_none: "Horizonte aberto",
    quality_auto: "Automática",
    quality_low: "Baixa (poupança de bateria)",
    quality_medium: "Equilibrada",
    quality_high: "Alta",
    quality_cinema: "Cinema (dispositivos potentes)",
    quality_epic: "Épica (beta, dispositivos potentes)",
    helper_name: "Deixe em branco para usar o nome da entidade meteorológica.",
    helper_metrics: "Apenas as métricas fornecidas pela entidade meteorológica selecionada são apresentadas.",
    helper_quality: "Automática adapta o detalhe gráfico para manter a fluidez em qualquer dispositivo.",
    helper_animations: "Quando desativadas, o Cielo mostra uma imagem fixa nítida, atualizada a cada minuto.",
    helper_parallax: "Desloca suavemente as camadas da paisagem quando o ponteiro passa pelo céu.",
    editor_veil: "Véu do texto",
    helper_veil: "Suaviza ligeiramente o céu claro durante o dia atrás do texto para manter a legibilidade.",
    editor_metrics_blur: "Métricas foscas",
    helper_metrics_blur: "Desfoca o céu atrás das métricas, como nos estilos de relógio em vidro.",
    editor_layout: "Disposição",
    layout_card: "Cartão",
    layout_kiosk: "Painel de parede",
    editor_show_clock: "Relógio e data",
    editor_clock_style: "Estilo do relógio",
    clock_style_minimal: "Minimalista",
    clock_style_stack: "Empilhado",
    clock_style_flip: "Flip",
    clock_style_analog: "Analógico",
    editor_clock_size: "Tamanho do relógio",
    clock_size_small: "Pequeno",
    clock_size_medium: "Médio",
    clock_size_large: "Grande",
    clock_size_xlarge: "Muito grande",
    editor_swap_clock: "Trocar relógio e temperatura",
    helper_swap_clock: "Coloca o relógio à esquerda, por baixo do nome, como no painel de parede, e a temperatura à direita.",
    editor_weather_position: "Posição da temperatura",
    weather_position_bottom: "Em baixo",
    weather_position_top: "Em cima à direita",
    helper_layout: "O painel de parede transforma uma vista Painel num céu vivo em ecrã inteiro, com um relógio grande e uma previsão translúcida.",
    editor_language: "Idioma",
    editor_time_format: "Formato da hora",
  },
  th: {
    now: "ตอนนี้",
    today: "วันนี้",
    tomorrow: "พรุ่งนี้",
    feels_like: "รู้สึกเหมือน",
    high: "สูงสุด",
    low: "ต่ำสุด",
    humidity: "ความชื้น",
    wind: "ลม",
    wind_gust: "ลมกระโชก",
    precipitation: "ปริมาณฝน",
    uv_index: "ดัชนี UV",
    pressure: "ความกดอากาศ",
    visibility: "ทัศนวิสัย",
    dew_point: "จุดน้ำค้าง",
    cloud_coverage: "เมฆปกคลุม",
    sunrise: "พระอาทิตย์ขึ้น",
    sunset: "พระอาทิตย์ตก",
    polar_night: "คืนขั้วโลก",
    midnight_sun: "พระอาทิตย์เที่ยงคืน",
    uv_low: "ต่ำ",
    uv_moderate: "ปานกลาง",
    uv_high: "สูง",
    uv_very_high: "สูงมาก",
    uv_extreme: "สูงมากที่สุด",
    entity_missing: "ไม่พบเอนทิตีสภาพอากาศ: {entity}",
    no_entity: "เลือกเอนทิตีสภาพอากาศในการตั้งค่าการ์ดเพื่อเริ่มต้น",
    hourly_missing: "ไม่มีพยากรณ์รายชั่วโมงสำหรับวันนี้",
    graph_label: "พยากรณ์รายชั่วโมง ใช้ปุ่มลูกศรเพื่อเลื่อนดูแต่ละชั่วโมง",
    back_to_now: "กลับไปที่สภาพอากาศปัจจุบัน",
    open_details: "เปิดรายละเอียดสภาพอากาศ",
    cond_sunny: "แดดออก",
    "cond_clear-night": "คืนฟ้าโปร่ง",
    cond_partlycloudy: "มีเมฆบางส่วน",
    cond_cloudy: "มีเมฆมาก",
    cond_fog: "หมอก",
    cond_rainy: "ฝนตก",
    cond_pouring: "ฝนตกหนัก",
    cond_lightning: "พายุฝนฟ้าคะนอง",
    "cond_lightning-rainy": "พายุฝนฟ้าคะนองและฝน",
    cond_snowy: "หิมะตก",
    "cond_snowy-rainy": "ฝนปนหิมะ",
    cond_hail: "ลูกเห็บ",
    cond_windy: "ลมแรง",
    "cond_windy-variant": "ลมแรงและมีเมฆ",
    cond_exceptional: "สภาพอากาศผิดปกติ",
    cond_unavailable: "ไม่พร้อมใช้งาน",
    cond_unknown: "ไม่ทราบ",
    editor_entity: "เอนทิตีสภาพอากาศ",
    editor_name: "ชื่อที่แสดง",
    editor_extra_name: "ชื่อที่แสดง",
    editor_show_metrics: "ค่าตรวจวัด",
    editor_show_hourly: "กราฟรายชั่วโมง",
    editor_show_daily: "พยากรณ์รายวัน",
    editor_metrics: "ค่าตรวจวัดที่แสดง",
    editor_hours_to_show: "จำนวนชั่วโมงที่แสดง",
    editor_forecast_days: "จำนวนวันพยากรณ์",
    editor_decimals: "ทศนิยมของอุณหภูมิ",
    editor_sky_height: "ความสูงของท้องฟ้า",
    editor_scenery: "ทิวทัศน์",
    editor_quality: "คุณภาพการแสดงผล",
    editor_animations: "แอนิเมชัน",
    editor_parallax: "พารัลแลกซ์ตามตัวชี้",
    section_content: "พยากรณ์และค่าตรวจวัด",
    section_sky: "ท้องฟ้าและบรรยากาศ",
    section_sensors: "เซ็นเซอร์ที่กำหนดเอง",
    section_extra: "เอนทิตีเพิ่มเติม",
    editor_extra_ids: "เอนทิตีบนแผงติดผนัง",
    section_interactions: "การโต้ตอบ",
    editor_tap_action: "การทำงานเมื่อแตะ",
    helper_tap_action: "ทำงานเมื่อแตะที่ท้องฟ้า ค่าตรวจวัด เอนทิตีเพิ่มเติม และการพยากรณ์ยังคงมีการโต้ตอบตามเดิม",
    helper_extra_ids: "แสดงได้สูงสุด 6 เอนทิตีบนท้องฟ้า เพิ่มเติมจากสภาพอากาศ แตะเพื่อเปิดรายละเอียด",
    editor_extra_icon: "ไอคอน",
    editor_temperature: "อุณหภูมิ",
    editor_wind_speed: "ความเร็วลม",
    editor_wind_bearing: "ทิศทางลม",
    scenery_mountains: "ภูเขา",
    scenery_hills: "เนินเขา",
    scenery_none: "ขอบฟ้าโล่ง",
    quality_auto: "อัตโนมัติ",
    quality_low: "ต่ำ (ประหยัดแบตเตอรี่)",
    quality_medium: "สมดุล",
    quality_high: "สูง",
    quality_cinema: "Cinema (อุปกรณ์แรง)",
    quality_epic: "Epic (เบต้า, อุปกรณ์แรง)",
    helper_name: "เว้นว่างไว้เพื่อใช้ชื่อของเอนทิตีสภาพอากาศ",
    helper_metrics: "จะแสดงเฉพาะค่าตรวจวัดที่เอนทิตีสภาพอากาศที่เลือกส่งมาเท่านั้น",
    helper_quality: "โหมดอัตโนมัติปรับรายละเอียดการแสดงผลให้ภาพเคลื่อนไหวลื่นไหลบนทุกอุปกรณ์",
    helper_animations: "เมื่อปิดใช้งาน Cielo จะแสดงภาพนิ่งที่คมชัดและอัปเดตทุกนาที",
    helper_parallax: "เลื่อนชั้นทิวทัศน์เล็กน้อยเมื่อตัวชี้เคลื่อนผ่านท้องฟ้า",
    editor_veil: "ม่านข้อความ",
    helper_veil: "ลดความสว่างของท้องฟ้ากลางวันที่สว่างด้านหลังข้อความเล็กน้อยเพื่อให้อ่านง่าย",
    editor_metrics_blur: "ค่าตรวจวัดแบบฝ้า",
    helper_metrics_blur: "เบลอท้องฟ้าด้านหลังชิปค่าตรวจวัด เหมือนสไตล์นาฬิกากระจก",
    editor_layout: "การจัดวาง",
    layout_card: "การ์ด",
    layout_kiosk: "แผงติดผนัง",
    editor_show_clock: "นาฬิกาและวันที่",
    editor_clock_style: "สไตล์นาฬิกา",
    clock_style_minimal: "มินิมอล",
    clock_style_stack: "ซ้อนกัน",
    clock_style_flip: "พลิก",
    clock_style_analog: "อนาล็อก",
    editor_clock_size: "ขนาดนาฬิกา",
    clock_size_small: "เล็ก",
    clock_size_medium: "กลาง",
    clock_size_large: "ใหญ่",
    clock_size_xlarge: "ใหญ่มาก",
    editor_swap_clock: "สลับนาฬิกาและอุณหภูมิ",
    helper_swap_clock: "ย้ายนาฬิกาไปไว้ทางซ้ายใต้ชื่อ เหมือนแผงติดผนัง และย้ายอุณหภูมิไปไว้ทางขวา",
    editor_weather_position: "ตำแหน่งอุณหภูมิ",
    weather_position_bottom: "ด้านล่าง",
    weather_position_top: "ด้านบนขวา",
    helper_layout: "แผงติดผนังเปลี่ยนมุมมองแบบแผงให้เป็นท้องฟ้ามีชีวิตแบบเต็มจอ พร้อมนาฬิกาขนาดใหญ่และพยากรณ์แบบโปร่งแสง",
    editor_language: "ภาษา",
    editor_time_format: "รูปแบบเวลา",
  },
  el: {
    now: "Τώρα",
    today: "Σήμερα",
    tomorrow: "Αύριο",
    feels_like: "Αίσθηση",
    high: "Μέγ.",
    low: "Ελάχ.",
    humidity: "Υγρασία",
    wind: "Άνεμος",
    wind_gust: "Ριπές",
    precipitation: "Υετός",
    uv_index: "Δείκτης UV",
    pressure: "Πίεση",
    visibility: "Ορατότητα",
    dew_point: "Σημείο δρόσου",
    cloud_coverage: "Νεφοκάλυψη",
    sunrise: "Ανατολή",
    sunset: "Δύση",
    polar_night: "Πολική νύχτα",
    midnight_sun: "Μεσονύκτιος ήλιος",
    uv_low: "Χαμηλός",
    uv_moderate: "Μέτριος",
    uv_high: "Υψηλός",
    uv_very_high: "Υπερυψηλός",
    uv_extreme: "Ακραίος",
    entity_missing: "Η οντότητα καιρού δεν βρέθηκε: {entity}",
    no_entity: "Επιλέξτε μια οντότητα καιρού στις ρυθμίσεις της κάρτας για να ξεκινήσετε.",
    hourly_missing: "Δεν υπάρχει διαθέσιμη ωριαία πρόβλεψη για αυτή την ημέρα.",
    graph_label: "Ωριαία πρόβλεψη. Χρησιμοποιήστε τα πλήκτρα βέλους για να μετακινηθείτε στις ώρες.",
    back_to_now: "Επιστροφή στον τρέχοντα καιρό",
    open_details: "Άνοιγμα λεπτομερειών καιρού",
    cond_sunny: "Ηλιόλουστος",
    "cond_clear-night": "Καθαρή νύχτα",
    cond_partlycloudy: "Μερική συννεφιά",
    cond_cloudy: "Συννεφιά",
    cond_fog: "Ομίχλη",
    cond_rainy: "Βροχή",
    cond_pouring: "Δυνατή βροχή",
    cond_lightning: "Καταιγίδα",
    "cond_lightning-rainy": "Καταιγίδα με βροχή",
    cond_snowy: "Χιόνι",
    "cond_snowy-rainy": "Χιονόνερο",
    cond_hail: "Χαλάζι",
    cond_windy: "Ανεμώδης",
    "cond_windy-variant": "Ανεμώδης με συννεφιά",
    cond_exceptional: "Έκτακτες συνθήκες",
    cond_unavailable: "Μη διαθέσιμο",
    cond_unknown: "Άγνωστο",
    editor_entity: "Οντότητα καιρού",
    editor_name: "Εμφανιζόμενο όνομα",
    editor_extra_name: "Εμφανιζόμενο όνομα",
    editor_show_metrics: "Μετρήσεις",
    editor_show_hourly: "Ωριαίο γράφημα",
    editor_show_daily: "Ημερήσια πρόβλεψη",
    editor_metrics: "Ορατές μετρήσεις",
    editor_hours_to_show: "Ώρες στο γράφημα",
    editor_forecast_days: "Ημέρες πρόβλεψης",
    editor_decimals: "Δεκαδικά θερμοκρασίας",
    editor_sky_height: "Ύψος ουρανού",
    editor_scenery: "Τοπίο",
    editor_quality: "Ποιότητα γραφικών",
    editor_animations: "Κινούμενα εφέ",
    editor_parallax: "Εφέ παράλλαξης",
    section_content: "Πρόβλεψη και μετρήσεις",
    section_sky: "Ουρανός και ατμόσφαιρα",
    section_sensors: "Προσαρμοσμένοι αισθητήρες",
    section_extra: "Επιπλέον οντότητες",
    editor_extra_ids: "Οντότητες στο πάνελ τοίχου",
    section_interactions: "Αλληλεπιδράσεις",
    editor_tap_action: "Ενέργεια πατήματος",
    helper_tap_action: "Εκτελείται όταν πατάτε στον ουρανό. Οι μετρήσεις, οι επιπλέον οντότητες και η πρόγνωση διατηρούν τις δικές τους αλληλεπιδράσεις.",
    helper_extra_ids: "Έως 6 οντότητες πάνω στον ουρανό, επιπλέον του καιρού. Πατήστε μία για να ανοίξετε τις λεπτομέρειες.",
    editor_extra_icon: "Εικονίδιο",
    editor_temperature: "Θερμοκρασία",
    editor_wind_speed: "Ταχύτητα ανέμου",
    editor_wind_bearing: "Κατεύθυνση ανέμου",
    scenery_mountains: "Βουνά",
    scenery_hills: "Λόφοι",
    scenery_none: "Ανοιχτός ορίζοντας",
    quality_auto: "Αυτόματη",
    quality_low: "Χαμηλή (εξοικονόμηση ενέργειας)",
    quality_medium: "Ισορροπημένη",
    quality_high: "Υψηλή",
    quality_cinema: "Κινηματογραφική (ισχυρές συσκευές)",
    quality_epic: "Επική (beta, ισχυρές συσκευές)",
    helper_name: "Αφήστε το κενό για να χρησιμοποιηθεί το όνομα της οντότητας καιρού.",
    helper_metrics: "Εμφανίζονται μόνο οι μετρήσεις που παρέχονται από την επιλεγμένη οντότητα καιρού.",
    helper_quality: "Η αυτόματη ρύθμιση προσαρμόζει το επίπεδο λεπτομέρειας ώστε η κίνηση να είναι ομαλή σε κάθε συσκευή.",
    helper_animations: "Όταν είναι απενεργοποιημένα, το Cielo εμφανίζει μια καθαρή στατική εικόνα που ανανεώνεται κάθε λεπτό.",
    helper_parallax: "Μετακινεί διακριτικά τα επίπεδα του τοπίου καθώς ο δείκτης κινείται στον ουρανό.",
    editor_veil: "Σκίαση κειμένου",
    helper_veil: "Σκουραίνει ελαφρά τον φωτεινό ημερήσιο ουρανό πίσω από το κείμενο ώστε να παραμένει ευανάγνωστο.",
    editor_metrics_blur: "Θολωμένες μετρήσεις",
    helper_metrics_blur: "Θολώνει τον ουρανό πίσω από τις μετρήσεις, όπως τα γυάλινα στυλ ρολογιού.",
    editor_layout: "Διάταξη",
    layout_card: "Κάρτα",
    layout_kiosk: "Πάνελ τοίχου",
    editor_show_clock: "Ημερομηνία και ώρα",
    editor_clock_style: "Στυλ ρολογιού",
    clock_style_minimal: "Μινιμαλιστικό",
    clock_style_stack: "Στοιβαγμένο",
    clock_style_flip: "Flip",
    clock_style_analog: "Αναλογικό",
    editor_clock_size: "Μέγεθος ρολογιού",
    clock_size_small: "Μικρό",
    clock_size_medium: "Μεσαίο",
    clock_size_large: "Μεγάλο",
    clock_size_xlarge: "Πολύ μεγάλο",
    editor_swap_clock: "Εναλλαγή ρολογιού και θερμοκρασίας",
    helper_swap_clock: "Τοποθετεί το ρολόι αριστερά κάτω από το όνομα, όπως στο πάνελ τοίχου, και τη θερμοκρασία δεξιά.",
    editor_weather_position: "Θέση θερμοκρασίας",
    weather_position_bottom: "Κάτω",
    weather_position_top: "Πάνω δεξιά",
    helper_layout: "Το πάνελ τοίχου μετατρέπει μια προβολή πάνελ σε προβολή πλήρους οθόνης με ζωντανό ουρανό, μεγάλο ρολόι και ημιδιαφανή πρόβλεψη.",
    editor_language: "Γλώσσα",
    editor_time_format: "Μορφή ώρας",
  },
  ru: {
    now: "Сейчас",
    today: "Сегодня",
    tomorrow: "Завтра",
    feels_like: "Ощущается как",
    high: "Макс.",
    low: "Мин.",
    humidity: "Влажность",
    wind: "Ветер",
    wind_gust: "Порывы",
    precipitation: "Осадки",
    uv_index: "УФ-индекс",
    pressure: "Давление",
    visibility: "Видимость",
    dew_point: "Точка росы",
    cloud_coverage: "Облачность",
    sunrise: "Восход",
    sunset: "Закат",
    polar_night: "Полярная ночь",
    midnight_sun: "Полярный день",
    uv_low: "Низкий",
    uv_moderate: "Умеренный",
    uv_high: "Высокий",
    uv_very_high: "Очень высокий",
    uv_extreme: "Экстремальный",
    entity_missing: "Объект погоды не найден: {entity}",
    no_entity: "Чтобы начать, выберите объект погоды в настройках карточки.",
    hourly_missing: "Почасовой прогноз на этот день недоступен.",
    graph_label: "Почасовой прогноз. Для перехода по часам используйте клавиши со стрелками.",
    back_to_now: "Вернуться к текущей погоде",
    open_details: "Открыть подробности о погоде",
    cond_sunny: "Солнечно",
    "cond_clear-night": "Ясная ночь",
    cond_partlycloudy: "Переменная облачность",
    cond_cloudy: "Облачно",
    cond_fog: "Туман",
    cond_rainy: "Дождь",
    cond_pouring: "Ливень",
    cond_lightning: "Гроза",
    "cond_lightning-rainy": "Гроза с дождём",
    cond_snowy: "Снег",
    "cond_snowy-rainy": "Дождь со снегом",
    cond_hail: "Град",
    cond_windy: "Ветрено",
    "cond_windy-variant": "Ветрено и облачно",
    cond_exceptional: "Экстремальные условия",
    cond_unavailable: "Недоступно",
    cond_unknown: "Неизвестно",
    editor_entity: "Объект погоды",
    editor_name: "Отображаемое название",
    editor_extra_name: "Отображаемое название",
    editor_show_metrics: "Показатели",
    editor_show_hourly: "Почасовой график",
    editor_show_daily: "Прогноз по дням",
    editor_metrics: "Видимые показатели",
    editor_hours_to_show: "Количество часов",
    editor_forecast_days: "Количество дней",
    editor_decimals: "Знаков после запятой в температуре",
    editor_sky_height: "Высота неба",
    editor_scenery: "Пейзаж",
    editor_quality: "Качество отрисовки",
    editor_animations: "Анимация",
    editor_parallax: "Параллакс при движении указателя",
    section_content: "Прогноз и показатели",
    section_sky: "Небо и атмосфера",
    section_sensors: "Свои датчики",
    section_extra: "Дополнительные объекты",
    editor_extra_ids: "Объекты на настенной панели",
    section_interactions: "Взаимодействие",
    editor_tap_action: "Действие при нажатии",
    helper_tap_action: "Выполняется при нажатии на небо. Показатели, дополнительные объекты и прогноз реагируют на нажатия по-своему.",
    helper_extra_ids: "До 6 объектов поверх неба в дополнение к погоде. Нажмите на объект, чтобы открыть подробности.",
    editor_extra_icon: "Значок",
    editor_temperature: "Температура",
    editor_wind_speed: "Скорость ветра",
    editor_wind_bearing: "Направление ветра",
    scenery_mountains: "Горы",
    scenery_hills: "Холмы",
    scenery_none: "Открытый горизонт",
    quality_auto: "Автоматическое",
    quality_low: "Низкое (экономия заряда)",
    quality_medium: "Сбалансированное",
    quality_high: "Высокое",
    quality_cinema: "Кино (для мощных устройств)",
    quality_epic: "Эпическое (бета, для мощных устройств)",
    helper_name: "Оставьте пустым, чтобы использовать название объекта погоды.",
    helper_metrics: "Отображаются только показатели, которые предоставляет выбранный объект погоды.",
    helper_quality: "В автоматическом режиме детализация подстраивается так, чтобы движение было плавным на любом устройстве.",
    helper_animations: "Если анимация отключена, Cielo показывает чёткий неподвижный кадр, который обновляется каждую минуту.",
    helper_parallax: "Слои пейзажа слегка смещаются, когда указатель движется по небу.",
    editor_veil: "Затемнение под текстом",
    helper_veil: "Мягко затемняет яркое дневное небо за текстом, чтобы он легко читался.",
    editor_metrics_blur: "Матовый фон показателей",
    helper_metrics_blur: "Размывает небо за показателями, как в стеклянных стилях часов.",
    editor_layout: "Макет",
    layout_card: "Карточка",
    layout_kiosk: "Настенная панель",
    editor_show_clock: "Часы и дата",
    editor_clock_style: "Стиль часов",
    clock_style_minimal: "Минималистичный",
    clock_style_stack: "В два ряда",
    clock_style_flip: "Перекидной",
    clock_style_analog: "Аналоговый",
    editor_clock_size: "Размер часов",
    clock_size_small: "Маленький",
    clock_size_medium: "Средний",
    clock_size_large: "Большой",
    clock_size_xlarge: "Очень большой",
    editor_swap_clock: "Поменять местами часы и температуру",
    helper_swap_clock: "Размещает часы слева под названием, как на настенной панели, а температуру — справа.",
    editor_weather_position: "Положение температуры",
    weather_position_bottom: "Внизу",
    weather_position_top: "Вверху справа",
    helper_layout: "Настенная панель превращает вкладку типа «Панель» в живое небо на весь экран с крупными часами и полупрозрачным прогнозом.",
    editor_language: "Язык",
    editor_time_format: "Формат времени",
  },
};

// Localized compass point abbreviations keyed by language code.
const CARDINAL_LETTERS = {
  en: { N: "N", E: "E", S: "S", W: "W" },
  it: { N: "N", E: "E", S: "S", W: "O" },
  de: { N: "N", E: "O", S: "S", W: "W" },
  fr: { N: "N", E: "E", S: "S", W: "O" },
  es: { N: "N", E: "E", S: "S", W: "O" },
  cs: { N: "S", E: "V", S: "J", W: "Z" },
  nb: { N: "N", E: "Ø", S: "S", W: "V" },
  sv: { N: "N", E: "O", S: "S", W: "V" },
  bg: { N: "С", E: "И", S: "Ю", W: "З" },
  hu: { N: "É", E: "K", S: "D", W: "Ny" },
  pl: { N: "N", E: "E", S: "S", W: "W" },
  nl: { N: "N", E: "O", S: "Z", W: "W" },
  da: { N: "N", E: "Ø", S: "S", W: "V" },
  he: { N: "N", E: "E", S: "S", W: "W" },
  pt: { N: "N", E: "E", S: "S", W: "O" },
  th: { N: "N", E: "E", S: "S", W: "W" },
  el: { N: "Β", E: "Α", S: "Ν", W: "Δ" },
  ru: { N: "С", E: "В", S: "Ю", W: "З" },
};

// Native language names for the editor's language picker; must cover every key of STRINGS.
const LANGUAGE_NAMES = {
  en: "English",
  it: "Italiano",
  de: "Deutsch",
  fr: "Français",
  es: "Español",
  cs: "Čeština",
  nb: "Norsk bokmål",
  sv: "Svenska",
  bg: "Български",
  hu: "Magyar",
  pl: "Polski",
  nl: "Nederlands",
  da: "Dansk",
  he: "עברית",
  pt: "Português",
  th: "ไทย",
  el: "Ελληνικά",
  ru: "Русский",
};

// Languages written right to left.
const RTL_LANGUAGES = new Set(["he"]);

// Base language code (for example, "en" from "en-GB") of the current Home Assistant object.
function baseLang(hass) {
  const raw = hass?.locale?.language || hass?.language || "en";
  return String(raw).toLowerCase().split(/[-_]/)[0];
}

function langOf(hass) {
  const base = baseLang(hass);
  return STRINGS[base] ? base : "en";
}

// Validate the card's language setting: a supported language, with its region if there is one
// ("en-GB" keeps British dates and times), or "auto" to use the Home Assistant language.
function normalizeLanguage(value) {
  const tag = String(value ?? "auto").trim().replace(/_/g, "-");
  const base = tag.toLowerCase().split("-")[0];
  if (!Object.prototype.hasOwnProperty.call(STRINGS, base)) return "auto";
  try {
    return Intl.getCanonicalLocales(tag)[0];
  } catch (err) {
    return base;
  }
}

function t(hass, key, vars) {
  const table = STRINGS[langOf(hass)];
  let s = table[key] ?? STRINGS.en[key];
  if (s === undefined) return vars === null ? undefined : key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, v);
  return s;
}

// The Home Assistant object with the card's language and time format in place of its own.
function localizedHass(hass, config) {
  if (!hass) return hass;
  let lang = config?.language && config.language !== "auto" ? config.language : null;
  // Picking the language Home Assistant already uses keeps its region.
  if (lang && lang === baseLang(hass)) lang = hass.locale?.language || hass.language || lang;
  const tf = config?.time_format === "12h" ? "12" : config?.time_format === "24h" ? "24" : null;
  if (!lang && !tf) return hass;
  const locale = { ...hass.locale };
  if (lang) {
    locale.language = lang;
    // "system" would normally format the dates in the browser's language instead of the chosen one.
    if (!tf && locale.time_format === "system") locale.time_format = "language";
  }
  if (tf) locale.time_format = tf;
  return { ...hass, language: lang || hass.language, locale };
}

// ---- 20-util.js ----
// Shared numeric, locale formatting, unit conversion, and color utilities.

const escapeHtml = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const lerp = (a, b, k) => a + (b - a) * k;
const smooth = (e0, e1, x) => {
  const k = clamp((x - e0) / (e1 - e0), 0, 1);
  return k * k * (3 - 2 * k);
};
const NO_VALUE = new Set(["unavailable", "unknown", ""]);

// Reads `extra_entities`: ids or { entity, name, icon }, each entity once, at most MAX_EXTRAS.
function normalizeExtras(value) {
  const seen = new Map();
  for (const item of [].concat(value || [])) {
    const raw = typeof item === "string" ? { entity: item } : item || {};
    const text = (v) => (typeof v === "string" ? v.trim() : "");
    const entity = text(raw.entity);
    if (entity && !seen.has(entity)) seen.set(entity, { entity, name: text(raw.name), icon: text(raw.icon) });
  }
  return [...seen.values()].slice(0, MAX_EXTRAS);
}

const num = (v) => {
  if (v === null || v === undefined || v === "") return undefined;
  const n = Number(v);
  return Number.isFinite(n) ? n : undefined;
};

// Locale-aware number and date formatting aligned with the Home Assistant user profile.

function numberLocale(hass) {
  switch (hass?.locale?.number_format) {
    case "comma_decimal":
      return "en-US";
    case "decimal_comma":
      return "de";
    case "space_comma":
      return "fr";
    case "quote_decimal":
      return "de-CH";
    case "system":
      return undefined;
    default:
      return hass?.locale?.language || hass?.language;
  }
}

const _formatters = new Map();
function cachedFormatter(kind, locale, options) {
  const key = `${kind}|${locale}|${JSON.stringify(options)}`;
  let f = _formatters.get(key);
  if (!f) {
    try {
      f = kind === "n" ? new Intl.NumberFormat(locale, options) : new Intl.DateTimeFormat(locale, options);
    } catch (err) {
      f = kind === "n" ? new Intl.NumberFormat(undefined, options) : new Intl.DateTimeFormat(undefined, { ...options, timeZone: undefined });
    }
    _formatters.set(key, f);
  }
  return f;
}

function formatNumber(hass, value, digits = 0) {
  if (value === undefined || value === null || !Number.isFinite(value)) return "";
  const f = cachedFormatter("n", numberLocale(hass), {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
    useGrouping: hass?.locale?.number_format !== "none",
  });
  // Normalize -0 produced by rounding near-zero negative values.
  const rounded = Math.round(value * 10 ** digits) / 10 ** digits;
  return f.format(Object.is(rounded, -0) ? 0 : rounded);
}

function timeZoneOf(hass) {
  const tz = hass?.locale?.time_zone;
  if (tz === "server") return hass?.config?.time_zone || undefined;
  return undefined; // "local" or unset delegates to the browser time zone.
}

function hour12Of(hass) {
  const f = hass?.locale?.time_format;
  if (f === "12") return true;
  if (f === "24") return false;
  return undefined; // "language" or "system" defers to locale defaults.
}

function dateLocale(hass) {
  return hass?.locale?.time_format === "system" ? undefined : hass?.locale?.language || hass?.language;
}

// Extract calendar components in the active time zone: { key: "YYYY-MM-DD", hour, minute }.
function dateParts(ms, hass) {
  const f = cachedFormatter("d", "en-CA", {
    timeZone: timeZoneOf(hass),
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });
  const p = {};
  for (const part of f.formatToParts(new Date(ms))) p[part.type] = part.value;
  const hour = Number(p.hour) % 24;
  return { key: `${p.year}-${p.month}-${p.day}`, hour, minute: Number(p.minute) };
}

// Calendar day after a "YYYY-MM-DD" key. Adding 24 hours to a timestamp instead lands on the
// same day during the first hour of the 25-hour day that ends daylight saving time.
function nextDayKey(key) {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + 1)).toISOString().slice(0, 10);
}

function formatTime(ms, hass) {
  return cachedFormatter("d", dateLocale(hass), {
    timeZone: timeZoneOf(hass),
    hour: "numeric",
    minute: "2-digit",
    hour12: hour12Of(hass),
  }).format(new Date(ms));
}

// Compact axis tick label for the hourly graph (e.g. "15:00" or "3 PM").
function formatHour(ms, hass) {
  const h12 = hour12Of(hass);
  const probe = cachedFormatter("d", dateLocale(hass), { hour: "numeric", hour12: h12, timeZone: timeZoneOf(hass) });
  const uses12 = probe.resolvedOptions().hour12;
  if (uses12) return probe.format(new Date(ms));
  return cachedFormatter("d", dateLocale(hass), {
    timeZone: timeZoneOf(hass),
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date(ms));
}

function formatWeekday(ms, hass, style = "short") {
  return cachedFormatter("d", dateLocale(hass), { timeZone: timeZoneOf(hass), weekday: style }).format(new Date(ms));
}

function formatDayLong(ms, hass) {
  return cachedFormatter("d", dateLocale(hass), {
    timeZone: timeZoneOf(hass),
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date(ms));
}

function formatDayShort(ms, hass) {
  return cachedFormatter("d", dateLocale(hass), {
    timeZone: timeZoneOf(hass),
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(new Date(ms));
}

function formatMonthDay(ms, hass) {
  return cachedFormatter("d", dateLocale(hass), {
    timeZone: timeZoneOf(hass),
    day: "numeric",
    month: "long",
  }).format(new Date(ms));
}

const capitalize = (s) => (s ? s.charAt(0).toLocaleUpperCase() + s.slice(1) : s);

// Unit conversions and compass bearings.

function windToMs(value, unit) {
  if (value === undefined) return undefined;
  switch (String(unit || "km/h").toLowerCase()) {
    case "m/s":
      return value;
    case "mph":
      return value * 0.44704;
    case "kn":
    case "kt":
    case "knots":
      return value * 0.514444;
    case "ft/s":
      return value * 0.3048;
    case "mm/s":
      return value / 1000;
    default:
      return value / 3.6;
  }
}

const isFahrenheit = (unit) => /F/i.test(String(unit || ""));
const toCelsius = (v, unit) => (v === undefined ? undefined : isFahrenheit(unit) ? ((v - 32) * 5) / 9 : v);
const fromCelsius = (v, unit) => (isFahrenheit(unit) ? (v * 9) / 5 + 32 : v);

const SPEED_TO_MS = { "m/s": 1, "km/h": 1 / 3.6, mph: 0.44704, kn: 0.514444, kt: 0.514444, knots: 0.514444, "ft/s": 0.3048, "mm/s": 0.001 };
const PRESSURE_TO_HPA = { hpa: 1, mbar: 1, pa: 0.01, kpa: 10, bar: 1000, inhg: 33.8638866667, mmhg: 1.3332236842, psi: 68.9475729317 };
const LENGTH_TO_MM = { mm: 1, cm: 10, m: 1000, km: 1e6, in: 25.4, ft: 304.8, yd: 914.4, mi: 1609344 };

// Converts a numeric sensor reading from its unit_of_measurement into the card's active unit.
function convertUnit(value, fromUnit, toUnit, kind) {
  if (value === undefined || !fromUnit || !toUnit) return value;
  const f = String(fromUnit).trim().toLowerCase();
  const t = String(toUnit).trim().toLowerCase();
  if (f === t) return value;
  if (kind === "temp") {
    const c = /k$/.test(f) && !/f|c/.test(f) ? value - 273.15 : isFahrenheit(f) ? ((value - 32) * 5) / 9 : value;
    return /k$/.test(t) && !/f|c/.test(t) ? c + 273.15 : fromCelsius(c, t);
  }
  if (kind === "speed") {
    const fm = SPEED_TO_MS[f];
    const tm = SPEED_TO_MS[t];
    return fm && tm ? (value * fm) / tm : value;
  }
  if (kind === "pressure") {
    const fm = PRESSURE_TO_HPA[f];
    const tm = PRESSURE_TO_HPA[t];
    return fm && tm ? (value * fm) / tm : value;
  }
  if (kind === "length") {
    // Strip optional rate suffix (e.g. "mm/h", "in/h") so rainfall sensors align with weather units.
    const fm = LENGTH_TO_MM[f.split("/")[0]];
    const tm = LENGTH_TO_MM[t.split("/")[0]];
    return fm && tm ? (value * fm) / tm : value;
  }
  return value;
}

const CARDINALS = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];

function bearingDeg(b) {
  const n = num(b);
  if (n !== undefined) return ((n % 360) + 360) % 360;
  if (typeof b === "string") {
    const i = CARDINALS.indexOf(b.trim().toUpperCase());
    if (i >= 0) return i * 22.5;
  }
  return undefined;
}

// Wrap text in a Unicode first-strong isolate so numbers, units and degree signs keep their
// reading order inside right-to-left layouts ("18°" rather than "°18"). Used only in RTL.
const bidi = (s) => `\u2068${s}\u2069`;

// Right-to-left scrollers report scrollLeft in one of two models. The standard one, used by
// Chromium 85 and later, starts at 0 on the right edge and goes negative leftwards. Older
// Chromium WebViews start at the maximum on the right edge and count down to 0 on the left.
// Probed once; a probe without layout (a hidden page) is not cached.
let rtlScrollPositive;
function rtlScrollIsPositive() {
  if (rtlScrollPositive !== undefined) return rtlScrollPositive;
  if (typeof document === "undefined" || !document.body) return false;
  const probe = document.createElement("div");
  probe.dir = "rtl";
  probe.style.cssText = "position:absolute;top:0;left:0;width:4px;height:1px;overflow:hidden;visibility:hidden;pointer-events:none";
  probe.innerHTML = '<div style="width:8px;height:1px"></div>';
  document.body.appendChild(probe);
  const laidOut = probe.scrollWidth > probe.clientWidth;
  const positive = probe.scrollLeft > 0;
  probe.remove();
  if (!laidOut) return false;
  rtlScrollPositive = positive;
  return positive;
}

// Distance of a scroller's viewport from its left edge, in either direction and scroll model.
function scrollFromLeft(scrollLeft, max, rtl, positive) {
  if (!rtl || positive) return scrollLeft;
  return max + scrollLeft;
}

function cardinal(deg, hass) {
  if (deg === undefined) return "";
  const letters = CARDINAL_LETTERS[langOf(hass)] || CARDINAL_LETTERS.en;
  const c = CARDINALS[Math.round((((deg % 360) + 360) % 360) / 22.5) % 16];
  return c.replace(/[NESW]/g, (l) => letters[l]);
}

// sRGB/linear color conversions and Home Assistant temperature scale.

const srgbToLin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const linToSrgb = (c) => (c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055);

function hexLin(hex) {
  const v = parseInt(hex.slice(1), 16);
  return [srgbToLin(((v >> 16) & 255) / 255), srgbToLin(((v >> 8) & 255) / 255), srgbToLin((v & 255) / 255)];
}

function linCss(c, scale = 1) {
  const ch = (x) => Math.round(clamp(linToSrgb(clamp(x * scale, 0, 1)), 0, 1) * 255);
  return `rgb(${ch(c[0])}, ${ch(c[1])}, ${ch(c[2])})`;
}

// Temperature-to-color stops in Celsius, backed by Home Assistant theme variables.
const TEMP_STOPS = [
  [-12, "deep-purple", "#673ab7"],
  [-4, "indigo", "#3f51b5"],
  [2, "blue", "#2196f3"],
  [8, "light-blue", "#03a9f4"],
  [13, "cyan", "#00bcd4"],
  [18, "green", "#4caf50"],
  [23, "amber", "#ffc107"],
  [28, "orange", "#ff9800"],
  [33, "deep-orange", "#ff5722"],
  [38, "red", "#f44336"],
];
const tempStopColor = (stop) => `var(--${stop[1]}-color, ${stop[2]})`;

function tempColorVar(celsius) {
  let best = TEMP_STOPS[0];
  for (const s of TEMP_STOPS) if (Math.abs(s[0] - celsius) < Math.abs(best[0] - celsius)) best = s;
  return tempStopColor(best);
}

// Builds a CSS linear gradient mapping [lo, hi] in display units onto TEMP_STOPS.
function tempGradientCss(lo, hi, unit, direction = "to top") {
  const span = Math.max(hi - lo, 0.001);
  const stops = TEMP_STOPS.map((s) => {
    const pos = ((fromCelsius(s[0], unit) - lo) / span) * 100;
    return `${tempStopColor(s)} ${pos.toFixed(1)}%`;
  });
  return `linear-gradient(${direction}, ${stops.join(", ")})`;
}

// Deterministic PRNG (Mulberry32) used to generate a consistent noise texture across devices.
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let x = a;
    x = Math.imul(x ^ (x >>> 15), x | 1);
    x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

// ---- 30-astro.js ----
// Low-precision solar and lunar ephemeris (accurate to a few arcminutes), based on
// Jean Meeus / Astronomy Answers formulas. Uses plain function declarations so unit
// tests can evaluate this file directly in a vm context.

var RAD = Math.PI / 180;
var OBLIQUITY = RAD * 23.4397;

// Julian days elapsed since the J2000.0 epoch (2000-01-01T12:00:00Z).
function astroDays(ms) {
  return ms / 86400000 - 10957.5;
}

function rightAscension(l, b) {
  return Math.atan2(Math.sin(l) * Math.cos(OBLIQUITY) - Math.tan(b) * Math.sin(OBLIQUITY), Math.cos(l));
}

function declination(l, b) {
  return Math.asin(Math.sin(b) * Math.cos(OBLIQUITY) + Math.cos(b) * Math.sin(OBLIQUITY) * Math.sin(l));
}

function siderealTime(d, lw) {
  return RAD * (280.16 + 360.9856235 * d) - lw;
}

function wrapPi(a) {
  a = (a + Math.PI) % (2 * Math.PI);
  if (a < 0) a += 2 * Math.PI;
  return a - Math.PI;
}

function sunCoords(d) {
  var M = RAD * (357.5291 + 0.98560028 * d);
  var C = RAD * (1.9148 * Math.sin(M) + 0.02 * Math.sin(2 * M) + 0.0003 * Math.sin(3 * M));
  var L = M + C + RAD * 102.9372 + Math.PI;
  return { dec: declination(L, 0), ra: rightAscension(L, 0) };
}

function moonCoords(d) {
  var L = RAD * (218.316 + 13.176396 * d);
  var M = RAD * (134.963 + 13.064993 * d);
  var F = RAD * (93.272 + 13.22935 * d);
  var l = L + RAD * 6.289 * Math.sin(M);
  var b = RAD * 5.128 * Math.sin(F);
  return { ra: rightAscension(l, b), dec: declination(l, b), dist: 385001 - 20905 * Math.cos(M) };
}

// Convert equatorial coordinates (RA, Dec) to local horizon coordinates
// (altitude and clockwise azimuth from north), in radians.
function horizontalPosition(d, lat, lon, ra, dec) {
  var phi = RAD * lat;
  var H = siderealTime(d, RAD * -lon) - ra;
  var alt = Math.asin(Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(H));
  var azSouth = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(phi) - Math.tan(dec) * Math.cos(phi));
  var az = azSouth + Math.PI;
  return { alt: alt, az: az - 2 * Math.PI * Math.floor(az / (2 * Math.PI)) };
}

function sunPosition(ms, lat, lon) {
  var d = astroDays(ms);
  var c = sunCoords(d);
  var p = horizontalPosition(d, lat, lon, c.ra, c.dec);
  p.dec = c.dec;
  return p;
}

function moonPosition(ms, lat, lon) {
  var d = astroDays(ms);
  var c = moonCoords(d);
  return horizontalPosition(d, lat, lon, c.ra, c.dec);
}

// Lunar illumination fraction [0, 1] and cycle phase [0, 1):
// 0 = new moon, 0.25 = first quarter, 0.5 = full moon, 0.75 = last quarter.
function moonIllumination(ms) {
  var d = astroDays(ms);
  var s = sunCoords(d);
  var m = moonCoords(d);
  var sdist = 149598000;
  var phi = Math.acos(
    Math.sin(s.dec) * Math.sin(m.dec) + Math.cos(s.dec) * Math.cos(m.dec) * Math.cos(s.ra - m.ra)
  );
  var inc = Math.atan2(sdist * Math.sin(phi), m.dist - sdist * Math.cos(phi));
  var angle = Math.atan2(
    Math.cos(s.dec) * Math.sin(s.ra - m.ra),
    Math.sin(s.dec) * Math.cos(m.dec) - Math.cos(s.dec) * Math.sin(m.dec) * Math.cos(s.ra - m.ra)
  );
  return {
    fraction: (1 + Math.cos(inc)) / 2,
    phase: 0.5 + (0.5 * inc * (angle < 0 ? -1 : 1)) / Math.PI,
  };
}

// Apparent horizon threshold accounting for solar semidiameter and atmospheric refraction (-0.833 deg).
var SUN_HORIZON = RAD * -0.833;

// Finds sunrise and sunset crossings in [fromMs, toMs] as [{ t, type: "rise" | "set" }].
// Coarse 10-minute sampling with 12-iteration bisection handles polar day and night safely.

function sunEvents(fromMs, toMs, lat, lon) {
  var out = [];
  var step = 600000;
  var prevT = fromMs;
  var prevUp = sunPosition(prevT, lat, lon).alt > SUN_HORIZON;
  for (var t = fromMs + step; t <= toMs + step; t += step) {
    var up = sunPosition(t, lat, lon).alt > SUN_HORIZON;
    if (up !== prevUp) {
      var a = prevT;
      var b = t;
      for (var i = 0; i < 12; i++) {
        var mid = (a + b) / 2;
        if (sunPosition(mid, lat, lon).alt > SUN_HORIZON === prevUp) a = mid;
        else b = mid;
      }
      var when = Math.round((a + b) / 2);
      if (when >= fromMs && when <= toMs) out.push({ t: when, type: up ? "rise" : "set" });
    }
    prevT = t;
    prevUp = up;
  }
  return out;
}

function isSunUp(ms, lat, lon) {
  return sunPosition(ms, lat, lon).alt > SUN_HORIZON;
}

// Returns continuous nighttime spans [[startMs, endMs], ...] within [fromMs, toMs] for graph shading.
function nightIntervals(fromMs, toMs, lat, lon) {
  var events = sunEvents(fromMs, toMs, lat, lon);
  var out = [];
  var start = isSunUp(fromMs, lat, lon) ? null : fromMs;
  for (var i = 0; i < events.length; i++) {
    var e = events[i];
    if (e.type === "set") start = e.t;
    else if (start !== null) {
      out.push([start, e.t]);
      start = null;
    }
  }
  if (start !== null) out.push([start, toMs]);
  return out;
}

// ---- 40-sky-model.js ----
// Maps timestamp, coordinates, and weather state into linear-space uniform targets
// consumed by the WebGL sky shader.

// Baseline visual profile per Home Assistant weather condition.
// cover: fractional cloud coverage [0, 1]; dark: storm optical darkening [0, 1];
// remaining fields encode normalized effect intensities [0, 1].
var CONDITION_LOOK = {
  sunny: { cover: 0.1 },
  "clear-night": { cover: 0.08 },
  partlycloudy: { cover: 0.47 },
  cloudy: { cover: 0.9, dark: 0.25 },
  fog: { cover: 0.6, dark: 0.1, fog: 1 },
  rainy: { cover: 0.93, dark: 0.45, rain: 0.55 },
  pouring: { cover: 1, dark: 0.75, rain: 1 },
  lightning: { cover: 0.92, dark: 0.7, lightning: 1 },
  "lightning-rainy": { cover: 1, dark: 0.8, rain: 0.8, lightning: 1 },
  snowy: { cover: 0.93, dark: 0.2, snow: 0.75 },
  "snowy-rainy": { cover: 0.93, dark: 0.4, rain: 0.4, snow: 0.45 },
  hail: { cover: 0.96, dark: 0.6, hail: 0.85, rain: 0.3 },
  windy: { cover: 0.32, wind: 1 },
  "windy-variant": { cover: 0.66, dark: 0.15, wind: 1 },
  exceptional: { cover: 0.75, dark: 0.5, haze: 1 },
};

function conditionLook(cond) {
  var base = { cover: 0.4, dark: 0, rain: 0, snow: 0, hail: 0, fog: 0, lightning: 0, wind: 0, haze: 0 };
  var look = CONDITION_LOOK[cond] || {};
  for (var k in look) base[k] = look[k];
  return base;
}

// Solar-altitude palette keyframes in degrees, authored in sRGB and converted to linear space:
// [altDeg, zenith, horizon, sunGlow, directLight, glowStrength, lightStrength, sunsetBand]
var SKY_KEYS = [
  [-90, "#03050b", "#0c1324", "#000000", "#000000", 0, 0, 0],
  [-18, "#050915", "#111a31", "#000000", "#000000", 0, 0, 0],
  [-12, "#08112b", "#172042", "#241a3e", "#000000", 0.35, 0, 0.3],
  [-8, "#0f1a40", "#34345e", "#5c3159", "#000000", 0.6, 0, 0.7],
  [-4, "#182a5c", "#74506f", "#b5525a", "#c0402a", 0.85, 0.14, 1],
  [-1, "#22397a", "#c97564", "#ff6a3d", "#ff4d1f", 1, 0.55, 1],
  [2, "#2c4d95", "#eea079", "#ff8a4c", "#ff7a3a", 1, 0.9, 1],
  [6, "#3462ad", "#f1c39c", "#ffae6c", "#ffad6a", 0.8, 1.15, 0.75],
  [12, "#3a72c3", "#d4dfeb", "#ffd9a8", "#ffe1bd", 0.55, 1.35, 0.3],
  [25, "#2f71cf", "#b0d0ee", "#fff1dc", "#fff3e6", 0.4, 1.5, 0.05],
  [45, "#2a69ca", "#a2c7ee", "#ffffff", "#ffffff", 0.3, 1.55, 0],
  [90, "#2565c4", "#9dc4ed", "#ffffff", "#ffffff", 0.3, 1.6, 0],
].map(function (k) {
  return { alt: k[0], zenith: hexLin(k[1]), horizon: hexLin(k[2]), glow: hexLin(k[3]), light: hexLin(k[4]), glowK: k[5], lightK: k[6], sunsetK: k[7] };
});

var GREY_DAY_Z = hexLin("#7f8996");
var GREY_DAY_H = hexLin("#aab2bc");
var GREY_NIGHT_Z = hexLin("#0b0e14");
var GREY_NIGHT_H = hexLin("#151920");
var RIDGE_DAY = hexLin("#46566b");
var RIDGE_NIGHT = hexLin("#030407");
var SNOW_DAY = hexLin("#c9d3de");
var SNOW_NIGHT = hexLin("#1d2330");
var DUST = hexLin("#b0844f");
var MOONLIGHT = [0.62, 0.7, 0.9];

function v3mix(a, b, k) {
  return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
}
function v3scale(a, s) {
  return [a[0] * s, a[1] * s, a[2] * s];
}
function v3add(a, b) {
  return [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
}
function v3norm(a) {
  var l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
}
function v3lum(a) {
  return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
}

function paletteAt(altDeg) {
  var i = 0;
  while (i < SKY_KEYS.length - 2 && SKY_KEYS[i + 1].alt < altDeg) i++;
  var a = SKY_KEYS[i];
  var b = SKY_KEYS[i + 1];
  var k = clamp((altDeg - a.alt) / (b.alt - a.alt), 0, 1);
  k = k * k * (3 - 2 * k);
  return {
    zenith: v3mix(a.zenith, b.zenith, k),
    horizon: v3mix(a.horizon, b.horizon, k),
    glow: v3mix(a.glow, b.glow, k),
    light: v3mix(a.light, b.light, k),
    glowK: lerp(a.glowK, b.glowK, k),
    lightK: lerp(a.lightK, b.lightK, k),
    sunsetK: lerp(a.sunsetK, b.sunsetK, k),
  };
}

// Computes camera framing oriented toward the equator (south in the northern hemisphere).
// Compresses azimuth so sunrise and sunset remain inside the viewport margins, and
// compresses elevation so solar noon stays visible within the card aspect ratio.
function viewFrame(ms, lat, hfov) {
  var yaw = lat >= 0 ? Math.PI : 0;
  var dec = sunCoords(astroDays(ms)).dec;
  var phi = lat * RAD;
  var x = Math.sin(dec) / Math.max(Math.cos(phi), 0.01);
  var riseAz = Math.acos(clamp(x, -1, 1));
  var dev = clamp(Math.abs(wrapPi(riseAz - yaw)), 35 * RAD, 170 * RAD);
  var kAz = clamp((hfov * 0.5 * 0.84) / dev, 0.3, 1.25);
  var noon = Math.PI / 2 - Math.abs(phi - dec);
  var kEl = noon > 0 ? Math.min(1, (25 * RAD) / noon) : 1;
  return { yaw: yaw, kAz: kAz, kEl: kEl };
}

function viewDir(az, alt, frame) {
  var rel = wrapPi(az - frame.yaw) * frame.kAz;
  var el = alt > 0 ? alt * frame.kEl : alt;
  var ce = Math.cos(el);
  return [Math.sin(rel) * ce, Math.sin(el), Math.cos(rel) * ce];
}

// Builds the shader target state for a timestamp and forecast sample.
// Input: { t, lat, lon, hfov, cond, cloud (0..100), precip (mm/h), windMs, bearing, tempC }
function buildSkyTarget(o) {
  var frame = viewFrame(o.t, o.lat, o.hfov);
  var sun = sunPosition(o.t, o.lat, o.lon);
  var moon = moonPosition(o.t, o.lat, o.lon);
  var ill = moonIllumination(o.t);
  var altDeg = sun.alt / RAD;
  var moonAltDeg = moon.alt / RAD;
  var P = paletteAt(altDeg);
  var c = conditionLook(o.cond);

  var wet = c.rain || c.snow || c.hail || c.lightning;
  var cover = c.cover;
  if (o.cloud !== undefined) {
    cover = clamp(0.2 * c.cover + 0.8 * (o.cloud / 100), 0, 1);
    if (wet) cover = Math.max(cover, 0.85);
  }
  var rain = c.rain;
  var snow = c.snow;
  var hail = c.hail;
  if (o.precip !== undefined && wet) {
    var k = clamp(0.45 + o.precip / 3, 0.45, 1.25);
    rain = clamp(rain * k * 1.3, 0, 1);
    snow = clamp(snow * k * 1.3, 0, 1);
    hail = clamp(hail * k * 1.3, 0, 1);
  }

  var dayF = smooth(-8, 8, altDeg);
  var nightF = 1 - dayF;
  var overcast = smooth(0.55, 1, cover) * (0.75 + 0.25 * c.dark);
  var storm = 1 - 0.55 * c.dark;
  var gz = v3scale(v3mix(GREY_NIGHT_Z, GREY_DAY_Z, dayF), storm);
  var gh = v3scale(v3mix(GREY_NIGHT_H, GREY_DAY_H, dayF), storm);
  var zenith = v3mix(P.zenith, gz, overcast);
  var horizon = v3mix(P.horizon, gh, overcast);
  if (c.fog) {
    var l = v3lum(horizon) * 1.15;
    horizon = v3mix(horizon, [l, l, l * 1.03], 0.6 * c.fog);
    zenith = v3mix(zenith, horizon, 0.55 * c.fog);
  }
  if (c.haze) {
    horizon = v3mix(horizon, v3scale(DUST, 0.15 + 0.85 * dayF), 0.55 * c.haze);
    zenith = v3mix(zenith, v3scale(DUST, 0.08 + 0.4 * dayF), 0.35 * c.haze);
  }
  var glow = v3scale(P.glow, P.glowK * (1 - 0.92 * overcast) * (1 - 0.5 * c.fog));

  var sunDir = viewDir(sun.az, sun.alt, frame);
  var moonDir = viewDir(moon.az, moon.alt, frame);

  var sunI = P.lightK;
  var moonI = smooth(-2, 10, moonAltDeg) * ill.fraction * 0.16 * nightF;
  var sunLight = v3scale(P.light, sunI);
  var moonLight = v3scale(MOONLIGHT, moonI);
  var w = sunI / (sunI + moonI + 1e-4);
  var lightDir = sunI + moonI > 1e-4 ? v3norm(v3mix(moonDir, sunDir, w)) : [0, 1, 0];
  var lightCol = v3scale(v3add(sunLight, moonLight), 1 - 0.6 * c.dark);

  var ambTop = v3add(v3scale(zenith, 0.9), v3scale(horizon, 0.25));
  var ambBot = v3add(v3scale(horizon, 0.5), v3scale(zenith, 0.12));
  ambTop = v3add(ambTop, [0.006, 0.008, 0.016]);
  // Subtle warm bounce on nocturnal overcast clouds to simulate ambient ground light.
  ambBot = v3add(ambBot, v3scale([0.03, 0.022, 0.014], nightF * cover));
  ambTop = v3add(ambTop, v3scale(moonLight, 0.3));
  ambTop = v3scale(ambTop, 1 - 0.45 * c.dark);
  ambBot = v3scale(ambBot, 1 - 0.45 * c.dark);

  var ridge = v3scale(v3mix(RIDGE_NIGHT, RIDGE_DAY, dayF), 1 - 0.35 * c.dark);
  var snowGround = Math.max(c.snow, o.tempC !== undefined && o.tempC < -1 && cover > 0.6 ? 0.4 : 0);
  if (snowGround) ridge = v3mix(ridge, v3mix(SNOW_NIGHT, SNOW_DAY, dayF), 0.65 * snowGround);

  // Phase angle in radians for lunar disc shading; mirrored in the southern hemisphere.
  var phaseAngle = ill.phase * 2 * Math.PI * (o.lat >= 0 ? 1 : -1);

  var windMs = (o.windMs || 0) + c.wind * 9;
  var toward = (o.bearing === undefined ? 270 : o.bearing + 180) * RAD;
  var rel = wrapPi(toward - frame.yaw);
  // Enforce a minimum lateral wind component so cloud drift remains visible across
  // the viewport even when wind blows directly toward or away from the camera.
  var side = Math.sin(rel);
  side = (side < 0 ? -1 : 1) * Math.max(Math.abs(side), 0.6);
  var ahead = Math.cos(rel);
  var wl = Math.sqrt(side * side + ahead * ahead);
  var windDir = [side / wl, ahead / wl];

  return {
    sunDir: sunDir,
    moonDir: moonDir,
    lightDir: lightDir,
    lightCol: lightCol,
    sunCol: v3scale(P.light, (1 - 0.3 * c.dark) * (1 - 0.95 * overcast)),
    zenith: zenith,
    horizon: horizon,
    glow: glow,
    ambTop: ambTop,
    ambBot: ambBot,
    ridge: ridge,
    sunset: P.sunsetK * (1 - 0.7 * overcast),
    sunVis: smooth(-2, 0.5, altDeg),
    moonVis: smooth(-1, 3, moonAltDeg) * (0.3 + 0.7 * nightF),
    moonPhase: phaseAngle,
    moonFrac: ill.fraction,
    night: smooth(-4, -13, altDeg) * (1 - 0.8 * c.fog),
    cover: cover,
    dark: c.dark,
    rain: rain,
    snow: snow,
    hail: hail,
    fog: c.fog,
    haze: c.haze,
    lightning: c.lightning,
    exposure: 1 + 0.7 * nightF,
    windDir: windDir,
    windSpeed: 0.05 + Math.min(windMs, 20) * 0.014,
    slant: -Math.sin(rel) * Math.min(windMs / 14, 1) * 0.35,
    altDeg: altDeg,
  };
}

// Target keys interpolated per frame by the card renderer.
var SKY_VEC3 = ["sunDir", "moonDir", "lightDir", "lightCol", "sunCol", "zenith", "horizon", "glow", "ambTop", "ambBot", "ridge"];
var SKY_FLOAT = ["sunset", "sunVis", "moonVis", "moonFrac", "night", "cover", "dark", "rain", "snow", "hail", "fog", "haze", "exposure"];

// ---- 50-shader.js ----
// Single-pass procedural sky fragment shader (WebGL 1 / GLSL ES 1.00).
// Renders the atmospheric gradient, celestial bodies, raymarched volumetric clouds,
// lightning, layered parallax terrain with aerial perspective, fog, and precipitation.
// Raymarch sample counts (STEPS, LSTEPS) are injected as #define directives at compile time.
// With CLOUD_TEX defined (cinema tier) the clouds come from the accumulated cloud pass in
// 55-cinema.js instead of the inline raymarch, and light shafts are added on top.

const SKY_VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const SKY_PRECISION = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
`;

// Uniforms and helpers shared by the sky shader and the cinema cloud pass.
const SKY_COMMON = `
uniform vec2 uRes;
uniform float uTime;
uniform sampler2D uNoise;
uniform vec3 uSunDir;
uniform vec3 uMoonDir;
uniform vec3 uLightDir;
uniform vec3 uLightCol;
uniform vec3 uSunCol;
uniform vec3 uZenith;
uniform vec3 uHorizon;
uniform vec3 uGlow;
uniform vec3 uAmbTop;
uniform vec3 uAmbBot;
uniform vec3 uRidge;
uniform float uSunset;
uniform float uSunVis;
uniform float uMoonVis;
uniform float uMoonPhase;
uniform float uMoonFrac;
uniform float uNight;
uniform float uCover;
uniform float uDark;
uniform float uRain;
uniform float uSnow;
uniform float uHail;
uniform float uFog;
uniform float uHaze;
uniform float uExposure;
uniform vec2 uWind;
uniform float uSlant;
uniform float uFlash;
uniform float uFlashAz;
uniform float uBolt;
uniform float uBoltSeed;
uniform float uHfov;
uniform float uHMin;
uniform float uHMax;
uniform float uFront;
uniform vec2 uPar;
uniform float uScenery;

// Cloud slab altitude bounds [CB, CT] and maximum raymarch distance in world units.
const float CB = 1.0;
const float CT = 2.6;
const float TMAX = 44.0;

float hash11(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

// Single-lookup 3D value noise using a 256x256 RG noise atlas where G stores R shifted
// by (37, 17), encoding adjacent z-slices for hardware bilinear interpolation.
float noise3(vec3 x) {
  vec3 p = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  vec2 uv = (p.xy + vec2(37.0, 17.0) * p.z) + f.xy;
  vec2 rg = texture2D(uNoise, (uv + 0.5) / 256.0).yx;
  return mix(rg.x, rg.y, f.z);
}

float noise1(float x) {
  float i = floor(x);
  float f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(hash11(i), hash11(i + 1.0), f);
}

// 5-octave 1D fBM normalized to [0, 1]; ridged blends between rolling hills and sharp peaks.
float terrain(float x, float ridged) {
  float s = 0.0;
  float a = 0.5;
  float f = 1.0;
  for (int i = 0; i < 5; i++) {
    float n = noise1(x * f + float(i) * 17.31);
    n = mix(n, 1.0 - abs(2.0 * n - 1.0), ridged);
    s += a * n;
    a *= 0.5;
    f *= 2.13;
  }
  return s / 0.96875;
}

// Guarded 2D normalization that avoids NaN on degenerate zero-length horizontal projections.
vec2 safeNorm2(vec2 v) {
  float l = length(v);
  return l > 1e-5 ? v / l : vec2(0.0, 1.0);
}

// Henyey-Greenstein phase function for forward and backward cloud scattering.
float hg(float mu, float g) {
  float g2 = g * g;
  float denom = max(1.0 + g2 - 2.0 * g * clamp(mu, -1.0, 1.0), 1e-4);
  return (1.0 - g2) / (denom * sqrt(denom));
}

// Exponential shoulder compressor above 0.8 linear to prevent harsh highlight clipping.
vec3 softClip(vec3 c) {
  vec3 hi = 1.0 - 0.2 * exp(-(c - 0.8) / 0.2);
  return mix(c, hi, step(0.8, c));
}

// Sky dome

// Evaluates background sky radiance. Setting sharp = 0 omits the tight solar corona
// so horizon samples reused for haze and fog do not stretch into a vertical glare band.
vec3 skyColor(vec3 rd, float sharp) {
  float y = clamp(rd.y, 0.0, 1.0);
  float hy = 1.0 - y;
  float hy2 = hy * hy;
  vec3 c = mix(uZenith, uHorizon, hy2 * hy2 * hy);
  float mu = clamp(dot(rd, uSunDir), 0.0, 1.0);
  if (mu > 0.0001) {
    float mu2 = mu * mu;
    float mu4 = mu2 * mu2;
    c += uGlow * (0.18 * mu4 + sharp * (0.45 * pow(mu, 32.0) + 1.2 * pow(mu, 512.0)));
  }
  if (uSunset > 0.001) {
    vec2 a = safeNorm2(rd.xz);
    vec2 b = safeNorm2(uSunDir.xz);
    float side = clamp(dot(a, b) * 0.5 + 0.5, 0.0, 1.0);
    if (side > 0.0001) c += uGlow * uSunset * pow(side, 2.5) * exp(-y * 9.0) * 0.9;
  }
  if (uMoonVis > 0.001 && uMoonFrac > 0.001) {
    float mm = clamp(dot(rd, uMoonDir), 0.0, 1.0);
    if (mm > 0.0001) c += vec3(0.5, 0.58, 0.75) * uMoonVis * uMoonFrac * (0.02 * pow(mm, 8.0) + 0.07 * pow(mm, 220.0));
  }
  if (rd.y < 0.0) c = mix(uHorizon, uHorizon * 0.55, clamp(-rd.y * 5.0, 0.0, 1.0));
  return c;
}
`;

const SKY_FRAG =
  SKY_PRECISION +
  SKY_COMMON +
  `
vec3 starField(float az, float hh) {
  vec2 g = vec2(az, hh) * 62.0;
  vec2 id = floor(g);
  vec2 f = fract(g) - 0.5;
  float r = hash12(id);
  if (r > 0.075) return vec3(0.0);
  vec2 o = (vec2(hash12(id + 7.13), hash12(id + 3.71)) - 0.5) * 0.7;
  float pxPerCell = uRes.x / (uHfov * 62.0);
  float d = length(f - o) * pxPerCell;
  float b = hash12(id + 11.9);
  b = pow(b, 6.0) * 1.6 + 0.05;
  float tw = 0.7 + 0.3 * sin(uTime * (1.3 + r * 30.0) + r * 600.0);
  float s = (1.0 - smoothstep(0.0, 0.55 + b * 0.5, d)) * b * tw;
  vec3 c = mix(vec3(1.0, 0.86, 0.72), vec3(0.75, 0.84, 1.0), hash12(id + 5.3));
  return c * s;
}

vec3 milkyWay(float az, float hh) {
  float center = 0.32 + 0.28 * sin(az * 0.7 + 1.3);
  float band = exp(-pow((hh - center) / 0.13, 2.0));
  float n = noise3(vec3(az * 5.0, hh * 7.0, 2.0)) * 0.6 + noise3(vec3(az * 13.0, hh * 15.0, 5.0)) * 0.4;
  return vec3(0.75, 0.8, 1.0) * band * smoothstep(0.35, 0.8, n) * 0.022;
}

vec3 moonDisc(vec3 rd) {
  vec3 m = uMoonDir;
  if (dot(rd, m) < 0.9) return vec3(0.0);
  vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), m));
  vec3 up = cross(m, right);
  float R = 0.038;
  vec2 q = vec2(dot(rd, right), dot(rd, up)) / R;
  float d = length(q);
  if (d > 1.1) return vec3(0.0);
  float z = sqrt(max(1.0 - d * d, 0.0));
  vec3 n = vec3(q, z);
  vec3 L = vec3(sin(uMoonPhase), 0.0, -cos(uMoonPhase));
  float lit = smoothstep(-0.06, 0.12, dot(n, L));
  float maria = noise3(vec3(q * 2.2 + 4.0, 3.0)) * 0.6 + noise3(vec3(q * 5.0 + 9.0, 7.0)) * 0.4;
  float tex = 0.7 + 0.3 * smoothstep(0.62, 0.38, maria);
  float edge = 1.0 - smoothstep(0.94, 1.0, d);
  return vec3(1.0, 0.96, 0.88) * (lit * tex * 1.3 + 0.03) * edge;
}

#ifndef CLOUD_TEX
// Volumetric clouds

float cloudField(vec3 q) {
  return noise3(q) * 0.52 + noise3(q * 2.07 + vec3(3.1, 1.7, 8.3)) * 0.3 + noise3(q * 4.33 + vec3(7.2, 4.1, 2.9)) * 0.18;
}

float density(vec3 p, float detail) {
  float h = (p.y - CB) / (CT - CB);
  if (h <= 0.0 || h >= 1.0) return 0.0;
  vec3 q = p * 0.45;
  q.xz += uWind;
  q.y -= uTime * 0.01;
  float n = cloudField(q);
  float thr = mix(0.8, 0.27, uCover);
  float top = mix(0.6, 1.0, uCover * uCover);
  float prof = smoothstep(0.0, 0.14, h) * (1.0 - smoothstep(top * 0.45, top, h));
  float d = n - thr - (1.0 - prof) * 0.3;
  if (d <= 0.0) return 0.0;
  if (detail > 0.5) {
    float e = noise3(q * 6.1 + vec3(0.0, uTime * 0.05, 0.0)) * 0.62 + noise3(q * 13.7) * 0.38;
    d -= e * 0.085 * (1.0 + h);
    if (d <= 0.0) return 0.0;
  }
  return min(d * 5.0, 1.0);
}

float lightDepth(vec3 p) {
  float od = 0.0;
  for (int j = 0; j < LSTEPS; j++) {
    float s = (float(j) + 0.5) / float(LSTEPS);
    od += density(p + uLightDir * (0.06 + s * s * 1.3), 0.0);
  }
  float h = clamp((CT - p.y) / (CT - CB), 0.0, 1.0);
  float slab = max(uCover - 0.55, 0.0) * 6.0 * (1.0 + uDark) * h / max(uLightDir.y, 0.2);
  return od * 4.35 / float(LSTEPS) + slab;
}

// Raymarches the horizontal cloud slab with dual-lobe Henyey-Greenstein scattering,
// Beer-Lambert + powder attenuation, and per-pixel jitter to suppress banding.
vec4 clouds(vec3 rd, float jit, float az, out float dist) {
  dist = TMAX;
  if (rd.y < 0.012 || uCover < 0.01) return vec4(0.0);
  float t0 = CB / rd.y;
  if (t0 > TMAX) return vec4(0.0);
  float t1 = min(CT / rd.y, TMAX);
  float dt = (t1 - t0) / float(STEPS);
  float t = t0 + dt * jit;
  float T = 1.0;
  vec3 acc = vec3(0.0);
  float mu = dot(rd, uLightDir);
  float ph = 0.7 * hg(mu, 0.62) + 0.3 * hg(mu, -0.2);
  float flash = uFlash * exp(-abs(az - uFlashAz) * 3.2);
  float first = -1.0;
  float sigmaK = 3.4 + 2.6 * uDark;
  for (int i = 0; i < STEPS; i++) {
    vec3 p = rd * t;
    float d = density(p, 1.0);
    if (d > 0.001) {
      if (first < 0.0) first = t;
      float h = clamp((p.y - CB) / (CT - CB), 0.0, 1.0);
      float od = lightDepth(p);
      float beer = exp(-od) * 0.8 + exp(-od * 0.22) * 0.25;
      float powder = 1.0 - 0.5 * exp(-d * 7.0);
      vec3 amb = mix(uAmbBot, uAmbTop, h * h);
      vec3 L = uLightCol * beer * (0.3 + 0.7 * ph) * powder + amb;
      L += vec3(0.8, 0.85, 1.0) * flash * (1.4 - h) * 0.9;
      float a = 1.0 - exp(-d * sigmaK * dt);
      acc += T * a * L;
      T *= 1.0 - a;
      if (T < 0.015) break;
    }
    t += dt;
  }
  if (first > 0.0) dist = first;
  float fade = 1.0 - smoothstep(TMAX * 0.5, TMAX, dist);
  return vec4(acc, 1.0 - T) * fade;
}
#else
uniform sampler2D uClouds;

// Crepuscular rays (screen-space radial light shafts). Marches from each pixel toward
// the sun over the accumulated cloud alpha: sunlit air crossing broken cloud gaps adds
// warm forward scatter, while completely clear or fully sealed skies stay unaffected.
vec3 shafts(vec2 uv, vec3 rd, float jit, float cover, float hh) {
  if (uSunVis < 0.001 || uCover < 0.12 || hh < uFront - 0.05) return vec3(0.0);
  float azS = atan(uSunDir.x, uSunDir.z);
  float hhS = uSunDir.y / max(length(uSunDir.xz), 0.001);
  vec2 sp = vec2((azS - uPar.x * 0.015) / uHfov + 0.5, (hhS - uPar.y * 0.012 - uHMin) / (uHMax - uHMin));
  float frame = 1.0 - smoothstep(0.6, 1.25, abs(sp.x - 0.5));
  float mu = clamp(dot(rd, uSunDir), 0.0, 1.0);
  if (frame <= 0.0 || mu < 0.001) return vec3(0.0);
  float halo = pow(mu, 4.0) * 0.6 + pow(mu, 32.0) * 0.4;
  if (halo < 0.002) return vec3(0.0);
  vec2 d = sp - uv;
  float len = length(d * vec2(uRes.x / uRes.y, 1.0));
  vec2 stepv = d * min(1.0, 0.85 / max(len, 0.001)) / float(SHAFT_STEPS);
  vec2 p = uv + stepv * jit;
  float open = 0.0;
  float wsum = 0.0;
  float w = 1.0;
  for (int i = 0; i < SHAFT_STEPS; i++) {
    open += (1.0 - texture2D(uClouds, p).a) * w;
    wsum += w;
    w *= 0.94;
    p += stepv;
  }
  open = clamp(open / wsum, 0.0, 1.0);
  // Require both cloud presence and sunlit gaps so clear skies stay unchanged.
  float breaks = smoothstep(0.12, 0.38, uCover) * (1.0 - smoothstep(0.88, 0.99, uCover));
  float beam = open > 0.001 ? pow(open, 2.2) * smoothstep(0.12, 0.65, open) : 0.0;
  float k = 0.42 * (0.45 + 1.05 * uSunset + 0.5 * uHaze + 0.35 * uFog) * uSunVis * frame * breaks;
  return uGlow * halo * k * beam * (1.0 - 0.6 * cover);
}
#endif

// Terrain silhouettes (uScenery: 0 = none, 1 = mountains, 2 = hills)

float crest0(float x) {
  if (uScenery < 1.5) return 0.035 + 0.2 * (terrain(x * 1.3 + 3.0, 0.7) - 0.45);
  return 0.012 + 0.06 * (terrain(x * 1.1 + 3.0, 0.0) - 0.5);
}
float crest1(float x) {
  if (uScenery < 1.5) return -0.005 + 0.13 * (terrain(x * 2.2 + 11.0, 0.5) - 0.45);
  return -0.012 + 0.05 * (terrain(x * 1.7 + 11.0, 0.0) - 0.5);
}
float crest2(float x) {
  if (uScenery < 1.5) return -0.045 + 0.075 * (terrain(x * 3.6 + 23.0, 0.25) - 0.45);
  return -0.04 + 0.04 * (terrain(x * 2.6 + 23.0, 0.0) - 0.5);
}
float crestFront(float x) {
  return uFront + 0.075 * (terrain(x * 1.6 + 41.0, 0.0) - 0.5);
}

vec3 ridgeColor(float c, float hh, float haze, vec3 hz, vec3 rd, float pxh) {
  float below = clamp((c - hh) * 5.0, 0.0, 1.0);
  float k = clamp(haze + below * 0.16 * (1.0 - haze) + uFog * 0.35 + uRain * 0.15 + uHaze * 0.15, 0.0, 0.97);
  vec3 col = mix(uRidge, hz, k);
  vec2 a = safeNorm2(rd.xz);
  vec2 b = safeNorm2(uSunDir.xz);
  float side = clamp(dot(a, b), 0.0, 1.0);
  float s2 = side * side;
  float rim = (1.0 - smoothstep(0.0, pxh * 3.0, c - hh)) * (s2 * s2 * s2) * (uSunset * 0.8 + 0.2 * uSunVis);
  return col + uGlow * rim * 0.6;
}

// Screen-space precipitation layers

float rainLayer(vec2 p, float scale, float speed, float amount, float px, float seed, float width) {
  p.x += p.y * uSlant;
  vec2 q = vec2(p.x * scale, p.y * scale * 0.18 + uTime * speed + seed);
  float cx = floor(q.x);
  q.y += hash11(cx + seed * 13.0) * 10.0;
  vec2 id = vec2(cx, floor(q.y));
  vec2 f = fract(q);
  if (hash12(id + seed) > amount * 0.9) return 0.0;
  float x0 = 0.15 + 0.7 * hash12(id + 7.7 + seed);
  float w = px * scale * width;
  float line = 1.0 - smoothstep(0.0, w, abs(f.x - x0));
  float len = 0.25 + 0.35 * hash12(id + 3.3);
  return line * (1.0 - smoothstep(0.0, len, f.y));
}

float flakeLayer(vec2 p, float scale, float speed, float amount, float px, float seed, float size, float sway) {
  p.x += p.y * uSlant * 0.6;
  vec2 q = p * scale;
  q.y += uTime * speed;
  vec2 id = floor(q);
  vec2 f = fract(q) - 0.5;
  float r = hash12(id + seed);
  if (r > amount) return 0.0;
  vec2 o = (vec2(hash12(id + 1.3 + seed), hash12(id + 5.1 + seed)) - 0.5) * 0.55;
  o.x += sin(uTime * (0.8 + r) + r * 40.0) * sway;
  float d = length(f - o) / (px * scale);
  return 1.0 - smoothstep(size * 0.35, size, d);
}

#ifdef EPIC
uniform vec3 uEpicHz;
#endif
// OVER(X, K) composites layer X with coverage K; GLOW(X) adds emitted light. Under EPIC the
// output starts transparent: A accumulates the coverage of the overlay layers (fog, haze,
// precipitation) and emitted light (lightning) goes to add, attenuated by layers drawn over it.
#ifdef EPIC
#define OVER(X, K) { float k_ = (K); col = mix(col, (X), k_); A = mix(A, 1.0, k_); add *= 1.0 - k_; }
#define GLOW(X) add += (X);
#else
#define OVER(X, K) { float k_ = (K); col = mix(col, (X), k_); }
#define GLOW(X) col += (X);
#endif

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float azB = (uv.x - 0.5) * uHfov;
  float az = azB + uPar.x * 0.015;
  float hh = mix(uHMin, uHMax, uv.y) + uPar.y * 0.012;
  vec3 rd = normalize(vec3(sin(az), hh, cos(az)));
  float pxh = (uHMax - uHMin) / uRes.y;
  // Interleaved gradient noise (Jimenez 2014) offsets the initial raymarch step per pixel.
  float jit = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));

#ifdef EPIC
  // Sky and clouds come from the engine canvas underneath; start from a transparent layer.
  vec3 col = vec3(0.0);
  float A = 0.0;
  vec3 add = vec3(0.0);
  vec3 hz = mix(skyColor(normalize(vec3(rd.x, 0.03, rd.z)), 0.0), uEpicHz, 0.85);
  // The engine renders no stars: add them at night, fading out between 20% and 70% cover.
  if (uNight > 0.001 && hh > -0.05) {
    float above = smoothstep(-0.02, 0.12, hh);
    GLOW((starField(az, hh) + milkyWay(az, hh)) * uNight * above * (1.0 - smoothstep(0.2, 0.7, uCover)))
  }
#else
  vec3 col = skyColor(rd, 1.0);
  vec3 hz = skyColor(normalize(vec3(rd.x, 0.03, rd.z)), 0.0);

  if (uNight > 0.001 && hh > -0.05) {
    float above = smoothstep(-0.02, 0.12, hh);
    col += (starField(az, hh) + milkyWay(az, hh)) * uNight * above;
  }
  if (uMoonVis > 0.001) col += moonDisc(rd) * uMoonVis;
  if (uSunVis > 0.001) {
    float mu = dot(rd, uSunDir);
    // Attenuate the solar disc under overcast skies while leaving a muted glow in fog.
    float veil = (1.0 - smoothstep(0.7, 0.92, uCover)) * (1.0 - 0.7 * uFog);
    col += uSunCol * smoothstep(0.9988, 0.99905, mu) * 9.0 * uSunVis * veil;
  }

#ifdef CLOUD_TEX
  // Cinema: clouds arrive shaded and hazed from the cloud pass. Lightning lights them
  // here, so the accumulated layer stays steady while the flash stays instant.
  vec4 cl = texture2D(uClouds, uv);
  cl.rgb += vec3(0.8, 0.85, 1.0) * uFlash * exp(-abs(az - uFlashAz) * 3.2) * 0.8 * cl.a;
  col = col * (1.0 - cl.a) + cl.rgb;
  col += shafts(uv, rd, jit, cl.a, hh);
#else
  float dist;
  vec4 cl = clouds(rd, jit, az, dist);
  // Blend distant clouds into the horizon color via exponential aerial perspective.
  cl.rgb = mix(cl.rgb, hz * cl.a, (1.0 - exp(-dist * 0.035)) * 0.85);
  col = col * (1.0 - cl.a) + cl.rgb;
#endif
#endif

  GLOW(vec3(0.55, 0.6, 0.8) * uFlash * 0.1 * exp(-abs(az - uFlashAz) * 2.0) * smoothstep(-0.1, 0.3, hh))

  if (uBolt > 0.001 && hh < 0.32 && hh > -0.12) {
    float bx = uFlashAz + (noise1(hh * 18.0 + uBoltSeed) - 0.5) * 0.07 + (noise1(hh * 55.0 + uBoltSeed * 1.7) - 0.5) * 0.025;
    float dx = abs(az - bx) / (uHfov / uRes.x);
    float fadeTop = 1.0 - smoothstep(0.24, 0.32, hh);
    GLOW(vec3(0.8, 0.85, 1.0) * (exp(-dx * dx * 0.5) * 6.0 + exp(-dx * 0.25) * 0.25) * uBolt * fadeTop)
  }

#ifndef EPIC
  // Terrain (ridges and foreground) is not drawn under EPIC.
  float cf = uFront;
  if (uScenery > 0.5) {
    float c0 = crest0(azB + uPar.x * 0.025);
    OVER(ridgeColor(c0, hh, 0.6, hz, rd, pxh), 1.0 - smoothstep(c0 - pxh, c0 + pxh, hh));
    float c1 = crest1(azB + uPar.x * 0.04);
    OVER(ridgeColor(c1, hh, 0.4, hz, rd, pxh), 1.0 - smoothstep(c1 - pxh, c1 + pxh, hh));
    float c2 = crest2(azB + uPar.x * 0.06);
    OVER(ridgeColor(c2, hh, 0.2, hz, rd, pxh), 1.0 - smoothstep(c2 - pxh, c2 + pxh, hh));
    cf = crestFront(azB + uPar.x * 0.09);
  }
  {
    // Foreground meadow silhouette with directional solar rim lighting along the crest.
    vec3 g = mix(uRidge * 0.72, hz, 0.08 + uFog * 0.3 + uRain * 0.08);
    g *= 0.8 + 0.2 * smoothstep(uHMin, cf, hh);
    vec2 ga = safeNorm2(rd.xz);
    vec2 gb = safeNorm2(uSunDir.xz);
    float gs = clamp(dot(ga, gb), 0.0, 1.0);
    float gs2 = gs * gs;
    float rim = (1.0 - smoothstep(0.0, pxh * 2.5, cf - hh)) * (gs2 * gs2) * (uSunset * 0.9 + 0.25 * uSunVis);
    g += uGlow * rim * 0.5 + hz * (1.0 - smoothstep(0.0, pxh * 1.5, cf - hh)) * 0.12;
    OVER(g, 1.0 - smoothstep(cf - pxh * 0.75, cf + pxh * 0.75, hh));
  }

#endif

  vec3 fogc = mix(hz, vec3(dot(hz, vec3(0.3, 0.55, 0.15))), 0.4) * 1.08 + uAmbTop * 0.1;
  if (uFog > 0.001) {
    float fn = noise3(vec3(azB * 2.5 + uTime * 0.015, hh * 9.0, uTime * 0.01));
    float fb = uFog * exp(-max(hh + 0.02, 0.0) * 6.0) * (0.65 + 0.35 * fn);
    OVER(fogc, clamp(fb, 0.0, 0.95));
    OVER(fogc, uFog * 0.25);
  }
  OVER(hz * 0.9, uRain * 0.25 * exp(-max(hh, 0.0) * 5.0));
  if (uHaze > 0.001) OVER(uHorizon * 1.05, uHaze * 0.3);

  vec2 sp = vec2(gl_FragCoord.x / uRes.y, uv.y);
  float px = 1.0 / uRes.y;
  if (uRain > 0.01) {
    float r = rainLayer(sp, 13.0, 2.1, uRain, px, 0.0, 1.6) * 0.6
            + rainLayer(sp, 23.0, 2.7, uRain, px, 1.7, 1.2) * 0.42
            + rainLayer(sp, 38.0, 3.3, uRain, px, 3.3, 1.0) * 0.3;
    vec3 rc = mix(uHorizon, vec3(0.9), 0.55) * 0.8 + uAmbTop + vec3(0.6, 0.65, 0.8) * uFlash * 0.5;
    OVER(rc, clamp(r, 0.0, 1.0) * 0.55);
  }
  if (uSnow > 0.01) {
    float s = flakeLayer(sp, 6.0, 1.6, uSnow * 0.55, px, 0.0, 3.4, 0.16)
            + flakeLayer(sp, 10.0, 1.8, uSnow * 0.6, px, 2.1, 2.4, 0.14) * 0.8
            + flakeLayer(sp, 16.0, 2.0, uSnow * 0.65, px, 4.7, 1.7, 0.12) * 0.6;
    vec3 sc = clamp(uAmbTop * 2.5 + uLightCol * 0.4, vec3(0.16), vec3(1.0));
    OVER(sc, clamp(s, 0.0, 1.0) * 0.9);
  }
  if (uHail > 0.01) {
    float g = flakeLayer(sp, 9.0, 9.0, uHail * 0.45, px, 8.0, 2.8, 0.02)
            + flakeLayer(sp, 15.0, 11.0, uHail * 0.5, px, 9.5, 2.0, 0.02) * 0.7;
    vec3 gc = clamp(uAmbTop * 2.8 + uLightCol * 0.5, vec3(0.2), vec3(1.0));
    OVER(gc, clamp(g, 0.0, 1.0) * 0.85);
  }

  // Exposure, soft highlight roll-off, gamma encoding, and 8-bit dithering to reduce banding.
#ifdef EPIC
  // col is premultiplied by A: unpremultiply, tone map, then premultiply again. Emitted light
  // in add carries no coverage and is added over the engine image.
  vec3 base = A > 0.0005 ? col / A : vec3(0.0);
  base = pow(softClip(max(base * uExposure, vec3(0.0))), vec3(1.0 / 2.2));
  vec3 light = pow(softClip(add * uExposure), vec3(1.0 / 2.2));
  float dith = (hash12(gl_FragCoord.xy + fract(uTime) * 17.0) - 0.5) / 255.0;
  gl_FragColor = vec4((base + dith) * A + light, A);
#else
  col *= uExposure;
  col = softClip(max(col, vec3(0.0)));
  col = pow(col, vec3(1.0 / 2.2));
  col += (hash12(gl_FragCoord.xy + fract(uTime) * 17.0) - 0.5) / 255.0;
  gl_FragColor = vec4(col, 1.0);
#endif
}
`;

// ---- 55-cinema.js ----
// Cinema quality tier (WebGL 2 / GLSL ES 3.00).
// Renders clouds in a dedicated reduced-resolution pass into a ping-pong RGBA16F history
// buffer with temporal reprojection for wind drift and pointer parallax. Shapes come
// from tileable 3D Perlin-Worley and Worley volumes baked once on the GPU; shading
// combines multi-lobe Henyey-Greenstein scattering, 3-octave multiple scattering,
// backlit silver lining, and height-aware ambient occlusion. The composite pass
// (CLOUD_TEX in 50-shader.js) layers the clouds and evaluates crepuscular rays.
// References: Schneider & Vos (GPU Pro 7), Hillaire (Frostbite 2016), Wrenninge (2013).

const SKY_VERT3 = `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

// Compatibility preamble allowing GLSL ES 1.00 SKY_COMMON to compile under ES 3.00.
const CLOUD_HEAD = `
precision highp float;
precision highp sampler3D;
#define texture2D texture
`;

const CLOUD_PASS = `
uniform sampler3D uShape;
uniform sampler3D uDetail;
uniform sampler2D uHistory;
uniform float uBlend;
uniform vec2 uPrevPar;
uniform vec2 uWindDelta;
uniform vec2 uJitter;
uniform float uFrame;
out vec4 outColor;

// Noise tilings per world unit; chosen so the 4096-unit wind offset wraps on an exact
// integer tile count (1000 shape tiles, 8000 detail tiles) with zero seam pops.
const float SHAPE = 0.10986328125;
const float DETAIL = 0.87890625;
// Converts legacy wind offsets (in 0.45x noise space) back into world units.
const float WIND_K = 2.2222222;
const float SIG = 12.0;
const float GAIN = 0.96;

float remap(float v, float a, float b, float c, float d) {
  return c + (v - a) / max(b - a, 1e-4) * (d - c);
}

// Mesoscale coverage map forming distinct cloud banks and clear-sky corridors.
// Frequencies align with the 4096-unit wind wrap (1024 and 2048 atlas texels).
float weather(vec3 p) {
  vec2 w = p.xz * 0.45 + uWind;
  return noise3(vec3(w * 0.25, 1.7)) * 0.65 + noise3(vec3(w * 0.5 + 7.0, 4.2)) * 0.35;
}

float coverage(vec3 p) {
  float c = clamp(uCover, 0.0, 1.0);
  float wm = clamp((weather(p) - 0.5) * 1.9, -0.5, 0.5);
  // Broken skies vary the most. Above about 0.8 the deck closes and only its thickness
  // varies, so cloudy, rainy and stormy skies read as overcast, as in the other tiers.
  float m = max(4.0 * c * (1.0 - c), 0.0);
  float broken = m > 0.0001 ? pow(m, 0.85) : 0.0;
  float spread = mix(0.15, 0.9, broken) * (1.0 - 0.75 * smoothstep(0.62, 0.9, c));
  return clamp(c + wm * spread, 0.0, 1.0);
}

// Base cumulus field: Perlin-Worley carved by low-frequency Worley and shaped by a vertical
// profile (flat condensation bases, billowy tops that grow taller with cover and storms).
float shape(vec3 p, float cov, out float h, out vec3 q) {
  h = (p.y - CB) / (CT - CB);
  q = vec3(0.0);
  if (h <= 0.0 || h >= 1.0 || cov <= 0.01) return 0.0;
  vec2 xz = p.xz + uWind * WIND_K;
  q = vec3(xz.x, p.y * 1.45 - uTime * 0.003, xz.y) * SHAPE;
  vec4 n = textureLod(uShape, q, 0.0);
  float low = dot(n.gba, vec3(0.625, 0.25, 0.125));
  float base = clamp(remap(n.r, (1.0 - low) * 0.26, 1.0, 0.0, 1.0), 0.0, 1.0);
  float top = mix(0.66, 1.0, clamp(cov + uDark * 0.25, 0.0, 1.0));
  float prof = smoothstep(0.0, 0.11, h) * (1.0 - smoothstep(top * 0.55, top, h));
  float thr = mix(0.52, 0.06, cov > 0.0001 ? pow(cov, 0.85) : 0.0);
  float d = max(remap(base * prof, thr, 1.0, 0.0, 1.0), 0.0);
  // Overcast: a stratus deck fills the gaps between cells, thicker where the cells are.
  // It follows the sky's overall cover, so broken and windy skies keep their gaps.
  float deck = smoothstep(0.72, 0.9, uCover) * smoothstep(0.6, 0.85, cov);
  float sprof = smoothstep(0.0, 0.06, h) * (1.0 - smoothstep(0.3, 0.7, h));
  d = max(d, deck * sprof * (0.24 + 0.36 * base));
  return d * smoothstep(0.02, 0.26, cov);
}

// High-frequency erosion: soft wisps near bases, cauliflower billow domes along upper edges.
float erode(float d, vec3 q, float h, float lod) {
  vec3 dq = q * (DETAIL / SHAPE) + vec3(uTime * 0.005, uTime * 0.009, 0.0);
  float hf = dot(textureLod(uDetail, dq, lod).rgb, vec3(0.625, 0.25, 0.125));
  float m = mix(hf, 1.0 - hf, clamp(h * 4.5, 0.0, 1.0));
  return max(remap(d, m * 0.3, 1.0, 0.0, 1.0), 0.0);
}

// Sunward optical depth: geometric march through the shape volume plus large-scale deck
// extinction for thick overcast and storm canopies beyond the local march radius.
float lightDepth(vec3 p, float cov) {
  float od = 0.0;
  float s = 0.07;
  float x = 0.0;
  for (int j = 0; j < LSTEPS; j++) {
    x += s;
    float hh;
    vec3 qq;
    od += shape(p + uLightDir * (x - 0.5 * s), cov, hh, qq) * s;
    s *= 1.65;
  }
  float rest = clamp((CT - p.y) / (CT - CB), 0.0, 1.0);
  float deck = max(uCover - 0.58, 0.0) * 3.8 * (1.0 + 0.9 * uDark) * rest / max(uLightDir.y, 0.22);
  return od * (SIG * (1.0 + 0.45 * uDark)) + deck;
}

// Multi-lobe phase function combining isotropic fill, broad forward scatter, a sharp
// forward silver-lining peak, and gentle back-scatter. c < 1 softens higher octaves.
float phase(float mu, float c) {
  return 0.2 + 0.8 * (0.54 * hg(mu, 0.6 * c) + 0.22 * hg(mu, 0.87 * c) + 0.24 * hg(mu, -0.25 * c));
}

void main() {
  vec2 uv0 = gl_FragCoord.xy / uRes;
  vec2 uv = (gl_FragCoord.xy + uJitter) / uRes;
  float az0 = (uv0.x - 0.5) * uHfov + uPar.x * 0.015;
  float hh0 = mix(uHMin, uHMax, uv0.y) + uPar.y * 0.012;
  vec3 rd0 = normalize(vec3(sin(az0), hh0, cos(az0)));
  float az = (uv.x - 0.5) * uHfov + uPar.x * 0.015;
  float hh = mix(uHMin, uHMax, uv.y) + uPar.y * 0.012;
  vec3 rd = normalize(vec3(sin(az), hh, cos(az)));
  // Interleaved gradient noise advanced by the golden ratio conjugate each frame.
  float jit = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))) + uFrame * 0.618034);

  vec4 cur = vec4(0.0);
  float depth = (CB + CT) * 0.5 / max(rd.y, 0.04);
  if (rd.y > 0.012 && uCover > 0.01 && CB / rd.y < TMAX) {
    float t0 = CB / rd.y;
    float t1 = min(CT / rd.y, TMAX);
    int n = int(clamp((t1 - t0) / 0.045, 20.0, float(STEPS)));
    float dt = (t1 - t0) / float(n);
    float t = t0 + dt * jit;
    vec3 hz = skyColor(normalize(vec3(rd.x, 0.03, rd.z)), 0.0);
    float mu = dot(rd, uLightDir);
    float p0 = phase(mu, 1.0);
    float p1 = phase(mu, 0.45);
    float p2 = phase(mu, 0.15);
    // Light diffused through thick cloud: two-stream transmission falls off as 1 / depth,
    // not exponentially. Weighted up as the sky closes, so overcast stays a bright grey
    // with a lighter patch toward the sun, while cumulus keep their contrast.
    float pd = phase(mu, 0.3) * (0.12 + 0.3 * smoothstep(0.6, 0.95, uCover));
    float px = uHfov / uRes.x;
    float T = 1.0;
    vec3 acc = vec3(0.0);
    float dz = 0.0;
    float wz = 0.0;
    for (int i = 0; i < STEPS; i++) {
      if (i >= n || T < 0.01) break;
      vec3 p = rd * t;
      float cov = coverage(p);
      float h;
      vec3 q;
      float d = shape(p, cov, h, q);
      if (d > 0.0) {
        d = erode(d, q, h, log2(max(t * px * DETAIL * 64.0, 1.0)));
        d *= 1.0 - smoothstep(TMAX * 0.5, TMAX, t);
      }
      if (d > 0.001) {
        float sig = d * SIG * (1.0 + 0.55 * uDark);
        float od = lightDepth(p, cov);
        // 3-octave multiple scattering (Hillaire 2016: each octave halves extinction and
        // weight), so shaded cores and bases stay darker than sunlit edges and tops.
        float ms = exp(-od) * p0 + 0.5 * exp(-od * 0.5) * p1 + 0.25 * exp(-od * 0.25) * p2;
        // Powder darkening applies on front-lit edges while releasing backlit silver linings.
        float powder = mix(1.0 - 0.55 * exp(-sig * 0.45), 1.0, smoothstep(0.15, 0.8, mu));
        // Vertical and optical ambient occlusion keeps overcast and storm bases sculpted.
        float ao = mix(0.42, 1.0, smoothstep(0.0, 0.85, h)) * (0.55 + 0.45 * exp(-od * 0.25));
        vec3 amb = mix(uAmbBot * (0.45 + 0.4 * ao), uAmbTop * (0.75 + 0.25 * ao), smoothstep(0.0, 0.9, h));
        vec3 S = uLightCol * (ms * powder * GAIN + pd / (1.0 + 0.11 * od)) + amb;
        // Per-sample exponential aerial perspective matching the standard tiers.
        S = mix(S, hz, (1.0 - exp(-t * 0.035)) * 0.85);
        float a = T * (1.0 - exp(-sig * dt));
        acc += a * S;
        dz += a * t;
        wz += a;
        T -= a;
      }
      t += dt;
    }
    cur = vec4(acc, 1.0 - T);
    if (wz > 0.001) depth = dz / wz;
  }

  // Reproject from the unjittered pixel ray so temporal history never wobbles with uJitter.
  vec3 P = rd0 * depth;
  P.xz += uWindDelta * WIND_K;
  float azP = atan(P.x, P.z);
  float hhP = P.y / max(length(P.xz), 0.0001);
  vec2 prev = vec2((azP - uPrevPar.x * 0.015) / uHfov + 0.5, (hhP - uPrevPar.y * 0.012 - uHMin) / (uHMax - uHMin));
  float valid = step(0.0, prev.x) * step(prev.x, 1.0) * step(0.0, prev.y) * step(prev.y, 1.0);
  if (any(isnan(cur)) || any(isinf(cur))) cur = vec4(0.0);
  cur = clamp(cur, vec4(0.0), vec4(64.0, 64.0, 64.0, 1.0));
  float w = uBlend * valid;
  vec4 outC = cur;
  if (w > 0.001) {
    vec4 hist = texture(uHistory, prev);
    // Reject corrupted history samples (NaN/Inf) so an artifact can never persist across frames.
    if (!any(isnan(hist)) && !any(isinf(hist))) outC = mix(cur, hist, w);
  }
  outColor = outC;
}
`;

// Precomputes tileable 3D noise textures one z-slice per draw.
// uKind 0 (shape, RGBA 128^3): Perlin-Worley base in R; Worley fBm at 4, 8, 16 cells in GBA.
// uKind 1 (detail, RGB 64^3, mipmapped): Worley fBm at 2, 4, 8 cells in RGB.
const NOISE_BAKE = `#version 300 es
precision highp float;
uniform float uZ;
uniform float uKind;
uniform float uSize;
out vec4 outColor;

// pcg3d integer hash (Jarzynski & Olano, 2020).
vec3 hash33(vec3 c, float seed) {
  uint s = uint(seed);
  uvec3 v = uvec3(ivec3(c)) + uvec3(s * 7919u, s * 104729u, s * 1299709u);
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.z;
  v.y += v.z * v.x;
  v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z;
  v.y += v.z * v.x;
  v.z += v.x * v.y;
  return vec3(v) * (1.0 / 4294967296.0);
}

float worley(vec3 p, float period, float seed) {
  vec3 x = p * period;
  vec3 i = floor(x);
  vec3 f = x - i;
  float d = 1.0;
  for (int k = 0; k < 27; k++) {
    vec3 o = vec3(float(k % 3), float((k / 3) % 3), float(k / 9)) - 1.0;
    vec3 r = o + hash33(mod(i + o, period), seed) - f;
    d = min(d, dot(r, r));
  }
  return sqrt(d);
}

float worleyFbm(vec3 p, float freq, float seed) {
  float f0 = clamp((1.0 - worley(p, freq, seed)) * 1.25 - 0.12, 0.0, 1.0);
  float f1 = clamp((1.0 - worley(p, freq * 2.0, seed + 1.0)) * 1.25 - 0.12, 0.0, 1.0);
  float f2 = clamp((1.0 - worley(p, freq * 4.0, seed + 2.0)) * 1.25 - 0.12, 0.0, 1.0);
  return f0 * 0.625 + f1 * 0.25 + f2 * 0.125;
}

float corner(vec3 i, vec3 o, vec3 f, float period, float seed) {
  vec3 v = hash33(mod(i + o, period), seed) * 2.0 - 1.0;
  float l = length(v);
  vec3 g = l > 1e-4 ? v / l : vec3(0.0, 1.0, 0.0);
  return dot(g, f - o);
}

float perlin(vec3 p, float period, float seed) {
  vec3 x = p * period;
  vec3 i = floor(x);
  vec3 f = x - i;
  vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = corner(i, vec3(0.0, 0.0, 0.0), f, period, seed);
  float b = corner(i, vec3(1.0, 0.0, 0.0), f, period, seed);
  float c = corner(i, vec3(0.0, 1.0, 0.0), f, period, seed);
  float d = corner(i, vec3(1.0, 1.0, 0.0), f, period, seed);
  float e = corner(i, vec3(0.0, 0.0, 1.0), f, period, seed);
  float g = corner(i, vec3(1.0, 0.0, 1.0), f, period, seed);
  float h = corner(i, vec3(0.0, 1.0, 1.0), f, period, seed);
  float k = corner(i, vec3(1.0, 1.0, 1.0), f, period, seed);
  return mix(mix(mix(a, b, u.x), mix(c, d, u.x), u.y), mix(mix(e, g, u.x), mix(h, k, u.x), u.y), u.z);
}

float perlinFbm(vec3 p, float freq, float seed) {
  float s = 0.0;
  float amp = 1.0;
  float w = 0.0;
  for (int o = 0; o < 5; o++) {
    s += amp * perlin(p, freq, seed + float(o));
    w += amp;
    amp *= 0.5;
    freq *= 2.0;
  }
  return s / w;
}

void main() {
  vec3 p = vec3(gl_FragCoord.xy / uSize, uZ);
  if (uKind < 0.5) {
    float pf = clamp(perlinFbm(p, 4.0, 1.0) * 1.15 + 0.5, 0.0, 1.0);
    float wf = worleyFbm(p, 4.0, 11.0);
    float low = (1.0 - wf) * 0.45;
    float pw = clamp((pf - low) / max(1.0 - low, 0.001), 0.0, 1.0);
    outColor = vec4(pw, worleyFbm(p, 4.0, 21.0), worleyFbm(p, 8.0, 31.0), worleyFbm(p, 16.0, 41.0));
  } else {
    outColor = vec4(worleyFbm(p, 2.0, 51.0), worleyFbm(p, 4.0, 61.0), worleyFbm(p, 8.0, 71.0), 1.0);
  }
}
`;

// ---- vendor/epic-engine ----
/*
 * Volumetric cloud engine of the epic quality tier, adapted from the original below.
 *
 * MIT License
 *
 * Copyright (c) 2026 Lovis Odin
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
const EPIC_ENGINE = (() => {
const epic_library = (() => {
// All distances are in kilometres. Camera angles are radians, artist controls degrees.
const clouds = {
  cumulus: {kind:0, name:'Cumulus', span:[11.6, 7.5, 11.6], center:2, focus:[.17,1.94,0], distance:9.27, pitch:.035, fov:40.5, extinction:36},
  cumulonimbus: {kind:1, name:'Cumulonimbus', span:[21,14,17], center:5, focus:[-.35,5.18,0], distance:20, pitch:.025, fov:40, extinction:24},
  cirrus: {kind:2, name:'Cirrus', span:[24,9,17], center:3, focus:[0,2.86,0], distance:13.1, pitch:.25, fov:42, extinction:2.25},
  lenticular: {kind:3, name:'Lenticular', span:[16,8,12], center:2, focus:[0,2.12,0], distance:11.5, pitch:.16, fov:36, extinction:19},
  mammatus: {kind:4, name:'Mammatus', span:[21,9,21], center:2.2, focus:[0,2.13,-1.97], distance:6.45, pitch:.48, fov:59, extinction:19},
  stratocumulus: {kind:5, name:'Stratocumulus', span:[21,6,21], center:1.1, focus:[0,1.25,0], distance:7.6, pitch:-.39, fov:51, extinction:20},
  supercell: {kind:6, name:'Supercell', span:[23,12,21], center:3.3, focus:[0,3.85,0], distance:17.1, pitch:.079, fov:42, extinction:27},
  sea: {kind:7, name:'Sea of clouds', span:[24,7,24], center:1.3, focus:[0,1.94,0], distance:6.9, pitch:-.17, fov:50, extinction:21}
};

// Linear RGB. Separate sky, scattered skylight and key spectra let the cloud
// keep a cool fill even when the direct beam is strongly reddened.
const lighting = {
  alpine: {name:'High altitude', bearing:73, elevation:38,
    zenith:[.006,.062,.215], horizon:[.52,.89,1.32], below:[.076,.22,.47],
    direct:[2.68,2.53,2.32], sky:[.32,.52,.83], bounce:[.13,.16,.23], mist:.62, halo:.32},
  silver: {name:'Silver lining', bearing:-11, elevation:12.4,
    zenith:[.008,.029,.082], horizon:[.17,.26,.38], below:[.042,.076,.135],
    direct:[2.44,2.43,2.36], sky:[.29,.4,.6], bounce:[.072,.092,.14], mist:.77, halo:1.06},
  dawn: {name:'Pastel dawn', bearing:-54, elevation:7,
    zenith:[.049,.135,.38], horizon:[1.35,.77,.62], below:[.167,.137,.29],
    direct:[3.45,1.49,.93], sky:[.62,.52,.91], bounce:[.21,.147,.24], mist:.86, halo:.67},
  gold: {name:'Golden hour', bearing:56, elevation:13,
    zenith:[.009,.061,.185], horizon:[.96,.69,.49], below:[.047,.121,.248],
    direct:[4.84,2.27,.89], sky:[.24,.37,.65], bounce:[.089,.105,.152], mist:1.04, halo:.92},
  ember: {name:'Afterglow', bearing:-19, elevation:2,
    zenith:[.012,.015,.056], horizon:[1.17,.228,.071], below:[.061,.024,.064],
    direct:[5.85,1.04,.25], sky:[.255,.153,.34], bounce:[.112,.039,.056], mist:1.15, halo:1.14},
  storm: {name:'Storm light', bearing:32, elevation:9,
    zenith:[.01,.025,.041], horizon:[.257,.334,.34], below:[.022,.051,.077],
    direct:[1.71,1.64,1.29], sky:[.11,.19,.26], bounce:[.056,.076,.1], mist:1.32, halo:.745},
  moon: {name:'Moonlight', bearing:21, elevation:11.5,
    zenith:[.002,.004,.016], horizon:[.037,.08,.16], below:[.003,.009,.034],
    direct:[.292,.51,.84], sky:[.047,.093,.2], bounce:[.011,.021,.041], mist:.78, halo:.52}
};
const defaults = Object.freeze({
  cloud:'cumulus', lighting:'gold', seed:18, density:1, erosion:1.38, wind:1,
  scattering:1, rays:1, exposure:0, haze:1,
  shear:.36, lift:.55, swirl:.32, pass:0, reveal:1, slice:0, assembly:1
});
function angles(id){
  const {bearing,elevation}=lighting[id];
  return {bearing,elevation};
}
function scene(options={}){
  const id=Object.hasOwn(lighting,options.lighting)?options.lighting:defaults.lighting;
  const cloud=Object.hasOwn(clouds,options.cloud)?options.cloud:defaults.cloud;
  return {...defaults,...angles(id),...options,lighting:id,cloud,seed:(options.seed??defaults.seed)>>>0};
}
const rad=Math.PI/180;
function direction(yaw,pitch){
  return [Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)];
}
function orbit(target,distance,yaw,pitch,fov){
  const f=direction(yaw,pitch);
  return {position:target.map((x,i)=>x-distance*f[i]),yaw,pitch,fov};
}
function frame(cloud,aspect=16/9){
  const {focus,distance,pitch,fov}=clouds[cloud];
  return orbit(focus,distance*Math.pow(Math.max(1,1.53/aspect),.68),0,pitch,fov);
}
return { clouds, lighting, defaults, scene, rad, direction, orbit, frame };
})();
const epic_samples = (() => {
// The construction views read the same lobe buffer and textures as the ray marcher.
function makeSamples(gl,make,program,header,shared){
  const vert=header+shared+`
  layout(location=0) in vec3 centre;
  layout(location=1) in vec3 radii;
  uniform vec3 eye;
  uniform vec2 angles,resolution;
  uniform float fov,roll,assembly,cutPlane;
  uniform int diagnostic;
  out vec4 ink;
  const float PI=3.14159265;
  void main(){
    vec3 f=vec3(sin(angles.x),0.,cos(angles.x));
    vec3 right=vec3(f.z,0.,-f.x);
    vec3 up=UP*cos(angles.y)-f*sin(angles.y);
    vec3 front=f*cos(angles.y)+UP*sin(angles.y);
    vec3 p;
    float size=1.;
    vec3 cold=vec3(.23,.72,1.),hot=vec3(1.,.39,.108);
    if(diagnostic==5){
      // Each instance is one actual ellipsoid, drawn as a family of rings.
      float band=float(gl_VertexID/160);
      float phi=2.*PI*float(gl_VertexID%160)/160.;
      float u=band<3.?0.:(band-8.)/6.;
      float r=sqrt(1.-u*u);
      vec3 a=vec3(r*cos(phi),u,r*sin(phi));
      if(band<1.)a=a.xzy;
      else if(band<2.)a=a.yxz;
      float j=float(gl_InstanceID);
      float lag=fract(j*.61803399);
      float growth=smoothstep(.68*lag,.68*lag+.32,assembly);
      p=centre+(centre-origin)*(.46*(1.-assembly))+a*radii*growth;
      float facing=max(0.,dot(normalize(eye-centre),a));
      float outline=pow(1.-abs(dot(normalize(eye-centre),a)),4.);
      vec3 col=mix(cold,vec3(.89,.97,1.),facing);
      if(growth<.998||mod(j,13.)<1.)col=mix(hot,vec3(1.,.9,.64),facing*.6);
      float k=band<3.?.78:.31;
      if(band==8.)k=0.;
      size=2.43;
      ink=vec4(col,growth*k*(.13+.66*facing+.35*outline)*smoothstep(.055,.31,max(radii.x,radii.y)));
      if(gl_VertexID==0){p=centre+(centre-origin)*(.46*(1.-assembly));size=4.8;ink=vec4(1.,.64,.23,growth*.96);}
    }else{
      ivec3 dim=textureSize(field,0);
      int j=gl_VertexID;
      ivec3 index=ivec3(j%dim.x,(j/dim.x)%dim.y,j/(dim.x*dim.y));
      vec3 uv=(vec3(index)+.5)/vec3(dim);
      vec2 voxel=texelFetch(field,index,0).rg;
      float d=voxel.r-.5;
      if(d<-.078||uv.z+0.003<cutPlane){
        gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;ink=vec4(0.);return;
      }
      vec4 l=textureLod(lighting,uv,0.);
      float shell=exp(-22.*abs(d));
      float edge=exp(-abs(uv.z-cutPlane)*78.);
      vec3 base=mix(cold,vec3(.95,.99,1.),l.g*.6+l.r*.36);
      p=world(uv);
      float fall=exp(-abs(uv.z-.39)*3.);
      size=3.5+1.75*edge+1.64*shell;
      vec3 c=mix(base,hot+vec3(.14,.08,0.),clamp(edge*2.+.16*l.b,0.,1.));
      ink=vec4(c,fall*(.15*voxel.g+.61*shell+.35*l.g*shell)+.73*edge);
    }
    vec3 delta=p-eye;
    float z=dot(delta,front);
    vec2 xy=vec2(dot(delta,right),dot(delta,up));
    xy=mat2(cos(roll),-sin(roll),sin(roll),cos(roll))*xy;
    gl_Position=vec4(xy*vec2(resolution.y/resolution.x,1.)/tan(fov*.5),0.,z);
    gl_PointSize=max(1.1,size*(resolution.y/935.)*clamp(span.x/max(.001,z),.68,1.7));
  }`;
  const frag=header+`
  precision highp float;
  in vec4 ink;
  uniform vec2 resolution;
  uniform float reveal;
  out vec4 color;
  void main(){
    if(gl_FragCoord.x>=reveal*resolution.x)discard;
    vec2 d=gl_PointCoord-.5;
    color=vec4(ink.rgb,ink.a*exp(-16.*dot(d,d)));
  }`;
  const use=program(frag,'Samples',vert);
  const vao=make('VertexArray'),buffer=make('Buffer');
  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
  for(let j=0;j<2;j++){
    gl.enableVertexAttribArray(j);
    gl.vertexAttribPointer(j,3,gl.FLOAT,false,28,12*j);
    gl.vertexAttribDivisor(j,1);
  }
  gl.bindVertexArray(null);
  let previous;
  return (lobes,params)=>{
    if(lobes!==previous){
      gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
      gl.bufferData(gl.ARRAY_BUFFER,lobes,gl.STATIC_DRAW);
      previous=lobes;
    }
    gl.bindVertexArray(vao);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA,gl.ONE);
    use(params);
    if(params.diagnostic===5)gl.drawArraysInstanced(gl.POINTS,0,14*160,lobes.length/7);
    else gl.drawArraysInstanced(gl.POINTS,0,160*112*160,1);
    gl.disable(gl.BLEND);
    gl.bindVertexArray(null);
  };
}

// Read back one 256-pixel transect. The horizontal graph samples along +X
// through the section. For transport the probe follows the light axis.
function makeProbe(gl,make,program,header,shared){
  const shader=header+shared+`
  uniform float cutPlane;
  uniform int diagnostic;
  out vec4 values;
  void main(){
    float u=gl_FragCoord.x/256.;
    vec3 uv=vec3(u,.5,cutPlane==0.?.5:cutPlane);
    if(diagnostic==1)uv=vec3(u,cutPlane,.5);
    if(diagnostic==3||diagnostic==4||diagnostic==0){
      float len=1./max(max(abs(sun.x/span.x),abs(sun.y/span.y)),abs(sun.z/span.z));
      uv=.5+sun/span*(.5-u)*len;
    }
    vec4 light=textureLod(lighting,uv,0.);
    vec2 f=textureLod(field,uv,0.).rg;
    float tau=(1./max(.015,light.r)-1.)/.24;
    values=vec4(textureLod(form,uv,0.).r,f.g,exp(-tau),light.b);
  }`;
  const use=program(shader,'Field probe');
  const frame=make('Framebuffer'),storage=make('Renderbuffer');
  gl.bindRenderbuffer(gl.RENDERBUFFER,storage);
  gl.renderbufferStorage(gl.RENDERBUFFER,gl.RGBA8,256,1);
  gl.bindFramebuffer(gl.FRAMEBUFFER,frame);
  gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,storage);
  const values=new Uint8Array(4*256);
  return params=>{
    gl.bindFramebuffer(gl.FRAMEBUFFER,frame);
    gl.viewport(0,0,256,1);
    use(params);
    gl.drawArrays(gl.TRIANGLES,0,3);
    gl.readPixels(0,0,256,1,gl.RGBA,gl.UNSIGNED_BYTE,values);
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    gl.viewport(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight);
    return {values};
  };
}
return { makeSamples, makeProbe };
})();
const epic_forms = (() => {
const {clouds} = epic_library;

function generator(seed) {
  let n=seed>>>0;
  return ()=>{
    n=(n+0x6D2B79F5)>>>0;
    let v=Math.imul(n^(n>>>15),1|n);
    v^=v+Math.imul(v^(v>>>7),61|v);
    return ((v^(v>>>14))>>>0)/4294967296;
  };
}

const grid=[112,80,112];
// Splat ellipsoidal distance fields into a coarse scaffold once per seed.
// The edge width is expressed in km so that tiny lobes can break into mist.
function scaffold({span,center}){
  const [nx,ny,nz]=grid;
  const data=new Uint8Array(nx*ny*nz), lobes=[];
  const [sx,sy,sz]=span.map((s,i)=>grid[i]/s);
  function puff(x,y,z,rx,ry,rz,k=.095){
    lobes.push(x,y,z,rx,ry,rz,k);
    const r=Math.min(rx,ry,rz);
    const gain=127.5/.84, rel=1+Math.min(.86,.49/r);
    const cx=x*sx+nx*.5-.5,cy=(y-center)*sy+ny*.5-.5,cz=z*sz+nz*.5-.5;
    const ax=rx*sx,ay=ry*sy,az=rz*sz;
    const x0=Math.max(0,Math.floor(cx-ax*rel)),x1=Math.min(nx,Math.ceil(cx+ax*rel)+1);
    const y0=Math.max(0,Math.floor(cy-ay*rel)),y1=Math.min(ny,Math.ceil(cy+ay*rel)+1);
    const z0=Math.max(0,Math.floor(cz-az*rel)),z1=Math.min(nz,Math.ceil(cz+az*rel)+1);
    const width=k*gain;
    for(let l=z0;l<z1;l++){
      const dz=((l-cz)/az)**2;
      for(let j=y0;j<y1;j++){
        const d=dz+((j-cy)/ay)**2;
        if(d>rel*rel)continue;
        let i=(l*ny+j)*nx+x0;
        for(let m=x0;m<x1;m++,i++){
          const dist=(d+((m-cx)/ax)**2);
          if(dist>rel*rel)continue;
          const v=127.5+gain*r*(1-Math.sqrt(dist));
          const b=data[i];
          const t=Math.max(0,width-Math.abs(b-v));
          data[i]=Math.min(255,Math.max(v,b)+.25*t*t/width+.5);
        }
      }
    }
  }
  return {data,puff,lobes};
}
function cumulus({puff,rand,jitter}){
  const tilt=jitter(.17);
  const crown=jitter(.42);
  function head(x,y,z,r,h,d,n){
    puff(x,y,z,r,h,d);
    for(let i=0;i<n;i++){
      const a=rand()*Math.PI*2, v=rand()*1.44-.52, u=Math.sqrt(1-v*v);
      const size=.19+rand()*.34;
      const spread=1-size*.67+rand()*.23;
      const b=r*size;
      puff(x+r*spread*u*Math.cos(a),y+h*v*spread,z+d*u*Math.sin(a)*spread,
            b,b*(.78+rand()*.51),b*(.84+rand()*.3),.063);
    }
  }
  // Low horizontal shelf, then a series of updrafts of unequal age.
  puff(0,.48,.05,2.9,.63,1.63);
  for(let i=0;i<23;i++){
    const x=jitter(3.12), r=.38+rand()*.65;
    const z=jitter(1.35)*Math.sqrt(1-(x/3.5)**2);
    puff(x,.32+rand()*.28,z,r*1.33,.36+r*.25,r*.96);
  }
  for(const [x,y,z,r,h,d,n] of [
    [-2.47,.84,.07,.83,.68,.83,13],[-1.84,1.27,.35,.85,.84,.89,12],
    [-1.25,1.18,-.61,.77,.90,.83,13],[-.72,1.87,.11,1.16,1.46,1.15,19],
    [-.58,3,.22,1.02,1.12,.97,18],[.47,1.85,.43,1.27,1.54,1.34,18],
    [.75,2.78,.53,.86,.91,.98,15],[.17,1.21,-1.03,1.03,1.14,.89,17],
    [1.51,1.5,-.44,1.06,1.11,.96,17],[2.3,1,.3,.88,.89,.72,14],
    [3.1,.6,.25,.62,.48,.57,8]
  ]){
    const s=1+jitter(.135);
    head(x+jitter(.23)+tilt*y,y+jitter(.15)+crown*Math.max(0,y-1)*.5,z+jitter(.26),r*s,h*s,d*s,n);
  }
  for(let i=0;i<26;i++){
    const a=rand()*Math.PI*2;
    const b=.16+.43*rand();
    puff(3.57*Math.cos(a)+jitter(.46),rand()*.76,1.92*Math.sin(a)+jitter(.32),b,.47*b,b*.7);
  }
}
function cumulonimbus({puff,rand,jitter}){
  // Plumes overshoot the stable layer while the ice cap spreads downwind.
  const shear=.86+jitter(.58);
  puff(-.72,.91,0,5.08,1.19,3.02);
  for(let i=0;i<34;i++){
    const x=jitter(4.6), z=jitter(1.96);
    const h=.75+rand()**2*3.57;
    puff(x,.61*h,z,.72+rand(),.63*h,.67+rand());
  }
  for(let i=0;i<17;i++){
    const a=i*2.399, w=rand()*2.37;
    const x=-1.9+w*Math.cos(a),z=w*Math.sin(a);
    const h=8.69-w*.84+jitter(1.26);
    const r=1.03+jitter(.34);
    puff(x+shear*.5,h*.51,z,r,h*.51,r);
    for(let j=0;j<14;j++){
      const y=1.06+rand()*(h-.72), b=.46+rand()*.69;
      puff(x+shear*y*.137+jitter(r),y,z+jitter(r),b,b*1.21,b,.17);
    }
  }
  puff(.67,8.3,.49,7.12,1.07,3.6,.2);
  for(let i=0;i<26;i++){
    const x=jitter(5.86)+.78;
    const r=rand()*.91+.53;
    puff(x,8.26+jitter(.42),jitter(2.18),r*2,r*.58,r,.14);
  }
  puff(-1.33,9.03,-.35,2.3,1.23,1.74);
}
function cirrus({puff,jitter,rand}){
  // Guides get drawn out into ice fibres by the shear field in the shader.
  for(let i=0;i<17;i++){
    const x=jitter(4.1),y=3+jitter(1.51),z=jitter(4.2);
    const l=2.24+rand()*3.7;
    puff(x,y,z,l,.27+rand()*.24,.57+rand()*1.51);
    puff(x-l*.64,y-.04,z,l*.62,.24,.6);
  }
}
function lenticular({puff,rand,jitter}){
  const layers=4+Math.floor(2*rand());
  const shift=jitter(.62);
  for(let i=0;i<layers;i++){
    const t=i/(layers-1);
    const r=4.2-t*1.17+.79*Math.sin(t*4.64)+jitter(.31);
    const y=1.02+2.41*t;
    const x=shift*(i-1)+jitter(.28);
    puff(x,y,jitter(.24),r,.25+(1-t)*.16,r*.67);
    puff(x+.12,y-.12,jitter(.15),r*.84,.21,r*.56);
  }
}
function mammatus({puff,jitter,rand}){
  puff(0,4.23,1.44,8.82,1.10,7.42);
  // A suspended cellular canopy with pendant lobes of varying depth.
  for(let j=-3;j<=6;j++)for(let i=-5;i<=5;i++){
    const x=1.57*(i+.5*(j&1))+jitter(.34);
    const z=j*1.42+jitter(.39);
    if(Math.hypot(x*.93,z-1.7)>7.95+jitter(.8))continue;
    const r=.70+rand()*.4;
    const h=1.17+rand()*1.09+.18*Math.sin(i*.9+j*.64);
    puff(x,3.29+jitter(.23),z,r,h,r*.96,.14);
    if(rand()<.32)puff(x+.57,3.18,z-.51,r*.58,h*.78,r*.52,.15);
  }
}
function stratocumulus({puff,rand,jitter}){
  // Rows of shallow cells alternate with clear slots.
  for(let i=-5;i<=5;i++)for(let j=-6;j<=6;j++){
    if(rand()<.21)continue;
    const x=i*2.12+jitter(.73);
    const z=j*1.86+.48*Math.sin(x*.92+j*.8)+jitter(.23);
    const r=.66+rand()*.84;
    puff(x,.83+jitter(.13),z,1.36*r,.54*r,.75*r,.14);
    puff(x-.63,.94+jitter(.24),z+.16,r,.47*r,.57*r);
  }
}
function supercell({puff,rand,jitter}){
  // A low wall cloud, flared mesocyclone and spiral bands of scud.
  puff(-.53,3.7,0,3.9,3,3.7);
  puff(.24,6.3,.34,8.64,1.45,6.23);
  puff(-1.21,1.23,-.6,2.07,1.14,1.86);
  for(let i=0;i<90;i++){
    const a=i*.37, h=.5+rand()*5.32;
    const w=1.19+h*.9+jitter(.43),b=.51+rand()*1.04;
    puff(-1+h*.22+Math.cos(a)*w,h,Math.sin(a)*w*.83,b*1.36,b*.53,b*1.23,.12);
  }
  for(let i=0;i<22;i++){
    const a=i*.22;
    puff(-.48+2.97*Math.cos(a),1.15+jitter(.43),2.67*Math.sin(a),.77,.46+rand()*.51,.81);
  }
}
function sea({puff,rand,jitter}){
  // Long swell is computed in the shader. These towers breach its surface.
  for(let i=0;i<138;i++){
    const x=jitter(12),z=jitter(12),r=.34+rand()*1.42;
    const h=.52+rand()**3*1.74;
    puff(x,1.05,z,r,h,r,.21);
    puff(x+.59,1.08+h*.35,z+.34,r*.61,h*.59,r*.6);
  }
}
const recipes={cumulus,cumulonimbus,cirrus,lenticular,mammatus,stratocumulus,supercell,sea};
function buildForm(id,seed){
  const rand=generator(seed);
  const jitter=amount=>(2*rand()-1)*amount;
  const {data,puff,lobes}=scaffold(clouds[id]);
  const offset=[rand(),rand(),rand()];
  recipes[id]({puff,rand,jitter});
  return {data,offset,lobes:Float32Array.from(lobes)};
}
return { generator, grid, buildForm };
})();
const epic_noise = (() => {
// Bakes the engine's seamless 96^3 RGBA8 noise volume: R is value-noise fBm, GBA are Worley
// cells at three frequencies. Deterministic and self-contained: the card runs it in a worker
// from its source text, so the body must not reference anything outside itself.
function bakeCells() {
  let seed = 773134;
  const random = () => ((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296);
  const N = 96;
  const coords = new Float64Array(N);
  for (let i = 0; i < N; i++) coords[i] = (i + 0.5) / N;

  // Value-noise lattices with precomputed index and smoothstep tables.
  const fTables = [4, 8, 16, 32].map((n) => {
    const a = new Float32Array(n * n * n);
    for (let i = 0; i < a.length; i++) a[i] = random();
    const c0 = new Int32Array(N);
    const c1 = new Int32Array(N);
    const u = new Float64Array(N);
    for (let t = 0; t < N; t++) {
      const p = coords[t] * n;
      const i = p | 0;
      const d = p - i;
      c0[t] = i;
      c1[t] = i + 1 === n ? 0 : i + 1;
      u[t] = d * d * (3 - 2 * d);
    }
    return { n, a, c0, c1, u };
  });

  // Worley 3D lattices padded by one wrapped cell on each side to eliminate modulo in the inner loop.
  const wTables = [5, 11, 23].map((n) => {
    const a = new Float32Array(n * n * n * 3);
    for (let i = 0; i < a.length; i++) a[i] = random();
    const s = n + 2;
    const pad = new Float32Array(s * s * s * 3);
    for (let z = -1; z <= n; z++) {
      const wz = (z + n) % n;
      for (let y = -1; y <= n; y++) {
        const wy = (y + n) % n;
        for (let x = -1; x <= n; x++) {
          const wx = (x + n) % n;
          const src = 3 * (wx + n * (wy + n * wz));
          const dst = 3 * (x + 1 + s * (y + 1 + s * (z + 1)));
          pad[dst] = a[src];
          pad[dst + 1] = a[src + 1];
          pad[dst + 2] = a[src + 2];
        }
      }
    }
    const pos = new Float64Array(N);
    const cell = new Int32Array(N);
    for (let t = 0; t < N; t++) {
      const p = coords[t] * n;
      pos[t] = p;
      cell[t] = p | 0;
    }
    return { s, pad, pos, cell };
  });

  const evalF = (ft, x, y, z) => {
    const n = ft.n, a = ft.a;
    const i0 = ft.c0[x], i1 = ft.c1[x], u = ft.u[x];
    const j0 = ft.c0[y], j1 = ft.c1[y], v = ft.u[y];
    const k0 = ft.c0[z], k1 = ft.c1[z], w = ft.u[z];
    const z0 = n * k0, z1 = n * k1;
    const y00 = n * (j0 + z0), y10 = n * (j1 + z0);
    const y01 = n * (j0 + z1), y11 = n * (j1 + z1);
    const a000 = a[i0 + y00], l00 = a000 + u * (a[i1 + y00] - a000);
    const a010 = a[i0 + y10], l10 = a010 + u * (a[i1 + y10] - a010);
    const a001 = a[i0 + y01], l01 = a001 + u * (a[i1 + y01] - a001);
    const a011 = a[i0 + y11], l11 = a011 + u * (a[i1 + y11] - a011);
    const m0 = l00 + v * (l10 - l00);
    const m1 = l01 + v * (l11 - l01);
    return m0 + w * (m1 - m0);
  };

  const evalW = (wt, x, y, z) => {
    const s = wt.s, pad = wt.pad;
    const px0 = wt.pos[x], py0 = wt.pos[y], pz0 = wt.pos[z];
    const ci = wt.cell[x], cj = wt.cell[y], ck = wt.cell[z];
    let r = 1;
    for (let c = ck - 1; c <= ck + 1; ++c) {
      const cz = s * (c + 1);
      const dz = c - pz0;
      for (let b = cj - 1; b <= cj + 1; ++b) {
        const by = s * (b + 1 + cz);
        const dy = b - py0;
        let q = 3 * (ci + by);
        for (let d = ci - 1; d <= ci + 1; ++d, q += 3) {
          const ex = d - px0 + pad[q];
          const ey = dy + pad[q + 1];
          const ez = dz + pad[q + 2];
          const dist = ex * ex + ey * ey + ez * ez;
          if (dist < r) r = dist;
        }
      }
    }
    return 1 - Math.sqrt(r);
  };

  const f0 = fTables[0], f1 = fTables[1], f2 = fTables[2], f3 = fTables[3];
  const w0 = wTables[0], w1 = wTables[1], w2 = wTables[2];
  const data = new Uint8ClampedArray(N * N * N * 4);
  for (let z = 0, idx = 0; z < N; z++) {
    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        data[idx++] = (0.58 * evalF(f0, x, y, z) + 0.25 * evalF(f1, x, y, z) + 0.12 * evalF(f2, x, y, z) + 0.05 * evalF(f3, x, y, z)) * 255;
        data[idx++] = evalW(w0, x, y, z) * 255;
        data[idx++] = evalW(w1, x, y, z) * 255;
        data[idx++] = evalW(w2, x, y, z) * 255;
      }
    }
  }
  return data;
}
return { bakeCells };
})();
const epic_index = (() => {
const {clouds, lighting, scene, direction, frame, rad} = epic_library;
const {makeSamples,makeProbe} = epic_samples;
const {buildForm,grid} = epic_forms;

const header='#version 300 es\n';
const vertex=header+`
void main(){
  gl_Position=vec4(gl_VertexID==1 ? 3. : -1.,gl_VertexID==2 ? 3. : -1.,0.,1.);
}`;
const finish=header+`
precision highp float;
uniform highp sampler2D imageTex;
uniform vec2 resolution;
uniform float filtering;
uniform vec2 emitter;
uniform vec3 shaft;
out vec4 frag;
vec3 denoise(vec2 uv,vec3 center){
  // Range-weighted neighbours reduce the dither during single-sample motion.
  vec3 sum=center;
  float total=1.;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
    if(x==0&&y==0)continue;
    vec3 next=textureLod(imageTex,uv+vec2(x,y)/resolution,0.).rgb;
    vec3 delta=next-center;
    float w=1./(1.+dot(delta,delta)*17.);
    sum+=w*next;
    total+=w;
  }
  return sum/total;
}
// Supplement the 3D haze integral with higher-frequency shafts at openings.
// Use actual camera transmittance, never the brightness of a sunlit surface.
vec3 lightShafts(vec2 uv,float noise){
  vec2 ray=emitter-uv;
  float r=length(ray*vec2(resolution.x/resolution.y,1.));
  if(shaft.r<=.0||r>.96)return vec3(0.);
  float stop=min(.99,.41/max(r,.001));
  float flux=0.;
  float lod=clamp(log2(resolution.y*.0018),.0,3.);
  for(int i=0;i<22;i++){
    float t=(float(i)+noise)/22.;
    vec2 p=uv+ray*(t*stop);
    float aperture=textureLod(imageTex,p,lod).a;
    float base=textureLod(imageTex,p,lod+4.).a;
    flux+=max(0.,aperture-.83*base)*(.4+t);
  }
  return shaft*(flux/22.)*exp(-4.6*r)*(1.-smoothstep(.68,.96,r));
}
void main(){
  vec2 uv=gl_FragCoord.xy/resolution;
  vec3 image=textureLod(imageTex,uv,0.).rgb;
  vec3 soft=textureLod(imageTex,uv,1.35).rgb;
  vec3 bloom=textureLod(imageTex,uv,3.).rgb*.64+textureLod(imageTex,uv,5.).rgb*.36;
  float grain=fract(52.982*fract(dot(gl_FragCoord.yx,vec2(.06711056,.00583715))))-.5;
  vec3 glow=max(bloom-.57,0.)*.21;
  if(filtering>0.)image=mix(image,denoise(uv,image),filtering);
  vec3 beams=lightShafts(uv,grain+.5);
  frag=vec4(image+.33*(1.-filtering)*(image-soft)+(glow+beams)*(1.-image)+grain*.009,1.);
}`;
const shapeSize=[160,112,160],lightSize=[96,72,96];

// The renderer owns its WebGL2 context. No DOM, input events or animation loop.
// assets.glsl holds the volume, bake and trace sources; assets.cells is the 96^3 RGBA8 noise
// volume from bakeCells() (noise.mjs), or a promise of it.
async function createCloudRenderer(canvas,assets){
  const gl=canvas.getContext('webgl2',{alpha:false,depth:false,antialias:false,
    preserveDrawingBuffer:true,powerPreference:'high-performance'});
  if(!gl)throw Error('The epic sky needs WebGL 2. Enable graphics acceleration and reload.');
  const {volume:shared,bake,trace}=assets.glsl;
  const resources=[];
  function make(type){
    const id=gl['create'+type]();
    resources.push(()=>gl['delete'+type](id));
    return id;
  }
  function program(fragment,name,vert=vertex){
    const prog=make('Program');
    for(const [type,src] of [[gl.VERTEX_SHADER,vert],[gl.FRAGMENT_SHADER,fragment]]){
      const sh=gl.createShader(type);
      gl.shaderSource(sh,src);
      gl.compileShader(sh);
      if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(name+' shader '+gl.getShaderInfoLog(sh));
      gl.attachShader(prog,sh);
      gl.deleteShader(sh);
    }
    gl.linkProgram(prog);
    if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(name+' '+gl.getProgramInfoLog(prog));
    const uniforms={};
    for(let i=0;i<gl.getProgramParameter(prog,gl.ACTIVE_UNIFORMS);++i){
      const {name,type}=gl.getActiveUniform(prog,i);
      const location=gl.getUniformLocation(prog,name);
      uniforms[name]=[location,type];
    }
    return (values)=>{
      gl.useProgram(prog);
      for(const [key,[loc,type]] of Object.entries(uniforms)){
        const value=values[key];
        if(value===undefined)throw Error('Missing uniform '+key);
        if(type===gl.FLOAT)gl.uniform1f(loc,value);
        else if(type===gl.FLOAT_VEC3)gl.uniform3fv(loc,value);
        else if(type===gl.FLOAT_VEC2)gl.uniform2fv(loc,value);
        else gl.uniform1i(loc,value);
      }
    };
  }
  const prepare=program(header+'#define BUILD_FIELD\n'+shared+bake,'Structure');
  const illuminate=program(header+shared+bake,'Sunlight');
  const integrate=program(header+shared+trace,'Cloud');
  const finishFrame=program(finish,'Lens');

  const V=gl.TEXTURE_3D,T=gl.TEXTURE_2D,F=gl.FRAMEBUFFER;
  function bind(unit,target,texture){
    gl.activeTexture(gl.TEXTURE0+unit);
    gl.bindTexture(target,texture);
  }
  function texture(unit,target,mips,repeat=false){
    const id=make('Texture');
    bind(unit,target,id);
    gl.texParameteri(target,gl.TEXTURE_MIN_FILTER,mips?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);
    gl.texParameteri(target,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    if(!repeat)for(const dim of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T,gl.TEXTURE_WRAP_R])
      gl.texParameteri(target,dim,gl.CLAMP_TO_EDGE);
    return id;
  }
  // Cielo: await cells after compiling shaders so GPU program setup overlaps with IndexedDB/worker fetch.
  const cells=await assets.cells;
  texture(0,V,false,true);
  gl.texImage3D(V,0,gl.RGBA8,96,96,96,0,gl.RGBA,gl.UNSIGNED_BYTE,cells);
  texture(1,V,false);
  gl.texStorage3D(V,1,gl.R8,...grid);
  function volume(unit,size,format){
    const tex=texture(unit,V,true);
    gl.texStorage3D(V,1+Math.floor(Math.log2(Math.max(...size))),format,...size);
    return {tex,size};
  }
  const field=volume(2,shapeSize,gl.RG8), light=volume(3,lightSize,gl.RGBA8);
  const layers=make('Framebuffer');
  const attachments=[0,1,2,3].map(i=>gl.COLOR_ATTACHMENT0+i);
  const targets=[0,1].map(()=>{
    const fb=make('Framebuffer'),tex=texture(4,T,true);
    gl.bindFramebuffer(F,fb);
    gl.framebufferTexture2D(F,gl.COLOR_ATTACHMENT0,T,tex,0);
    return {fb,tex};
  });
  gl.bindFramebuffer(F,null);
  gl.disable(gl.DITHER);
  const triangle=()=>gl.drawArrays(gl.TRIANGLES,0,3);
  function bakeVolume({tex,size},unit,use,params){
    gl.bindFramebuffer(F,layers);
    gl.drawBuffers(attachments);
    gl.viewport(0,0,size[0],size[1]);
    const values={...params,texel:size.map(x=>1/x)};
    for(let z=0;z<size[2];z+=4){
      for(let a=0;a<4;a++)gl.framebufferTextureLayer(F,attachments[a],tex,0,z+a);
      if(z===0&&gl.checkFramebufferStatus(F)!==gl.FRAMEBUFFER_COMPLETE)
        throw Error('Cannot render volume slices on this WebGL device.');
      values.slice=z;
      use(values);
      triangle();
    }
    gl.bindFramebuffer(F,null);
    gl.activeTexture(gl.TEXTURE0+unit);
    gl.generateMipmap(V);
  }

  let lobes,measureState,points;
  let formKey='',fieldKey='',lightKey='',previous='',offset,sequence=0,size='';
  function draw(options={},camera,time=0,{quality=1,accumulate=true,history=.88}={}){
    const s=scene(options);
    const {cloud,seed,erosion,density,elevation,bearing,wind,scattering,rays,haze,exposure}=s;
    const {span,center,extinction,kind}=clouds[cloud];
    const preset=lighting[s.lighting];
    const lamp={...preset,direct:preset.direct.map(c=>c*(s.light??1))};
    const w=canvas.width,h=canvas.height;
    const {position,yaw,pitch,fov,roll=0,panorama=0,band=[0,1]}=camera??frame(cloud,w/h);
    const formID=[cloud,seed].join();
    if(formID!==formKey){
      const form=buildForm(cloud,seed);
      offset=form.offset;
      lobes=form.lobes;
      gl.activeTexture(gl.TEXTURE1);
      gl.texSubImage3D(V,0,0,0,0,...grid,gl.RED,gl.UNSIGNED_BYTE,form.data);
      formKey=formID;
    }
    const sun=direction(bearing*rad,elevation*rad);
    // Cielo: the light volume is baked for a stepped light so a moving sun rebuilds it
    // rarely, while the camera pass uses the exact light.
    const bakeBearing=s.bakeBearing??bearing,bakeElevation=s.bakeElevation??elevation;
    const common={span,kind,origin:[0,center,0],offset,sun,extinction:extinction*density,
      erosion,cells:0,form:1,field:2,lighting:3,history:4};
    const baked={...common,sun:direction(bakeBearing*rad,bakeElevation*rad)};
    const fieldID=[formID,erosion].join();
    if(fieldID!==fieldKey){
      for(const unit of [2,3]){
        gl.activeTexture(gl.TEXTURE0+unit);
        const wrap=(kind===5||kind===7)?gl.MIRRORED_REPEAT:gl.CLAMP_TO_EDGE;
        gl.texParameteri(V,gl.TEXTURE_WRAP_S,wrap);
        gl.texParameteri(V,gl.TEXTURE_WRAP_R,wrap);
      }
      bakeVolume(field,2,prepare,baked);
      fieldKey=fieldID;
    }
    const lightID=[fieldKey,bakeElevation,bakeBearing,density].join();
    if(lightKey!==lightID){
      bakeVolume(light,3,illuminate,baked);
      lightKey=lightID;
    }
    const res=[w,h].join();
    if(res!==size){
      for(const {tex} of targets){
        bind(4,T,tex);
        gl.texImage2D(T,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
        gl.generateMipmap(T);
      }
      size=res;
    }
    const id=[fieldKey,density,position,yaw,pitch,fov,panorama,band,scattering,s.lift,s.swirl,s.pass,s.reveal,s.slice,roll,s.assembly,res,quality].join();
    if(id!==previous||!accumulate||s.pass>=5)sequence=0;
    previous=id;
    const write=targets[sequence%2],read=targets[1-sequence%2];
    gl.viewport(0,0,w,h);
    bind(4,T,read.tex);
    gl.bindFramebuffer(F,write.fb);
    integrate({...lamp,...common,resolution:[w,h],angles:[yaw,pitch],eye:position,fov:fov*rad,
      subpixel:[(sequence*.754877666+.5)%1-.5,(sequence*.56984029+.5)%1-.5],
      sequence:(sequence*.61803398875)%1,blend:Math.min(history,sequence/(sequence+1)),
      quality,roll,flow:[s.shear,s.lift,s.swirl],diagnostic:s.pass,reveal:s.reveal,cutPlane:s.slice,
      seconds:time*wind,scattering,rays,haze:haze*lamp.mist,exposure,windShift:s.windShift||[0,0],lunar:s.lunar??-1,panorama,band,streaks:s.streaks??1});
    triangle();
    measureState={...common,cutPlane:s.slice,diagnostic:s.pass};
    if(s.pass>=5){
      if(points==null)points=makeSamples(gl,make,program,header,shared);
      points(lobes,{...measureState,eye:position,angles:[yaw,pitch],fov:fov*rad,
        roll,resolution:[w,h],assembly:s.assembly,reveal:s.reveal});
    }
    gl.bindFramebuffer(F,null);
    bind(4,T,write.tex);
    gl.generateMipmap(T);
    const plane=2*Math.tan(fov*rad*.5);
    const horizontal=sun[0]*Math.sin(yaw)+sun[2]*Math.cos(yaw);
    const depth=horizontal*Math.cos(pitch)+sun[1]*Math.sin(pitch);
    const x=sun[0]*Math.cos(yaw)-sun[2]*Math.sin(yaw);
    const y=sun[1]*Math.cos(pitch)-horizontal*Math.sin(pitch);
    const q=Math.max(.01,depth)*plane;
    let emitter=[.5+(x*Math.cos(roll)+y*Math.sin(roll))*h/(q*w),.5+(y*Math.cos(roll)-x*Math.sin(roll))/q];
    if(panorama>0){
      // Cielo: where the sun falls on the panorama.
      const ground=Math.hypot(sun[0],sun[2]);
      const az=Math.atan2(x,horizontal);
      emitter=[.5+az/panorama,(sun[1]/Math.max(ground,1e-3)-band[0])/(band[1]-band[0])];
    }
    const edge=Math.min(emitter[0],emitter[1],1-emitter[0],1-emitter[1]);
    const facing=panorama>0?Math.abs(emitter[0]-.5)<.5&&sun[1]>-.05:depth>0;
    const energy=!(s.pass&&s.reveal>=1)&&facing?Math.min(1,Math.max(0,edge*8))*rays*haze*lamp.halo:0;
    const shaft=lamp.direct.map(c=>Math.sqrt(c)*energy*1.54);
    finishFrame({imageTex:4,resolution:[w,h],emitter,shaft,filtering:quality===0?.74:0});
    triangle();
    sequence++;
    return canvas;
  }
  function still(options,camera,time=0,samples=8){
    for(let i=0;i<samples;i++)draw(options,camera,time,{quality:2,accumulate:i!==0,history:1});
    return canvas;
  }
  let read;
  function profile(){
    if(!measureState)return null;
    if(read==null)read=makeProbe(gl,make,program,header,shared);
    return {lobes,...read(measureState)};
  }
  return {draw,still,profile,dispose(){for(const release of resources.splice(0))release();}};
}
return { clouds: epic_library.clouds, lighting: epic_library.lighting, scene: epic_library.scene, frame: epic_library.frame, direction: epic_library.direction, orbit: epic_library.orbit, defaults: epic_library.defaults, createCloudRenderer };
})();
return { ...epic_index, bakeCells: epic_noise.bakeCells, glsl: { volume: "// Shared by the volume builders and the camera pass.\nprecision highp float;\nprecision highp sampler3D;\nprecision highp sampler2D;\nuniform sampler3D cells, form, field, lighting;\nuniform vec3 span, origin, offset, sun;\nuniform float extinction, erosion;\nuniform int kind;\nbool blanket(){return kind==5||kind==7;}\nfloat textureStrength(){\n  if(kind==3)return .132;\n  if(kind==2)return .55;\n  if(kind==4)return .305;\n  return 1.;\n}\nconst vec3 UP=vec3(0.,1.,0.);\nfloat sat(float v){return clamp(v,0.,1.);}\nvec4 noise3(vec3 p){return textureLod(cells,p+offset,0.);}\nvec3 coord(vec3 p){return (p-origin)/span+.5;}\nvec3 world(vec3 uv){return (uv-.5)*span+origin;}\nfloat mask(float d){return smoothstep(-.018,.181,d);}\nfloat cell(vec4 a){return dot(a.gba,vec3(.64,.265,.095))-.485;}\nfloat macro(vec3 p){\n  return (textureLod(form,coord(p),0.).x-.5)*1.68;\n}\nfloat structure(vec3 p){\n  float base=macro(p);\n  if(base<-.61&&kind!=7&&kind!=6&&kind!=2&&kind!=3)return -.5;\n  vec4 m=noise3(p*.077);\n  vec4 a=noise3(.147*p+.064*(m.brg-.5));\n  vec4 b=noise3(.359*p+.046*(a.rab-.5));\n  vec4 c=noise3(.782*p+.041*(b.rga-.5));\n  if(kind==2){\n    float curve=.24*sin(.75*p.x+.48*p.z+offset.z*4.)+.27*sin(p.z*.8);\n    vec3 pos=p-vec3(0.,curve+.13*p.x-.019*p.x*p.x,.21*p.x);\n    vec4 tails=noise3(pos*vec3(.052,.61,.239)+.069*(m.rga-.5));\n    vec4 fibres=noise3(pos*vec3(.076,1.41,.61)+.041*(tails.rgb-.5));\n    float lines=.48*(tails.r-.5)+.26*cell(tails)+.18*cell(fibres)+.16*(fibres.r-.5);\n    return .44*macro(pos+.31*(m.brg-.5))+erosion*lines-.131;\n  }\n  if(kind==3){\n    vec3 q=p;\n    q.y+=.019*p.x*p.x+.01*p.z*p.z+.032*sin(p.x*1.72+offset.y*6.);\n    float d=macro(q+.09*(a.rgb-.5));\n    return d+erosion*(.079*(m.r-.5)+.049*cell(b)+.033*cell(c));\n  }\n  if(kind==4){\n    return macro(p+.235*(m.gbr-.5)+.133*(a.rgb-.5))+\n           .25*(m.r-.5)+erosion*(.106*cell(a)+.06*cell(b)+.053*cell(c));\n  }\n  vec3 q=p+.49*(a.rbg-.5)+.28*(m.gbr-.5);\n  float d=macro(q);\n  if(kind==6){\n    vec2 axis=p.xz-vec2(-1.04+p.y*.24,-.23)+.44*(m.gb-.5);\n    float radius=length(axis*vec2(.96,1.14));\n    float spin=atan(axis.y,axis.x)+offset.x*6.28;\n    float band=p.y+.17*radius+.39*sin(spin*2.+radius*.61)+.49*(m.r-.5);\n    float shelf=.32-abs(fract(.81*band+.13*sin(spin))-.5);\n    float wall=1.67+.96*p.y+.79*sin(band*4.9)+.63*sin(spin*3.-p.y)+.53*(a.g-.5)-radius;\n    float lathe=min(min(wall,.65*shelf),min(p.y-1.27,6.2-p.y));\n    d=max(d-.28,lathe*2.32);\n    return d+.38*(a.r-.5)+erosion*(.28*cell(b)+.182*cell(c)+.21*(b.r-.5)-.018);\n  }\n  if(kind==7){\n    float sea=1.26+1.22*(m.r-.5)+.91*cell(a)-p.y;\n    d=max(d,min(sea,p.y+.6));\n  }\n  if(kind==1&&p.y>7.){\n    vec4 ice=noise3(p*vec3(.038,.58,.21)+.044*(a.grb-.5));\n    d+=smoothstep(7.,8.3,p.y)*(.53*(ice.r-.5)+.39*cell(ice));\n  }\n  d+=.58*(m.r-.5)+.52*cell(a)+.23*(a.r-.5);\n  d+=erosion*(.43*cell(b)+.275*cell(c)+.24*(b.r-.5)-.045);\n  if(kind!=0)return min(d,p.y+.08+.14*(m.g-.5)+.15*cell(b));\n  // Dry air entrained between rising columns leaves irregular, connected\n  // low-density pockets. They admit sunlight well inside the formation.\n  vec3 axis=vec3(.48+.27*sin(1.8*p.z+offset.y*5.),\n                 1.99+.24*sin(1.47*p.z+.3)+.15*p.x,0.);\n  vec2 gap=(p.xy-axis.xy)+.57*(m.br-.5)+.33*(a.rb-.5);\n  float ch=length(gap*vec2(.91,1.24))-.54-.18*sin(p.z*2.1+offset.x*6.);\n  float cleft=length(vec2(p.y-axis.y+.26*(a.g-.5),p.z-.6*p.x+.34*(m.r-.5)))-.48;\n  d=min(d,min(ch,cleft)+.56*(a.r-.5)+.31*cell(b)+.17*cell(c));\n  // The condensation level flattens only the underside.\n  d=min(d,p.y+.095+.18*(m.g-.5)+.11*cell(b));\n  return d;\n}\n", bake: "uniform vec3 texel;\nuniform float slice;\nlayout(location=0) out vec4 a;\nlayout(location=1) out vec4 b;\nlayout(location=2) out vec4 c;\nlayout(location=3) out vec4 d;\n\n#ifdef BUILD_FIELD\nvec4 sampleVolume(vec3 uv){\n  float f=structure(world(uv));\n  vec3 edge=abs(uv-.5);\n  float wall=blanket()?edge.y:max(max(edge.x,edge.z),edge.y);\n  f=mix(f,-.5,smoothstep(.456,.498,wall));\n  return vec4(sat(f+.5),mask(f),0.,1.);\n}\n#else\nfloat densityAt(vec3 uv,float lod){\n  return textureLod(field,uv,lod).g;\n}\nvec4 sampleVolume(vec3 uv){\n  // Exponentially expanding light cone, evaluated even in clear air. Its\n  // shadow footprint is later integrated along the line of sight for shafts.\n  vec3 v=uv, dir=sun/span;\n  float tau=0., s=.063;\n  for(int i=0;i<15;++i){\n    tau+=s*densityAt(uv+dir*(.49*s),max(0.,float(i)*.28-.8));\n    if(tau*extinction>85.)break;\n    uv+=dir*s;\n    s*=1.304;\n  }\n  tau*=extinction;\n  // Elevation-dependent ambient occlusion from a widening sky cone.\n  vec3 up=UP/span;\n  float cover=.31*densityAt(v+up*.11,1.)+.30*densityAt(v+up*.32,2.)\n             +.23*densityAt(v+up*.74,3.)+.16*densityAt(v+up*1.54,4.);\n  float openSky=exp(-3.8*cover);\n  float mass=densityAt(v,1.);\n  float reflected=mass*(exp(-.21*tau)*.67+.33*exp(-.047*tau));\n  // Side and lower hemisphere visibility keeps the underside modelled\n  // when the upper cone is completely blocked by a thick cloud deck.\n  vec3 side=normalize(vec3(sun.x,.001,sun.z))/span;\n  float lower=.26*densityAt(v-up*.12,1.)+.28*densityAt(v-up*.29,2.)\n      +.24*densityAt(v+side*.38-up*.16,2.)+.22*densityAt(v+side*.89-up*.3,3.);\n  return vec4(1./(1.+.24*tau),openSky,reflected,exp(-4.15*lower));\n}\n#endif\nvoid main(){\n  vec3 v=vec3(gl_FragCoord.xy,slice+.5)*texel;\n  a=sampleVolume(v);\n  v.z+=texel.z;b=sampleVolume(v);\n  v.z+=texel.z;c=sampleVolume(v);\n  v.z+=texel.z;d=sampleVolume(v);\n}\n", trace: "uniform vec2 resolution,angles,subpixel;\nuniform vec3 eye, zenith,horizon,below,direct,sky,bounce;\nuniform float fov, seconds, scattering, rays, haze, halo, exposure, sequence, blend;\nuniform sampler2D history;\nuniform int quality, diagnostic;\nuniform float reveal, cutPlane, roll;\nuniform vec3 flow; // horizontal shear, thermal lift, vorticity\n\nout vec4 frag;\n\n// A soft horizon through the entire lower hemisphere. No surface intersection.\n// Cielo: panorama is the horizontal field in radians (0 keeps the perspective camera), band\n// the tangents of the elevations at the bottom and top of the frame.\nuniform float panorama;\n// Cielo: strength of the wind-streaked vapour at the tropopause (0 for a clear sky).\nuniform float streaks;\nuniform vec2 band;\n// Cielo: 1 draws the moon's disc, 0 the sun's, below 0 guesses from the light colour.\nuniform float lunar;\nvec3 skyLight(vec3 ray,float mu,out vec3 air){\n  float y=ray.y+.047;\n  float fall=sqrt(.0009+y*y);\n  vec3 high=mix(zenith,horizon,exp(-9.1*fall));\n  vec3 low=mix(below,horizon,exp(-6.5*fall));\n  vec3 color=mix(low,high,smoothstep(-.09,.06,y));\n  float a=max(.0,1.-mu);\n  vec3 haloColor=direct*halo;\n  color+=haloColor*(.028*exp(-4.9*a)+.152*exp(-30.*a));\n  // Wind-streaked vapour at the tropopause. Project a thin shell onto\n  // the view sphere, with smooth coordinates even below the horizon.\n  vec3 uv=ray*vec3(1.16,5.7,1.85)+eye*.011-vec3(seconds*.00027,0.,0.);\n  vec4 a0=noise3(uv*.51);\n  vec4 a1=noise3(uv*1.45+.23*(a0.rga-.5));\n  vec4 a2=noise3(uv*4.7+.19*(a1.rbg-.5));\n  float vapour=smoothstep(.52,.81,a0.r*.53+a1.r*.29+a2.r*.18)*streaks;\n  color+=vapour*(.028+halo*.018)*(direct*.33+sky)*(.43+.57*exp(-9.*abs(y)));\n  air=color;\n  color+=haloColor*(.34*exp(-170.*a)+1.5*exp(-1470.*a)+7.*exp(-14500.*a));\n  float moon=lunar>=0.?lunar:1.-smoothstep(.38,.63,direct.r);\n  float disk=smoothstep(.99997-moon*.000076,.999984-moon*.000076,mu);\n  return color+direct*42.*disk;\n}\n\n// Keep advection bounded. Eddy phases, condensation and edge peel continue\n// independently at three scales. The density and light cache move together.\n// Cielo: kilometres the wind has carried open decks since the card started.\nuniform vec2 windShift;\nvec3 advect(vec3 p){\n  float h=coord(p).y;\n  float t=seconds*.018;\n  vec3 q=p;\n  if(blanket())q.xz-=windShift;\n  // Sample backwards along a sheared streamline. Open decks can advect\n  // indefinitely, isolated towers taper to zero displacement at the walls.\n  float drift=blanket()?t*1.6:sin(t)*.84;\n  q.x-=flow.x*drift*(.1+h*h);\n  float spin=flow.z*(kind==6?.74:.23)*sin(t*.86)*(.4+.7*h);\n  if(kind==6)spin+=.074*sin(.007*seconds+p.y*.25);\n  q.xz=mat2(cos(spin),-sin(spin),sin(spin),cos(spin))*q.xz;\n  vec4 w=noise3(q*.126+seconds*vec3(-.0011,-.00053,.00034));\n  float billow=sin(t*1.27+.54*q.x+.75*q.z)-sin(.54*q.x+.75*q.z);\n  float layer=kind==3?.33:kind==4?-.52:1.;\n  q.y-=layer*flow.y*(.22*sin(t*1.67)*(.5+w.r)+.142*billow)*smoothstep(.05,.52,h);\n  q+=textureStrength()*(.174+.21*flow.z*sin(.68*t))*(w.rgb-.5);\n  q.x+=.09*sin(.017*seconds+.8*p.y);\n  if(blanket())q.y+=.34*sin(q.x*.43+q.z*.13+seconds*.002);\n  vec3 edge=abs(coord(p)-.5);\n  float wall=blanket()?edge.y:max(max(edge.x,edge.y),edge.z);\n  return mix(q,p,smoothstep(.396,.499,wall));\n}\nfloat boundary(vec3 p,float d,bool fine){\n  vec3 scroll=seconds*vec3(-.0031,-.0018,.00048);\n  if(kind==2){\n    p.y-=.24*sin(.75*p.x+.48*p.z+offset.z*4.)+.13*p.x-.019*p.x*p.x;\n    p*=vec3(.082,1.73,.62);\n  }\n  vec4 a=noise3(p*1.48+scroll);\n  vec4 b=noise3(p*3.84+.047*(a.brg-.5)+scroll*1.72);\n  float ripple=.207*cell(a)+.101*(a.r-.5)+.096*cell(b);\n  if(fine){\n    vec4 c=noise3(p*9.5+.052*(b.rab-.5)+scroll*2.96);\n    ripple+=.052*cell(c)+.029*(c.r-.5);\n  }\n  return d+erosion*ripple*textureStrength();\n}\n\nfloat forwardPhase(float mu,float g){\n  float d=1.+g*g-2.*g*mu;\n  return (1.-g*g)/(d*sqrt(d));\n}\nvec3 scatter(vec3 p,float mu,float k,float phase){\n  vec3 uv=coord(p);\n  vec3 dir=sun/span;\n  // Resolve the first two hundred metres at the actual erosion frequency.\n  vec3 nearP=p+.035*sun;\n  float d=textureLod(field,coord(nearP),0.).r-.5;\n  if(quality>0&&abs(d)<.28)d=boundary(nearP,d,false);\n  float k1=mask(d);\n  float k2=textureLod(field,uv+.128*dir,0.).g;\n  vec4 cache=textureLod(lighting,uv+.205*dir,0.);\n  float tau=(.014*k+.063*k1+.128*k2)*extinction\n            +(1./max(.022,cache.r)-1.)/.24;\n  float h=sat((p.y+.22)/(origin.y*2.2));\n  vec4 aperture=textureLod(lighting,uv,0.);\n  float openSky=aperture.g;\n  // Successive orders have shorter effective optical paths and broader lobes.\n  float beam=phase*exp(-tau);\n  float multiple=(.406+.103*mu)*exp(-.32*tau)+(.221+.02*mu)*exp(-.094*tau)+.068*exp(-.034*tau);\n  // Irradiance from illuminated neighbours at two radii. The B channel\n  // contains the product of occupied fraction and outgoing radiance.\n  vec4 local=textureLod(lighting,uv,2.);\n  vec4 wide=textureLod(lighting,uv+UP*.042,3.6);\n  float indirect=local.b*.31+wide.b*.52;\n  vec3 fill=sky*(.038+.095*h+(.16+.34*h)*openSky)+bounce*(.245+.19*(1.-h));\n  float baseLight=kind==4?1.06:kind==6?.73:.24;\n  fill+=aperture.a*baseLight*(bounce*.76+direct*.041+sky*.092);\n  vec3 reflected=direct*(multiple+indirect)+fill;\n  // In frontal light, leave headroom for surface relief. Broadly occluded\n  // pockets collect less diffuse light than the sun-facing ridges.\n  float back=smoothstep(.03,.91,-mu);\n  float relief=mix(.42,1.,openSky);\n  float shoulder=mix(1.,.49*relief+.06,back);\n  return (direct*beam+scattering*reflected*(diagnostic==4&&gl_FragCoord.x<resolution.x*reveal?0.:1.))*shoulder;\n}\n\nvec2 intersect(vec3 p,vec3 rd){\n  vec3 r=mix(vec3(-1.),vec3(1.),step(0.,rd))/max(abs(rd),vec3(1e-6));\n  vec3 box=span;\n  if(blanket())box.xz=vec2(140.);\n  vec3 a=(origin-.5*box-p)*r, b=(origin+.5*box-p)*r;\n  vec3 lo=min(a,b),hi=max(a,b);\n  return vec2(max(0.,max(lo.x,max(lo.y,lo.z))),min(hi.x,min(hi.y,hi.z)));\n}\n\nvec3 integrate(vec3 rd,float mu,float jitter,vec3 background,vec3 air,out float transmittance){\n  vec2 bounds=intersect(eye,rd);\n  float limit=max(length(origin-eye)+.54*length(span),1.);\n  if(blanket()){\n    limit=42.;\n    bounds.y=min(bounds.y,limit);\n  }\n  float phase=.22+.335*forwardPhase(mu,.64)+.043*forwardPhase(mu,.89)+.13*forwardPhase(mu,-.28);\n  float T=1.;\n  vec3 sum=vec3(0.);\n  float t=bounds.x;\n  float stepSize=quality==2?.023:quality==1?.045:.062;\n  float first=0.;\n  // At the finest step the longest diagonal takes ~930 intervals.\n  // Preserve coverage even for a ray starting inside the volume.\n  for(int i=0;i<1024;++i){\n    if(t>=bounds.y||T<.004)break;\n    float ds=stepSize*(.55+.45*smoothstep(.0,.72,t)+.04*t);\n    if(blanket())ds+=max(.0,t-6.)*.019;\n    vec3 p=advect(eye+(t+jitter*ds)*rd);\n    float d=textureLod(field,coord(p),0.).r-.5;\n    float skirt=.15*textureStrength()*min(1.48,erosion*.74);\n    if(d< -skirt-.016){\n      // After erosion and advection d is not a safe distance. Skipping\n      // ahead can cross a thin wisp and shift every subsequent sample.\n      t+=ds;\n      continue;\n    }\n    if(d<.39)d=boundary(p,d,quality>0);\n    float k=mask(d);\n    if(k>.0002){\n      vec3 light=scatter(p,mu,k,phase);\n      // Resolve depth inside saturated fog with a short near-field fade.\n      // It keeps eddies visible while flying a few metres from a dense lobe.\n      float local=k;\n      if(t<1.4){\n        vec4 eddy=noise3(p*.93-seconds*.001);\n        float wet=smoothstep(.12,.84,.62*eddy.r+.38*eddy.b);\n        float nearFade=smoothstep(.16,1.4,t);\n        local*=mix(.024+.14*wet,1.,nearFade);\n        light*=mix(.54+wet*.87,1.,nearFade);\n      }\n      float w=T*(1.-exp(-local*extinction*ds));\n      first+=w*t;\n      sum+=w*light;\n      T-=w;\n    }\n    t+=ds;\n  }\n  T*=smoothstep(.004,.008,T);\n  transmittance=T;\n  float travel=first+T*limit;\n  float fog=1.-exp(-.0062*haze*travel);\n  if(blanket())fog=1.-(1.-fog)*(1.-smoothstep(7.,38.,travel));\n  vec3 rad=mix(sum,air*(1.-T),fog)+T*background;\n  // Sample actual sun visibility along the camera ray in unoccupied air.\n  float len=min(23.,travel);\n  if(len>.0&&rays>0.){\n    float occluded=0.;\n    int n=quality==2?28:quality==1?16:13;\n    for(int i=0;i<28;++i){\n      if(i>=n)break;\n      vec3 q=eye+len*((float(i)+jitter)/float(n))*rd;\n      vec2 interval=intersect(q,sun);\n      if(interval.x>=interval.y)continue;\n      vec3 uv=coord(advect(q+sun*interval.x));\n      float visibility=textureLod(lighting,uv,.0).r;\n      occluded+=(1.-visibility*visibility)*exp(-.093*interval.x);\n    }\n    float path=occluded*len/float(n);\n    float strength=rays*haze*path;\n    float forward=pow(max(0.,mu),8.);\n    rad*=exp(-min(1.37,strength*(.079+forward*.103)*(.66+.34*T)));\n    rad+=direct*rays*haze*(.0003+.0056*forward)\n           *max(0.,len-path)*exp(-.086*path);\n  }\n  return rad;\n}\n\nvec3 labBackground(){\n  vec2 xy=gl_FragCoord.xy/resolution, p=(xy-.5)*vec2(resolution.x/resolution.y,1.);\n  float dots=1.-smoothstep(.4,1.24,length(mod(gl_FragCoord.xy,28.)-14.));\n  float g=exp(-3.7*dot(p,p));\n  return vec3(.015,.026,.051)+vec3(.031,.075,.104)*g+vec3(.11,.15,.18)*dots*.70;\n}\n\n// SDF isopleths, clipped voxel sections and irradiance with light paths.\nvec3 inspectVolume(vec3 rd,float jitter){\n  vec2 hit=intersect(eye,rd);\n  float t=hit.x,T=1.;\n  vec3 result=vec3(0.);\n  vec3 cyan=vec3(.16,.7,.99),ivory=vec3(.85,.99,1.),gold=vec3(1.,.42,.095);\n  vec3 start=eye;\n  float plane=origin.z+(cutPlane-.5)*span.z;\n  float crossing=abs(rd.z)>.0001?(plane-eye.z)/rd.z:-1.;\n  vec3 hitP=eye+rd*crossing;\n  bool cut=diagnostic==2&&cutPlane>0.;\n  if(cut&&rd.z>0.)t=max(t,crossing);\n  if(cut&&rd.z<0.)hit.y=min(hit.y,crossing);\n  vec3 beamDir=normalize(cross(sun,vec3(0.,0.,1.))+vec3(1e-7));\n  float q=dot(beamDir,eye-origin);\n  float b=dot(beamDir,rd);\n  for(int i=0;i<282;i++){\n    if(t>=hit.y||T<.006||t>39.)break;\n    vec3 v=eye+rd*t;\n    if(diagnostic==1){\n      float d=macro(v);\n      if(d>-.002){\n        vec2 e=vec2(.039,0.);\n        vec3 n=normalize(vec3(macro(v-e.xyy)-macro(v+e.xyy),\n                    macro(v-e.yxy)-macro(v+e.yxy),macro(v-e.yyx)-macro(v+e.yyx))+1e-6);\n        float rim=pow(1.-abs(dot(rd,n)),2.);\n        float width=max(.002,t/resolution.y)*1.16;\n        float h=v.y+.03*v.z;\n        float curve=abs(fract(h*12.+.5)-.5)/12.;\n        float isoline=1.-smoothstep(width*.11,width*.88,curve);\n        float major=1.-smoothstep(width*.18,width,abs(fract(3.*h+.5)-.5)/3.);\n        float intensity=pow(max(.0,.5+.5*dot(n,normalize(vec3(.33,.72,-.7)))),2.);\n        float edge=exp(-abs(v.y-origin.y-(cutPlane-.5)*span.y)*10.);\n        vec3 tint=mix(cyan,ivory,intensity);\n        vec3 lit=tint*(.038+intensity*.21+rim*.44)\n          +mix(tint,gold,edge)*(isoline*(.5+.37*intensity)+.46*major)+gold*edge*(.65+.3*rim);\n        result=lit;T=0.;break;\n      }\n      t+=max(.003,-d*.65);\n      continue;\n    }\n    float ds=.037+.002*t;\n    vec3 p=advect(v+jitter*ds*rd);\n    vec3 uv=coord(p);\n    float d=textureLod(field,uv,0.).r-.5;\n    if(diagnostic==2&&d<-.24){t+=max(ds,-d*.45);continue;}\n    if(abs(d)<.35)d=boundary(p,d,true);\n    float k=mask(d);\n    vec4 cache=textureLod(lighting,uv,0.);\n    float depth=(1./max(.015,cache.r)-1.)/.24;\n    float vis=exp(-.21*depth);\n    vec3 c;\n    float tau;\n    if(diagnostic==2){\n      float rim=smoothstep(.0,.32,d);\n      c=mix(cyan*.45,ivory,rim)*(.67+.81*vis);\n      c+=gold*.42*cache.b;\n      tau=k*ds*1.35;\n    }else{\n      // A sheet of parallel test rays in the plane spanned by the sun\n      // and its projected normal. Beam energy is the cached transmission.\n      vec3 orth=cross(beamDir,sun);\n      float sheet=exp(-abs(dot(orth,v-origin))*6.);\n      float axis=(q+b*t)*5.25;\n      float lines=pow(.5+.5*cos(axis*6.283185),9.);\n      float lengthwise=dot(sun,v-origin);\n      float glint=pow(.5+.5*cos(lengthwise*4.4+seconds*2.2+floor(axis+.5)*17.),7.);\n      float leak=exp(-depth);\n      float beam=lines*sheet*(.52+1.26*glint)*leak;\n      float density=k*8.5;\n      float vapour=(.044+.07*sheet)*vis*(1.-k);\n      tau=ds*(density+vapour);\n      c=mix(vec3(.05,.061,.14),cyan*.59,vis);\n      c+=(ivory*.59+gold*.85)*leak*k;\n      result+=T*ds*(gold+.28*ivory)*beam*3.14;\n    }\n    float a=T*(1.-exp(-tau));\n    result+=a*c;T-=a;\n    t+=ds;\n  }\n  vec3 color=result+labBackground()*T;\n  if(cut&&crossing>=0.){\n    vec3 uv=coord(hitP);\n    vec2 halfWidth=abs(uv.xy-.5);\n    if(max(halfWidth.x,halfWidth.y)<.482){\n      // The section is evaluated at the intersection, independent of step jitter.\n      vec3 pos=advect(hitP);\n      float d=textureLod(field,coord(pos),0.).r-.5;\n      if(abs(d)<.38)d=boundary(pos,d,true);\n      float rho=mask(d);\n      float levels=.5+.5*cos(99.*d);\n      float iso=pow(levels,5.);\n      vec2 gr=abs(fract(hitP.xy*4.+.5)-.5);\n      float grid=(1.-smoothstep(.015,.042,min(gr.x,gr.y)));\n      float mark=step(.480,max(halfWidth.x,halfWidth.y));\n      vec3 scan=gold*(.11*grid+.015+mark*.52);\n      vec3 probe=mix(vec3(.51,.062,.024),gold+.43*ivory,smoothstep(.02,.48,d));\n      float weight=rd.z>0.?1.:T;\n      color+=weight*scan;\n      color=mix(color,probe+iso*.32*ivory+grid*.11,min(.98,weight*(.17+.82*rho)*smoothstep(-.028,.034,d)));\n      color+=weight*exp(-abs(d)*72.)*vec3(1.,.65,.27);\n    }\n  }\n  return color;\n}\n\n// Compress the upper stops gently. Encode the history before quantization.\nvec3 film(vec3 x){\n  x*=exp2(exposure);\n  vec3 v=x*(1.32*x+.159)/(x*(1.32*x+.95)+.224);\n  return pow(max(v,vec3(0.)),vec3(.48));\n}\nvoid main(){\n  vec2 uv=(2.*(gl_FragCoord.xy+subpixel)-resolution)/resolution.y;\n  uv=mat2(cos(roll),sin(roll),-sin(roll),cos(roll))*uv;\n  vec3 front=vec3(sin(angles.x),0.,cos(angles.x));\n  vec3 right=vec3(front.z,0.,-front.x);\n  vec3 up=UP*cos(angles.y)-front*sin(angles.y);\n  vec3 rd=normalize(front*cos(angles.y)+UP*sin(angles.y)+tan(fov*.5)*(uv.x*right+uv.y*up));\n  // Cielo: the card's own panorama. Azimuth is linear across the width, the tangent of the\n  // elevation linear up the height, so the sun and moon sit where the card puts them.\n  if(panorama>0.){\n    vec2 st=(gl_FragCoord.xy+subpixel)/resolution;\n    float az=(st.x-.5)*panorama;\n    rd=normalize(front*cos(az)+right*sin(az)+UP*mix(band.x,band.y,st.y));\n  }\n  float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+sequence);\n  float mu=clamp(dot(rd,sun),-1.,1.);\n  vec3 air;\n  vec3 bg=skyLight(rd,mu,air);\n  float transmittance=0.;\n  vec3 color;\n  float edgeX=gl_FragCoord.x-resolution.x*reveal;\n  if(diagnostic>=5&&edgeX<0.){\n    color=labBackground();\n  }else if(diagnostic>0&&diagnostic<4&&edgeX<0.){\n    color=inspectVolume(rd,jitter);\n  }else{\n    vec3 rad=integrate(rd,mu,jitter,bg,air,transmittance);\n    vec2 edge=gl_FragCoord.xy/resolution-.5;\n    color=film(rad*(1.-.47*dot(edge,edge)));\n  }\n  if(diagnostic>0&&reveal>0.&&reveal<1.&&abs(edgeX)<1.)color=vec3(1.);\n  vec4 old=textureLod(history,gl_FragCoord.xy/resolution,0.);\n  frag=mix(vec4(color,transmittance),old,blend)+vec4(vec3((jitter-.5)/255.),0.);\n}\n" } };
})();

// ---- 58-epic.js ----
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

// ---- 60-renderer.js ----
// WebGL host for the procedural sky shader.
// Renders a full-screen triangle at a scaled internal resolution and relies on compositor
// upscaling to keep fill-rate cost low. Cinema quality switches to WebGL 2, accumulating a
// reduced-resolution volumetric cloud pass in an RGBA16F history buffer before compositing.

const QUALITY = {
  lite: { scale: 0.25, steps: 12, light: 1, fps: 15 },
  low: { scale: 0.34, steps: 16, light: 2, fps: 24 },
  medium: { scale: 0.5, steps: 26, light: 3, fps: 30 },
  high: { scale: 0.72, steps: 40, light: 4, fps: 60 },
  // cloud: cloud pass pixels per CSS pixel, whatever the screen density, up to maxCloudPx.
  cinema: { scale: 1, steps: 48, light: 5, fps: 30, dpr: 1.5, cloud: 0.75, maxCloudPx: 520000 },
  // EpicSky renders the sky and clouds; this pass adds only the layers drawn over them.
  epic: { scale: 0.8, steps: 8, light: 1, fps: 60, dpr: 1.5, epic: true },
};

// Temporal blend factor for cinema cloud history (0.86 corresponds to ~7-frame exponential decay).
const CLOUD_HISTORY = 0.86;

function halton(i, base) {
  let f = 1;
  let r = 0;
  while (i > 0) {
    f /= base;
    r += f * (i % base);
    i = Math.floor(i / base);
  }
  return r;
}

class SkyRenderer {
  // Request WebGL 2 via options.webgl2 for cinema mode. Because a canvas locks in its
  // first context type permanently, the card selects this option before construction.
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.wantGL2 = !!options.webgl2;
    this._onLostCb = options.onLost || null;
    this._onRestoredCb = options.onRestored || null;
    this.failed = false;
    this.lost = false;
    this.quality = null;
    this._onLost = (ev) => {
      ev.preventDefault();
      this.lost = true;
      this._onLostCb?.();
    };
    this._onRestored = () => {
      this.lost = false;
      this._setup();
      const q = this.requested;
      this.quality = null;
      if (q) this.setQuality(q);
      this._onRestoredCb?.();
    };
    canvas.addEventListener("webglcontextlost", this._onLost);
    canvas.addEventListener("webglcontextrestored", this._onRestored);
    this._setup();
  }

  _setup() {
    const opts = {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      preserveDrawingBuffer: false,
      powerPreference: "low-power",
    };
    const types = this.wantGL2 ? ["webgl2", "webgl"] : ["webgl"];
    const open = (extra) => {
      for (const type of types) {
        let ctx = null;
        try {
          ctx = this.canvas.getContext(type, { ...opts, ...extra });
        } catch (e) {
          ctx = null;
        }
        if (ctx) return ctx;
      }
      return null;
    };
    // Probe for hardware acceleration first. When only a software renderer is available
    // (e.g. VMs or unaccelerated kiosks), fall back to a regular context and still-frame mode.
    let gl = open({ failIfMajorPerformanceCaveat: true });
    this.software = !gl;
    if (!gl) gl = open({});
    if (gl && !this.software) {
      const info = gl.getExtension("WEBGL_debug_renderer_info");
      const name = String((info && gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) || gl.getParameter(gl.RENDERER) || "");
      this.software = /swiftshader|llvmpipe|softpipe|software|basic render/i.test(name);
    }
    if (!gl) {
      this.failed = true;
      return;
    }
    this.gl = gl;
    this.gl2 = typeof WebGL2RenderingContext !== "undefined" && gl instanceof WebGL2RenderingContext;
    // Cinema renders its history in RGBA16F, which needs a float/half-float color buffer extension.
    this.cinemaOK = this.gl2 && !this.software && !!(gl.getExtension("EXT_color_buffer_float") || gl.getExtension("EXT_color_buffer_half_float"));
    this.program = null;
    this.cloud = null;
    this.shapeTex = this.detailTex = null;
    this.fbo = null;
    this.hist = null;
    this.histW = this.histH = 0;
    this.histIdx = 0;
    this._frameNo = 0;
    this.buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    this.texture = this._noiseTexture(gl);
  }

  // Packs two z-shifted copies of deterministic 256x256 noise into R and G so the
  // fragment shader can evaluate 3D value noise in a single bilinear lookup.
  _noiseTexture(gl) {
    const size = 256;
    const rnd = mulberry32(20261215);
    const r = new Uint8Array(size * size);
    for (let i = 0; i < r.length; i++) r[i] = (rnd() * 256) | 0;
    const data = new Uint8Array(size * size * 4);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const i = y * size + x;
        const j = ((y - 17) & 255) * size + ((x - 37) & 255);
        data[i * 4] = r[i];
        data[i * 4 + 1] = r[j];
        data[i * 4 + 2] = 0;
        data[i * 4 + 3] = 255;
      }
    }
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, size, size, 0, gl.RGBA, gl.UNSIGNED_BYTE, data);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
    return tex;
  }

  // Cinema falls back to high when the context cannot run it; `quality` holds the tier in use.
  setQuality(name) {
    if (this.failed) return;
    this.requested = name;
    if (name === "cinema" && !this.cinemaOK) name = "high";
    if (this.quality === name) return;
    this.quality = name;
    this._compile(name);
  }

  _compile(name) {
    const gl = this.gl;
    if (!gl || gl.isContextLost()) return;
    const q = QUALITY[name] || QUALITY.medium;
    let defines = `#define STEPS ${q.steps}\n#define LSTEPS ${q.light}\n`;
    if (q.cloud) defines += "#define CLOUD_TEX\n#define SHAFT_STEPS 16\n";
    if (q.epic) defines += "#define EPIC\n";
    const main = this._program(SKY_VERT, defines + SKY_FRAG);
    let cloud = null;
    if (main && q.cloud) {
      cloud = this._program(SKY_VERT3, `#version 300 es\n${defines}${CLOUD_HEAD}${SKY_COMMON}${CLOUD_PASS}`);
      if (!cloud || !this._bakeNoise()) {
        console.warn("Cielo: cinema quality is not available here, using high");
        gl.deleteProgram(main.prog);
        if (cloud) gl.deleteProgram(cloud.prog);
        this.cinemaOK = false;
        this.quality = "high";
        this._compile("high");
        return;
      }
    }
    if (!main) {
      this.failed = true;
      return;
    }
    if (this.program) gl.deleteProgram(this.program);
    if (this.cloud) gl.deleteProgram(this.cloud.prog);
    this.program = main.prog;
    this.u = main.u;
    this.cloud = cloud;
    this._reset = true;
    if (!cloud) this._dropHistory();
  }

  _program(vsSrc, fsSrc) {
    const gl = this.gl;
    const vs = this._shader(gl.VERTEX_SHADER, vsSrc);
    const fs = vs && this._shader(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return null;
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.bindAttribLocation(prog, 0, "aPos");
    gl.linkProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.warn("Cielo: sky program did not link", gl.getProgramInfoLog(prog));
      gl.deleteProgram(prog);
      return null;
    }
    const u = {};
    const count = gl.getProgramParameter(prog, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < count; i++) {
      const info = gl.getActiveUniform(prog, i);
      u[info.name] = gl.getUniformLocation(prog, info.name);
    }
    return { prog, u };
  }

  _shader(type, src) {
    const gl = this.gl;
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.warn("Cielo: sky shader did not compile", gl.getShaderInfoLog(sh));
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  _bindQuad() {
    const gl = this.gl;
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  }

  // Bakes tileable 3D shape (128^3 RGBA8) and detail (64^3 mipmapped RGBA8) volumes once
  // per WebGL 2 context (~9 MB VRAM total), rendering one z-slice per draw call.
  _bakeNoise() {
    if (this.shapeTex) return true;
    const gl = this.gl;
    const bake = this._program(SKY_VERT3, NOISE_BAKE);
    if (!bake) return false;
    const fb = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.useProgram(bake.prog);
    this._bindQuad();
    let ok = true;
    const make = (size, kind, mips) => {
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_3D, tex);
      gl.texStorage3D(gl.TEXTURE_3D, mips ? Math.log2(size) + 1 : 1, gl.RGBA8, size, size, size);
      gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MIN_FILTER, mips ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      for (const wrap of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T, gl.TEXTURE_WRAP_R]) gl.texParameteri(gl.TEXTURE_3D, wrap, gl.REPEAT);
      gl.viewport(0, 0, size, size);
      gl.uniform1f(bake.u.uKind, kind);
      gl.uniform1f(bake.u.uSize, size);
      for (let z = 0; z < size && ok; z++) {
        gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, tex, 0, z);
        if (z === 0) ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
        gl.uniform1f(bake.u.uZ, (z + 0.5) / size);
        if (ok) {
          gl.drawArrays(gl.TRIANGLES, 0, 3);
          if ((z & 15) === 15) gl.flush();
        }
      }
      if (ok && mips) gl.generateMipmap(gl.TEXTURE_3D);
      return tex;
    };
    const shape = make(128, 0, false);
    const detail = ok ? make(64, 1, true) : null;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.deleteFramebuffer(fb);
    gl.deleteProgram(bake.prog);
    if (!ok) {
      gl.deleteTexture(shape);
      if (detail) gl.deleteTexture(detail);
      return false;
    }
    this.shapeTex = shape;
    this.detailTex = detail;
    return true;
  }

  // Allocates ping-pong RGBA16F history targets at cloud pass resolution.
  _sizeClouds(w, h) {
    if (this.hist && this.histW === w && this.histH === h) return true;
    const gl = this.gl;
    this._dropHistory();
    const make = () => {
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA16F, w, h);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      return tex;
    };
    this.hist = [make(), make()];
    this.fbo = gl.createFramebuffer();
    // Explicitly zero both RGBA16F ping-pong targets to prevent driver-dependent garbage.
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo);
    gl.viewport(0, 0, w, h);
    gl.clearColor(0, 0, 0, 0);
    let ok = true;
    for (const tex of this.hist) {
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) ok = false;
      else gl.clear(gl.COLOR_BUFFER_BIT);
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    if (!ok) {
      this._dropHistory();
      return false;
    }
    this.histW = w;
    this.histH = h;
    this.histIdx = 0;
    this._reset = true;
    return true;
  }

  _dropHistory() {
    const gl = this.gl;
    if (!gl) return;
    if (this.hist) for (const t of this.hist) gl.deleteTexture(t);
    if (this.fbo) gl.deleteFramebuffer(this.fbo);
    this.hist = null;
    this.fbo = null;
    this.histW = this.histH = 0;
  }

  resize(cssW, cssH) {
    if (this.failed) return false;
    const q = QUALITY[this.quality] || QUALITY.medium;
    const dpr = Math.min(window.devicePixelRatio || 1, q.dpr || 2);
    const w = Math.max(1, Math.round(cssW * dpr * q.scale));
    const h = Math.max(1, Math.round(cssH * dpr * q.scale));
    this.cssW = cssW;
    this.cssH = cssH;
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
      return true;
    }
    return false;
  }

  _uniforms(u, s, v, w, h) {
    const gl = this.gl;
    const f1 = (name, x) => u[name] && gl.uniform1f(u[name], x);
    const f2 = (name, x, y) => u[name] && gl.uniform2f(u[name], x, y);
    const f3 = (name, a) => u[name] && gl.uniform3f(u[name], a[0], a[1], a[2]);
    f2("uRes", w, h);
    f1("uTime", v.time);
    for (const k of SKY_VEC3) f3(`u${k[0].toUpperCase()}${k.slice(1)}`, s[k]);
    for (const k of SKY_FLOAT) f1(`u${k[0].toUpperCase()}${k.slice(1)}`, s[k]);
    f1("uMoonPhase", s.moonPhase);
    f2("uWind", v.wind[0], v.wind[1]);
    f1("uSlant", s.slant);
    f1("uFlash", v.flash);
    f1("uFlashAz", v.flashAz);
    f1("uBolt", v.bolt);
    f1("uBoltSeed", v.boltSeed);
    f1("uHfov", v.hfov);
    f1("uHMin", v.hMin);
    f1("uHMax", v.hMax);
    f1("uFront", v.front);
    f2("uPar", v.par[0], v.par[1]);
    f1("uScenery", v.scenery);
    if (v.epicHz) f3("uEpicHz", v.epicHz);
  }

  // Cinema cloud pass. Static snapshots (v.snap) average eight Halton-jittered passes for
  // clean noise-free output; animation accumulates one reprojected pass per frame and
  // lowers history weight automatically while scrubbing or transitioning weather states.
  _drawClouds(s, v, w, h) {
    const gl = this.gl;
    const q = QUALITY[this.quality];
    let cw = Math.max(1, Math.round((this.cssW || w) * q.cloud));
    let ch = Math.max(1, Math.round((this.cssH || h) * q.cloud));
    // Cap offscreen cloud pixel count so large kiosk displays stay smooth at 30 FPS.
    if (q.maxCloudPx && cw * ch > q.maxCloudPx) {
      const k = Math.sqrt(q.maxCloudPx / (cw * ch));
      cw = Math.max(1, Math.round(cw * k));
      ch = Math.max(1, Math.round(ch * k));
    }
    if (!this._sizeClouds(cw, ch)) {
      console.warn("Cielo: cinema cloud framebuffer is unsupported here, using high");
      this.cinemaOK = false;
      this.quality = "high";
      this._compile("high");
      return false;
    }
    const view = `${v.hfov}|${v.hMin}|${v.hMax}`;
    if (view !== this._view) {
      this._view = view;
      this._reset = true;
    }
    const fresh = this._reset || v.snap || !this._prevWind;
    const wrap = (d) => (d > 2048 ? d - 4096 : d < -2048 ? d + 4096 : d);
    const dw = fresh ? [0, 0] : [wrap(v.wind[0] - this._prevWind[0]), wrap(v.wind[1] - this._prevWind[1])];
    const pp = fresh ? v.par : this._prevPar;
    // Detect rapid sky transitions (scrubbing or condition swaps) to suppress temporal ghosting.
    let histWeight = CLOUD_HISTORY;
    if (!fresh && this._prevSky) {
      const delta =
        Math.abs(s.cover - this._prevSky.cover) * 8 +
        Math.abs(s.dark - this._prevSky.dark) * 6 +
        Math.abs(Math.asin(clamp(s.sunDir[1], -1, 1)) - this._prevSky.sunAlt) * 23;
      if (delta > 0.02) histWeight = Math.max(0.25, CLOUD_HISTORY * Math.exp(-delta * 1.4));
    }
    const c = this.cloud;
    const u = c.u;
    gl.useProgram(c.prog);
    this._bindQuad();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.texture);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_3D, this.shapeTex);
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_3D, this.detailTex);
    if (u.uNoise) gl.uniform1i(u.uNoise, 0);
    if (u.uShape) gl.uniform1i(u.uShape, 1);
    if (u.uDetail) gl.uniform1i(u.uDetail, 2);
    if (u.uHistory) gl.uniform1i(u.uHistory, 3);
    this._uniforms(u, s, v, cw, ch);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo);
    gl.viewport(0, 0, cw, ch);
    // Average 4 passes on a fresh history buffer so initial and post-resize frames are clean.
    const passes = v.snap ? 8 : fresh ? 4 : 1;
    const avg = v.snap || fresh;
    for (let i = 0; i < passes; i++) {
      const src = this.hist[this.histIdx];
      const dst = this.hist[1 - this.histIdx];
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, dst, 0);
      gl.activeTexture(gl.TEXTURE3);
      gl.bindTexture(gl.TEXTURE_2D, src);
      this._frameNo = (this._frameNo + 1) % 4096;
      const k = (this._frameNo % 16) + 1;
      // Apply Halton sub-pixel XY jitter only on multi-pass static snapshots; live animation
      // uses ray-depth golden-ratio jitter so screen-space cloud edges never wobble.
      const jx = v.snap ? halton(k, 2) - 0.5 : 0;
      const jy = v.snap ? halton(k, 3) - 0.5 : 0;
      gl.uniform2f(u.uJitter, jx, jy);
      if (u.uFrame) gl.uniform1f(u.uFrame, this._frameNo % 64);
      gl.uniform2f(u.uWindDelta, i ? 0 : dw[0], i ? 0 : dw[1]);
      gl.uniform2f(u.uPrevPar, (i ? v.par : pp)[0], (i ? v.par : pp)[1]);
      gl.uniform1f(u.uBlend, i === 0 && fresh ? 0 : avg ? i / (i + 1) : histWeight);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      this.histIdx = 1 - this.histIdx;
    }
    this._reset = false;
    this._prevPar = [v.par[0], v.par[1]];
    this._prevWind = [v.wind[0], v.wind[1]];
    // altDeg is not interpolated per frame, so the sun altitude comes from sunDir.
    this._prevSky = { cover: s.cover, dark: s.dark, sunAlt: Math.asin(clamp(s.sunDir[1], -1, 1)) };
  }

  // Uploads smoothed sky state `s` and per-frame view/animation state `v`, then renders.
  draw(s, v) {
    const gl = this.gl;
    if (this.failed || this.lost || !gl || !this.program || gl.isContextLost()) return false;
    const w = this.canvas.width;
    const h = this.canvas.height;
    if (w <= 0 || h <= 0) return false;
    if (this.cloud && this._drawClouds(s, v, w, h) === false) {
      if (this.failed || !this.program) return false;
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, w, h);
    gl.useProgram(this.program);
    this._bindQuad();
    const u = this.u;
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.texture);
    if (u.uNoise) gl.uniform1i(u.uNoise, 0);
    if (this.cloud && u.uClouds) {
      gl.activeTexture(gl.TEXTURE3);
      gl.bindTexture(gl.TEXTURE_2D, this.hist[this.histIdx]);
      gl.uniform1i(u.uClouds, 3);
    }
    this._uniforms(u, s, v, w, h);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    return true;
  }

  dispose() {
    this.canvas.removeEventListener("webglcontextlost", this._onLost);
    this.canvas.removeEventListener("webglcontextrestored", this._onRestored);
    const gl = this.gl;
    if (gl && !gl.isContextLost()) {
      if (this.program) gl.deleteProgram(this.program);
      if (this.cloud) gl.deleteProgram(this.cloud.prog);
      if (this.texture) gl.deleteTexture(this.texture);
      if (this.shapeTex) gl.deleteTexture(this.shapeTex);
      if (this.detailTex) gl.deleteTexture(this.detailTex);
      this._dropHistory();
      if (this.buffer) gl.deleteBuffer(this.buffer);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    }
    this.gl = null;
    this.failed = true;
  }
}

// ---- 70-icons.js ----
// Procedural SVG weather and metric icons.
// Weather glyphs target a 48x48 viewBox, inherit currentColor with card-background
// knockout plates for proper theme contrast, and respect prefers-reduced-motion.

const CLOUD_D = "M15 36h19a8 8 0 0 0 1.2-15.9A11 11 0 0 0 14.3 22.6A6.75 6.75 0 0 0 15 36z";
const MOON_D = "M31 8.5A15.5 15.5 0 1 0 39.5 31A12.5 12.5 0 0 1 31 8.5z";

const svgCloud = (transform = "", extra = "") =>
  `<g class="cloud ${extra}"${transform ? ` transform="${transform}"` : ""}><path class="plate" d="${CLOUD_D}"/><path class="body" d="${CLOUD_D}"/></g>`;

function svgSun(cx, cy, r, rIn, rOut) {
  let rays = "";
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const c = Math.cos(a);
    const s = Math.sin(a);
    rays += `<line x1="${(cx + c * rIn).toFixed(2)}" y1="${(cy + s * rIn).toFixed(2)}" x2="${(cx + c * rOut).toFixed(2)}" y2="${(cy + s * rOut).toFixed(2)}"/>`;
  }
  return `<g class="sun"><g class="rays">${rays}</g><circle class="disc" cx="${cx}" cy="${cy}" r="${r}"/></g>`;
}

const svgMoon = (transform = "") =>
  `<g class="moon"${transform ? ` transform="${transform}"` : ""}><path class="plate" d="${MOON_D}"/><path class="body" d="${MOON_D}"/></g>`;

const svgSparkle = (x, y, s, delay) =>
  `<path class="spark" style="animation-delay:${delay}s" d="M${x} ${y - s}l${s * 0.32} ${s * 0.68} ${s * 0.68} ${s * 0.32}-${s * 0.68} ${s * 0.32}-${s * 0.32} ${s * 0.68}-${s * 0.32}-${s * 0.68}-${s * 0.68}-${s * 0.32} ${s * 0.68}-${s * 0.32}z"/>`;

const svgDrop = (x, y, delay, len = 6) =>
  `<line class="drop" style="animation-delay:${delay}s" x1="${x}" y1="${y}" x2="${x - len * 0.4}" y2="${y + len}"/>`;

const svgFlake = (x, y, delay) => `<circle class="flake" style="animation-delay:${delay}s" cx="${x}" cy="${y}" r="2.3"/>`;

const svgHail = (x, y, delay) => `<circle class="hailstone" style="animation-delay:${delay}s" cx="${x}" cy="${y}" r="2.5"/>`;

const svgBolt = (transform = "") =>
  `<path class="bolt"${transform ? ` transform="${transform}"` : ""} d="M26.5 28.5l-6.5 9.5h5.2l-2.8 8.5 9.6-11.6h-5.3l3.3-6.4z"/>`;

const svgWind = (transform = "") =>
  `<g class="wind"${transform ? ` transform="${transform}"` : ""}><path style="animation-delay:0s" d="M6 18h21a5 5 0 1 0-5-5"/><path style="animation-delay:.4s" d="M6 26h30a5 5 0 1 1-5 5"/><path style="animation-delay:.8s" d="M10 34h14"/></g>`;

function weatherIconBody(cond, night) {
  const precipCloud = svgCloud("translate(0 -5)");
  switch (cond) {
    case "sunny":
      return night ? svgMoon("translate(-2 1)") + svgSparkle(40, 11, 3.2, 0) + svgSparkle(9, 33, 2.4, 1.3) : svgSun(24, 24, 8.5, 13, 17.5);
    case "clear-night":
      return svgMoon("translate(-2 1)") + svgSparkle(40, 11, 3.2, 0) + svgSparkle(9, 33, 2.4, 1.3);
    case "partlycloudy":
      return (night ? svgMoon("translate(-1 -2) scale(.62)") : svgSun(17, 17, 6.2, 9.8, 13.2)) + svgCloud("translate(6 6) scale(.82)");
    case "cloudy":
      return svgCloud("translate(14 2) scale(.68)", "back") + svgCloud("translate(-3 3)");
    case "fog":
      return (
        svgCloud("translate(0 -7)") +
        `<g class="fogl"><line x1="9" y1="35" x2="37" y2="35"/><line style="animation-delay:.6s" x1="13" y1="40.5" x2="41" y2="40.5"/><line style="animation-delay:1.2s" x1="9" y1="46" x2="31" y2="46"/></g>`
      );
    case "rainy":
      return precipCloud + `<g class="rain">${svgDrop(18, 34, 0)}${svgDrop(26, 35, 0.45)}${svgDrop(34, 34, 0.9)}</g>`;
    case "pouring":
      return (
        precipCloud +
        `<g class="rain heavy">${svgDrop(13, 34, 0, 8)}${svgDrop(19.5, 36, 0.3, 8)}${svgDrop(26, 34, 0.6, 8)}${svgDrop(32.5, 36, 0.15, 8)}${svgDrop(39, 34, 0.45, 8)}</g>`
      );
    case "lightning":
      return precipCloud + svgBolt();
    case "lightning-rainy":
      return precipCloud + svgBolt() + `<g class="rain">${svgDrop(15, 34, 0)}${svgDrop(36, 34, 0.5)}</g>`;
    case "snowy":
      return precipCloud + `<g class="snow">${svgFlake(16, 37, 0)}${svgFlake(24.5, 41.5, 0.7)}${svgFlake(33, 37, 1.4)}</g>`;
    case "snowy-rainy":
      return precipCloud + `<g class="rain">${svgDrop(17, 34, 0)}${svgDrop(34, 34, 0.6)}</g><g class="snow">${svgFlake(25.5, 39, 0.3)}</g>`;
    case "hail":
      return precipCloud + `<g class="hail">${svgHail(17, 37.5, 0)}${svgHail(25.5, 42, 0.35)}${svgHail(34, 37.5, 0.7)}</g>`;
    case "windy":
      return svgWind();
    case "windy-variant":
      return svgCloud("translate(4 -4) scale(.8)") + svgWind("translate(0 12) scale(.9)");
    case "exceptional":
      return `<g class="warn"><path d="M24 7.5L42.5 39.5H5.5z"/><line x1="24" y1="19" x2="24" y2="29"/><circle cx="24" cy="34.2" r="1.2"/></g>`;
    default:
      return svgCloud("translate(-1 0)", "unknown");
  }
}

function weatherIcon(cond, night, opts = {}) {
  const size = opts.size || 32;
  const pos = opts.x !== undefined ? ` x="${opts.x.toFixed(1)}" y="${opts.y.toFixed(1)}"` : "";
  const cls = opts.animate === false ? "wi" : "wi anim";
  return `<svg class="${cls}" viewBox="0 0 48 48" width="${size}" height="${size}"${pos} aria-hidden="true" focusable="false">${weatherIconBody(cond, night)}</svg>`;
}

// 24x24 stroke icons for metric badges and controls.
const METRIC_ICONS = {
  feels_like: '<path d="M10 4.5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0z"/><path d="M12 9v6.5"/>',
  wind: '<path d="M3 8h11a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7"/>',
  wind_gust: '<path d="M3 7h9a3 3 0 1 0-3-3M3 11h15a3 3 0 1 1-3 3M3 15h9M3 19h5"/>',
  humidity: '<path d="M12 3.5s-6 6.6-6 11a6 6 0 0 0 12 0c0-4.4-6-11-6-11z"/>',
  precipitation: '<path d="M3.5 12a8.5 8.5 0 0 1 17 0z"/><path d="M12 12v6.5a2 2 0 0 1-4 0"/>',
  uv_index:
    '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  pressure: '<path d="M4.5 17a7.5 7.5 0 1 1 15 0"/><path d="M12 17l3.5-4.5"/>',
  visibility: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  dew_point: '<path d="M8 4.5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0z"/><path d="M18 9s-2.5 2.8-2.5 4.5a2.5 2.5 0 0 0 5 0C20.5 11.8 18 9 18 9z"/>',
  cloud_coverage: '<path d="M7.5 18h9.5a4 4 0 0 0 .5-8 5.5 5.5 0 0 0-10.6 1.3A3.4 3.4 0 0 0 7.5 18z"/>',
  sunrise: '<path d="M3 19h18M7 19a5 5 0 0 1 10 0M12 4v6M9 7l3-3 3 3"/>',
  sunset: '<path d="M3 19h18M7 19a5 5 0 0 1 10 0M12 4v6M9 7l3 3 3-3"/>',
  now: '<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4.5 4.5v3.7h3.7"/><path d="M12 8.5V12l2.6 1.6"/>',
};

const metricIcon = (key) =>
  `<svg class="mi" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${METRIC_ICONS[key] || ""}</svg>`;

const windArrow = (deg) =>
  `<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false" style="transform:rotate(${((deg + 180) % 360).toFixed(0)}deg)"><path d="M12 3l5.5 15L12 15l-5.5 3z"/></svg>`;

// ---- 80-graph.js ----
// Hourly forecast SVG generator: condition icons, temperature-mapped monotone spline,
// precipitation probability bars, nighttime shading, and sunrise/sunset markers.
// Returns coordinate helpers so scrubbing moves the cursor without rebuilding the SVG.

const GRAPH_H = 160;
const G = {
  pad: 18,
  iconY: 4,
  iconSize: 22,
  curveTop: 52,
  curveBottom: 100,
  barBase: 126,
  barMax: 17,
  axisY: 150,
  bandTop: 32,
  bandBottom: 130,
};

// Fritsch-Carlson monotone cubic Hermite tangents to prevent curve overshoot between hours.
function monotoneSlopes(xs, ys) {
  const n = xs.length;
  const m = new Array(n).fill(0);
  if (n < 2) return m;
  const d = [];
  for (let i = 0; i < n - 1; i++) d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i] || 1));
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) {
      m[i] = 0;
      m[i + 1] = 0;
      continue;
    }
    const a = m[i] / d[i];
    const b = m[i + 1] / d[i];
    const s = a * a + b * b;
    if (s > 9) {
      const k = 3 / Math.sqrt(s);
      m[i] = k * a * d[i];
      m[i + 1] = k * b * d[i];
    }
  }
  return m;
}

function monotonePath(xs, ys, m) {
  let p = `M${xs[0].toFixed(1)},${ys[0].toFixed(1)}`;
  for (let i = 0; i < xs.length - 1; i++) {
    const h = xs[i + 1] - xs[i];
    p += `C${(xs[i] + h / 3).toFixed(1)},${(ys[i] + (m[i] * h) / 3).toFixed(1)} ${(xs[i + 1] - h / 3).toFixed(1)},${(ys[i + 1] - (m[i + 1] * h) / 3).toFixed(1)} ${xs[i + 1].toFixed(1)},${ys[i + 1].toFixed(1)}`;
  }
  return p;
}

function monotoneAt(xs, ys, m, x) {
  const n = xs.length;
  if (n === 1 || x <= xs[0]) return ys[0];
  if (x >= xs[n - 1]) return ys[n - 1];
  let i = 0;
  while (i < n - 2 && xs[i + 1] < x) i++;
  const h = xs[i + 1] - xs[i];
  const k = (x - xs[i]) / h;
  const k2 = k * k;
  const k3 = k2 * k;
  return (2 * k3 - 3 * k2 + 1) * ys[i] + (k3 - 2 * k2 + k) * h * m[i] + (-2 * k3 + 3 * k2) * ys[i + 1] + (k3 - k2) * h * m[i + 1];
}

// Builds the hourly graph markup and coordinate transforms for the given data window.
// Options: { uid, width, points, t0, t1, now, unit, fmtTemp, fmtHour, fmtTime,
//            hourOf, nights, events, labels }
function buildGraph(o) {
  const W = Math.max(o.width, 120);
  const pts = o.points.filter((p) => p.temp !== undefined);
  if (pts.length < 2) return null;
  const left = G.pad;
  const right = W - G.pad;
  const span = Math.max(o.t1 - o.t0, 1);
  const xOf = (t) => left + ((t - o.t0) / span) * (right - left);
  const tOf = (x) => o.t0 + ((clamp(x, left, right) - left) / (right - left)) * span;

  let lo = Math.min(...pts.map((p) => p.temp));
  let hi = Math.max(...pts.map((p) => p.temp));
  const minRange = isFahrenheit(o.unit) ? 7 : 4;
  if (hi - lo < minRange) {
    const mid = (hi + lo) / 2;
    lo = mid - minRange / 2;
    hi = mid + minRange / 2;
  }
  const yOf = (v) => G.curveBottom - ((v - lo) / (hi - lo)) * (G.curveBottom - G.curveTop);

  const xs = pts.map((p) => xOf(p.t));
  const ys = pts.map((p) => yOf(p.temp));
  const ms = monotoneSlopes(xs, ys);
  const path = monotonePath(xs, ys, ms);

  // Align axis labels to clean clock multiples on hourly series, or to actual slots on sparse
  // twice_daily / daily series so multi-day points are never skipped by modulo checks.
  const sparse = !!(o.mode && o.mode !== "hourly");
  const perHour = (right - left) / (span / 3600000);
  const steps = [1, 2, 3, 4, 6, 8, 12, 24];
  const step = steps.find((s) => s * perHour >= 46) || 24;
  const labeled = [];
  if (sparse) {
    pts.forEach((p, i) => {
      const prev = labeled.length ? xs[labeled[labeled.length - 1]] : -1e9;
      if (i === 0 || xs[i] - prev >= 44) labeled.push(i);
    });
  } else {
    pts.forEach((p, i) => {
      const near = labeled.length && xs[i] - xs[labeled[labeled.length - 1]] < step * perHour * 0.7;
      if (i === 0 && o.now >= p.t - 1800000 && o.now < p.t + 3600000) {
        labeled.push(i);
      } else if (o.hourOf(p.t) % step === 0 && !near) {
        labeled.push(i);
      }
    });
  }

  const id = (s) => `cw-${o.uid}-${s}`;
  // Anchor the color gradient to fixed physical temperatures so hues stay consistent across days.
  const gLo = fromCelsius(-15, o.unit);
  const gHi = fromCelsius(42, o.unit);
  const stops = TEMP_STOPS.map((s) => {
    const off = (fromCelsius(s[0], o.unit) - gLo) / (gHi - gLo);
    return `<stop offset="${off.toFixed(4)}" style="stop-color:${tempStopColor(s)}"/>`;
  }).join("");

  let out = `<svg class="graph-svg" viewBox="0 0 ${W} ${GRAPH_H}" width="${W}" height="${GRAPH_H}" aria-hidden="true">`;
  out += `<defs><linearGradient id="${id("t")}" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${yOf(gLo).toFixed(1)}" y2="${yOf(gHi).toFixed(1)}">${stops}</linearGradient>`;
  out += `<linearGradient id="${id("f")}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>`;
  out += `<mask id="${id("m")}" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${GRAPH_H}"><rect x="0" y="${G.curveTop - 6}" width="${W}" height="${G.barBase - G.curveTop + 6}" fill="url(#${id("f")})"/></mask></defs>`;

  for (const [a, b] of o.nights) {
    const x1 = Math.max(xOf(a), left - 8);
    const x2 = Math.min(xOf(b), right + 8);
    if (x2 - x1 < 1) continue;
    out += `<rect class="night" x="${x1.toFixed(1)}" y="${G.bandTop}" width="${(x2 - x1).toFixed(1)}" height="${G.bandBottom - G.bandTop}" rx="8"/>`;
  }

  // Precipitation probability (or normalized volume) bars along the baseline.
  const barW = sparse ? clamp(((right - left) / Math.max(pts.length, 1)) * 0.18, 4, 10) : clamp(perHour * 0.55, 2, 10);
  const maxPrecip = Math.max(2, ...pts.map((p) => p.precip || 0));
  pts.forEach((p, i) => {
    let k = p.prob !== undefined ? p.prob / 100 : p.precip !== undefined ? Math.min(p.precip / maxPrecip, 1) : 0;
    if (!(k > 0.005)) return;
    const h = Math.max(2, k * G.barMax);
    out += `<rect class="bar" x="${(xs[i] - barW / 2).toFixed(1)}" y="${(G.barBase - h).toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="${Math.min(2, barW / 2).toFixed(1)}"/>`;
  });
  out += `<line class="baseline" x1="${left - 6}" x2="${right + 6}" y1="${G.barBase + 0.5}" y2="${G.barBase + 0.5}"/>`;

  const areaPath = `${path}L${xs[xs.length - 1].toFixed(1)},${G.barBase}L${xs[0].toFixed(1)},${G.barBase}Z`;
  out += `<path class="area" d="${areaPath}" fill="url(#${id("t")})" mask="url(#${id("m")})"/>`;
  out += `<path class="curve" d="${path}" stroke="url(#${id("t")})"/>`;

  // Place sunrise/sunset times on the hour axis. On hourly graphs they suppress colliding hour
  // ticks (except the first); on sparse multi-day graphs forecast slot labels keep priority.
  const sunEvents = o.events.filter((e) => e.t >= o.t0 && e.t <= o.t1).map((e) => ({ ...e, x: xOf(e.t) }));
  const firstX = labeled.length ? xs[labeled[0]] : -1e9;
  let lastX = firstX;
  for (const e of sunEvents) {
    const slotCollision = sparse && labeled.some((i) => Math.abs(xs[i] - e.x) < 40);
    e.label = !slotCollision && Math.abs(e.x - lastX) >= 44;
    if (e.label) lastX = e.x;
  }

  let prevDayKey = null;
  for (let li = 0; li < labeled.length; li++) {
    const i = labeled[li];
    const p = pts[i];
    const x = xs[i];
    out += weatherIcon(p.cond, p.night, { size: G.iconSize, x: x - G.iconSize / 2, y: G.iconY, animate: false });
    out += `<text class="tl" x="${x.toFixed(1)}" y="${(ys[i] - 9).toFixed(1)}">${escapeHtml(o.fmtTemp(p.temp))}</text>`;
    const isNow = i === 0 && o.now >= p.t - 1800000 && o.now < p.t + 3600000;
    let label;
    if (isNow) {
      label = o.labels.now;
    } else if (o.mode === "daily" || p.dailyOnly) {
      label = o.fmtDay ? o.fmtDay(p.t, p.key) : o.fmtHour(p.t);
    } else if (o.mode === "twice_daily" && span > 26 * 3600000 && p.key !== prevDayKey && o.fmtDay) {
      const prevX = li > 0 ? xs[labeled[li - 1]] : -99;
      const nextX = li + 1 < labeled.length ? xs[labeled[li + 1]] : right + 99;
      const room = Math.min(x - prevX, nextX - x);
      const inside = x >= left + 26 && x <= right - 26;
      label = room >= 68 && inside ? `${o.fmtDay(p.t, p.key)} ${o.fmtHour(p.t)}` : o.fmtDay(p.t, p.key);
    } else {
      label = o.fmtHour(p.t);
    }
    prevDayKey = p.key;
    if (sparse || i === labeled[0] || !sunEvents.some((e) => e.label && Math.abs(e.x - x) < 40)) {
      const lx = i === 0 && label.length >= 5 ? Math.max(x, 24) : x;
      out += `<text class="hl${i === 0 ? " first" : ""}" x="${lx.toFixed(1)}" y="${G.axisY}">${escapeHtml(label)}</text>`;
    }
    if (p.prob !== undefined && p.prob >= 20) {
      const k = p.prob / 100;
      out += `<text class="pl" x="${x.toFixed(1)}" y="${(G.barBase - Math.max(2, k * G.barMax) - 3).toFixed(1)}">${escapeHtml(`${Math.round(p.prob)}%`)}</text>`;
    }
  }

  for (const e of sunEvents) {
    const x = e.x;
    const up = e.type === "rise";
    const time = escapeHtml(o.fmtTime(e.t));
    out += `<g class="sunmark" transform="translate(${x.toFixed(1)} ${G.barBase})"><title>${escapeHtml(up ? o.labels.sunrise : o.labels.sunset)} ${time}</title><path d="M-6 0a6 6 0 0 1 12 0"/><path class="arrowhead" d="${up ? "M-2.6 -9.2l2.6-2.6 2.6 2.6" : "M-2.6 -11.8l2.6 2.6 2.6-2.6"}"/></g>`;
    if (e.label) out += `<text class="hl sun" x="${x.toFixed(1)}" y="${G.axisY}" aria-hidden="true">${time}</text>`;
  }

  if (o.now >= o.t0 && o.now <= o.t1) {
    const x = xOf(o.now);
    out += `<circle class="nowdot" cx="${x.toFixed(1)}" cy="${monotoneAt(xs, ys, ms, x).toFixed(1)}" r="3.5"/>`;
  }

  out += `<g class="cursor" style="display:none"><line x1="0" x2="0" y1="${G.bandTop}" y2="${G.barBase}"/><circle class="cdot" cx="0" cy="0" r="5.5"/><g class="cpill"><rect x="-26" y="${G.axisY - 13}" width="52" height="18" rx="9"/><text x="0" y="${G.axisY}"></text></g></g>`;
  out += "</svg>";

  return {
    svg: out,
    xOf,
    tOf,
    yAt: (x) => monotoneAt(xs, ys, ms, x),
    left,
    right,
    width: W,
  };
}

// ---- 90-card.js ----
// Custom element for Cielo Weather Card: WebGL sky canvas, frosted metric badges,
// interactive hourly graph, daily forecast strip, and kiosk wall panel layout.

const STYLES = `
:host { display: block; }
:host([kiosk]) { height: 100%; }
ha-card { position: relative; overflow: hidden; height: 100%; box-sizing: border-box; }
.wrap {
  container-type: inline-size;
  display: flex; flex-direction: column;
  font-family: var(--ha-font-family-body, Roboto, Noto, sans-serif);
  color: var(--primary-text-color);
  -webkit-font-smoothing: antialiased;
}
[hidden] { display: none !important; }
button { font: inherit; color: inherit; background: none; border: none; margin: 0; padding: 0; cursor: pointer; }

/* Sky hero */
.hero { position: relative; height: var(--cw-sky-height, 220px); cursor: pointer; outline: none; overflow: hidden; }
.hero.no-tap { cursor: default; }
.hero canvas { position: absolute; top: 0; right: 0; bottom: 0; left: 0; width: 100%; height: 100%; display: block; }
.hero.nogl canvas, .hero.canvas-off canvas { display: none; }
/* Optional daytime readability veil behind sky text; --cw-veil tracks solar altitude and fades to 0 at night. */
.scrim::after {
  content: ""; position: absolute; top: 0; right: 0; bottom: 0; left: 0; opacity: 0;
  background: linear-gradient(to bottom, rgba(8, 14, 26, 0.34), rgba(8, 14, 26, 0.12) 46%, rgba(8, 14, 26, 0.12) 58%, rgba(8, 14, 26, 0.3));
}
.wrap.veil-ready .scrim::after { transition: opacity 1200ms ease; }
.wrap.veil .scrim::after { opacity: var(--cw-veil, 0); }
.scrim { position: absolute; top: 0; right: 0; bottom: 0; left: 0; pointer-events: none; background: radial-gradient(130% 100% at 0% 0%, rgba(0, 0, 0, 0.28), rgba(0, 0, 0, 0) 62%); }
.overlay {
  position: absolute; top: 0; right: 0; bottom: 0; left: 0; box-sizing: border-box;
  padding: var(--ha-space-4, 16px) var(--ha-space-4, 16px) calc(var(--cw-ground) + 12px);
  display: flex; flex-direction: column; gap: var(--ha-space-1, 4px);
  color: #fff;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.25), 0 0 16px rgba(0, 0, 0, 0.2);
  pointer-events: none;
}
.hero:focus-visible .overlay { box-shadow: inset 0 0 0 2px var(--primary-color); }
.top { display: flex; align-items: flex-start; justify-content: space-between; gap: var(--ha-space-2, 8px); }
.titles { min-width: 0; }
.place { font-size: var(--ha-font-size-l, 16px); font-weight: var(--ha-font-weight-medium, 500); line-height: 1.25; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.when { font-size: var(--ha-font-size-s, 12px); line-height: 16px; letter-spacing: 0.4px; opacity: 0.9; font-variant-numeric: tabular-nums; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.main { display: flex; align-items: center; gap: var(--ha-space-3, 12px); margin-top: 2px; min-width: 0; }
.temp { display: flex; font-size: 64px; font-weight: var(--ha-font-weight-light, 300); line-height: 1; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }
.deg { font-size: 0.6em; line-height: 1.05; margin-left: 1px; opacity: 0.9; }
.desc { min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.cond { font-size: var(--ha-font-size-l, 16px); font-weight: var(--ha-font-weight-medium, 500); line-height: 1.25; }
.hilo { font-size: var(--ha-font-size-s, 12px); line-height: 16px; opacity: 0.9; font-variant-numeric: tabular-nums; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.now-btn {
  pointer-events: auto; flex: none; display: inline-flex; align-items: center; gap: 6px;
  height: 30px; padding: 0 12px 0 9px; border-radius: var(--ha-border-radius-pill, 9999px);
  border: 1px solid rgba(255, 255, 255, 0.3); background: rgba(0, 0, 0, 0.22);
  -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px);
  font-size: var(--ha-font-size-s, 12px); font-weight: var(--ha-font-weight-medium, 500); text-shadow: none;
  color: #fff;
}
.now-btn .mi { stroke: currentColor; width: 16px; height: 16px; }
.now-btn:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }

/* Metric strip anchored over the foreground horizon */
.metrics {
  position: relative; z-index: 2; box-sizing: border-box;
  margin-top: calc(-1 * var(--cw-ground)); height: var(--cw-ground);
  display: flex; align-items: center; gap: var(--ha-space-2, 8px);
  padding: 0 var(--ha-space-4, 16px);
  overflow-x: auto; scrollbar-width: none; cursor: pointer;
}
.metrics::-webkit-scrollbar { display: none; }
/* Apply directional edge fade masks only when horizontal overflow remains on that side. */
.metrics, .daily, .extras {
  --fl: 0px; --fr: 0px;
  -webkit-mask-image: linear-gradient(to right, transparent, #000 var(--fl), #000 calc(100% - var(--fr)), transparent);
  mask-image: linear-gradient(to right, transparent, #000 var(--fl), #000 calc(100% - var(--fr)), transparent);
}
.more-l { --fl: 20px; }
.more-r { --fr: 36px; }
.metrics.dragging, .daily.dragging, .extras.dragging { cursor: grabbing; user-select: none; }
.chip {
  flex: none; display: inline-flex; align-items: center; gap: var(--ha-space-2, 8px);
  height: 36px; padding: 0 12px 0 10px; box-sizing: border-box;
  border-radius: var(--ha-badge-border-radius, 18px);
  /* Translucent glass surface over the sky canvas, consistent across light and dark themes. */
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(0, 0, 0, 0.26);
  color: #fff; text-align: start;
}
.chip:focus-visible { outline: 2px solid #fff; outline-offset: -3px; }
/* Optional frosted chips, styled like the glass clock dial. WebKit confines a backdrop blur to
   its masked ancestor, so this mode gives up the strip's edge fade. Shadows are left out on
   purpose: the scroller would clip an outer one into a visible box, and an inset highlight
   would make the top edge heavier than the rest. */
.wrap.metrics-blur .metrics, .wrap.metrics-blur .extras { -webkit-mask-image: none; mask-image: none; }
.wrap.metrics-blur .chip {
  border-color: rgba(255, 255, 255, 0.22);
  background: rgba(0, 0, 0, 0.24);
  -webkit-backdrop-filter: blur(14px) saturate(1.3);
  backdrop-filter: blur(14px) saturate(1.3);
}
.chip .mi { stroke: currentColor; opacity: 0.85; }
.chip .cl, .chip .cv { color: inherit; }
.chip .cl { opacity: 0.78; }
.chip .arrow { fill: currentColor; }
.mi { width: 18px; height: 18px; flex: none; fill: none; stroke: var(--secondary-text-color); stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.ct { display: flex; flex-direction: column; gap: 2px; }
.cl { font-size: var(--ha-font-size-xs, 10px); font-weight: var(--ha-font-weight-medium, 500); line-height: 10px; letter-spacing: 0.1px; color: var(--secondary-text-color); white-space: nowrap; }
.cv { display: flex; align-items: center; gap: 3px; font-size: var(--ha-font-size-s, 12px); font-weight: var(--ha-font-weight-medium, 500); line-height: 1.2; color: var(--primary-text-color); white-space: nowrap; font-variant-numeric: tabular-nums; }
.arrow { width: 12px; height: 12px; fill: var(--primary-text-color); transition: transform 300ms ease; }

/* Hourly forecast graph */
.hourly { padding-top: var(--ha-space-2, 8px); }
.graph { position: relative; touch-action: pan-y; cursor: crosshair; outline: none; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent; border-radius: var(--ha-border-radius-lg, 12px); }
.graph:focus-visible { box-shadow: inset 0 0 0 2px var(--primary-color); }
.graph-svg { display: block; width: 100%; height: auto; overflow: visible; font-family: inherit; }
/* As tall as the graph it stands in for, so the card keeps its height while days are browsed. */
.graph-empty { min-height: 160px; box-sizing: border-box; display: flex; align-items: center; justify-content: center; padding: var(--ha-space-4, 16px); text-align: center; font-size: var(--ha-font-size-s, 12px); color: var(--secondary-text-color); }
.night { fill: var(--primary-text-color); opacity: 0.045; }
.bar { fill: var(--blue-color, #2196f3); opacity: 0.45; }
.baseline { stroke: var(--divider-color, rgba(0, 0, 0, 0.12)); stroke-width: 1; }
.area { opacity: 0.22; }
.curve { fill: none; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
.tl { font-size: 11px; font-weight: 500; fill: var(--primary-text-color); text-anchor: middle; font-variant-numeric: tabular-nums; }
.hl { font-size: 11px; fill: var(--secondary-text-color); text-anchor: middle; font-variant-numeric: tabular-nums; }
.hl.first { font-weight: 500; fill: var(--primary-text-color); }
.hl.sun { font-weight: 500; fill: var(--primary-text-color); }
.pl { font-size: 9.5px; font-weight: 500; fill: var(--blue-color, #2196f3); text-anchor: middle; }
.sunmark path { fill: none; stroke: var(--amber-color, #ffc107); stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.nowdot { fill: var(--ha-card-background, var(--card-background-color, #fff)); stroke: var(--primary-text-color); stroke-width: 2; }
.cursor line { stroke: var(--primary-text-color); stroke-width: 1; opacity: 0.4; stroke-dasharray: 3 3; }
.cdot { fill: var(--ha-card-background, var(--card-background-color, #fff)); stroke-width: 3; }
.cpill rect { fill: var(--primary-text-color); }
.cpill text { fill: var(--ha-card-background, var(--card-background-color, #fff)); font-size: 11px; font-weight: 500; text-anchor: middle; font-variant-numeric: tabular-nums; }

/* Daily forecast strip */
.daily { display: flex; gap: var(--ha-space-1, 4px); padding: var(--ha-space-1, 4px) var(--ha-space-3, 12px) var(--ha-space-3, 12px); overflow-x: auto; scrollbar-width: none; }
.daily::-webkit-scrollbar { display: none; }
/* Hold expected forecast height while initial WebSocket subscriptions are in flight. */
.wrap.loading-forecast .graph:empty { min-height: 160px; }
.wrap.loading-forecast .daily:empty { min-height: 172px; }
/* Without the hourly graph the days sit right under the sky, so they get the same room above
   as below. The wall panel's own padding already does this. */
.wrap:not(.kiosk) .hourly[hidden] + .daily { padding-top: var(--ha-space-3, 12px); }
.day { position: relative; flex: 1 0 46px; display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 8px 2px 10px; border-radius: var(--ha-border-radius-lg, 12px); outline: none; -webkit-tap-highlight-color: transparent; }
/* Concentric inner radius for card day tiles (card radius minus 12px inset, floored at 8px). */
.wrap:not(.kiosk) .day { border-radius: max(var(--ha-border-radius-md, 8px), calc(var(--ha-card-border-radius, var(--ha-border-radius-lg, 12px)) - var(--ha-space-3, 12px))); }
.day::before { content: ""; position: absolute; top: 0; right: 0; bottom: 0; left: 0; border-radius: inherit; background: var(--primary-color); opacity: 0; transition: opacity 180ms ease-in-out; pointer-events: none; }
.day:hover::before { opacity: 0.06; }
.day.sel::before { opacity: 0.12; }
.day:focus-visible { box-shadow: inset 0 0 0 2px var(--primary-color); }
.day > * { position: relative; }
.dn { font-size: var(--ha-font-size-s, 12px); font-weight: var(--ha-font-weight-medium, 500); color: var(--secondary-text-color); white-space: nowrap; }
.day.sel .dn { color: var(--primary-text-color); }
.dp { min-height: 12px; font-size: var(--ha-font-size-xs, 10px); font-weight: var(--ha-font-weight-medium, 500); line-height: 12px; color: var(--blue-color, #2196f3); }
.dh { font-size: var(--ha-font-size-m, 14px); font-weight: var(--ha-font-weight-medium, 500); font-variant-numeric: tabular-nums; }
.dl { font-size: var(--ha-font-size-s, 12px); color: var(--secondary-text-color); font-variant-numeric: tabular-nums; }
.track { position: relative; width: 6px; height: 52px; margin: 3px 0; border-radius: var(--ha-border-radius-pill, 9999px); }
.track::before { content: ""; position: absolute; top: 0; right: 0; bottom: 0; left: 0; border-radius: inherit; background: var(--disabled-color, #bdbdbd); opacity: 0.25; }
.fill { position: absolute; top: 0; right: 0; bottom: 0; left: 0; border-radius: inherit; }
.tdot { position: absolute; left: 50%; width: 10px; height: 10px; margin: 0 0 -5px -5px; box-sizing: border-box; border-radius: 50%; background: var(--primary-text-color); border: 2px solid var(--ha-card-background, var(--card-background-color, #fff)); }

/* Weather icon palette and CSS animations */
.wi { display: block; overflow: visible; }
.wi .plate { fill: var(--ha-card-background, var(--card-background-color, #fff)); }
.wi .cloud { color: var(--secondary-text-color); }
.wi .cloud .body { fill: currentColor; fill-opacity: 0.14; stroke: currentColor; stroke-width: 2.6; stroke-linejoin: round; }
.wi .cloud.back { opacity: 0.65; }
.wi .sun { color: var(--amber-color, #ffc107); }
.wi .sun .disc { fill: currentColor; fill-opacity: 0.3; stroke: currentColor; stroke-width: 2.6; }
.wi .sun .rays line { stroke: currentColor; stroke-width: 2.6; stroke-linecap: round; }
.wi .moon { color: var(--blue-grey-color, #607d8b); }
.wi .moon .body { fill: currentColor; fill-opacity: 0.22; stroke: currentColor; stroke-width: 2.6; stroke-linejoin: round; }
.wi .spark { fill: var(--amber-color, #ffc107); }
.wi .drop { stroke: var(--blue-color, #2196f3); stroke-width: 2.6; stroke-linecap: round; }
.wi .flake { fill: var(--light-blue-color, #03a9f4); }
.wi .hailstone { fill: var(--cyan-color, #00bcd4); fill-opacity: 0.35; stroke: var(--cyan-color, #00bcd4); stroke-width: 1.6; }
.wi .bolt { fill: var(--amber-color, #ffc107); stroke: var(--amber-color, #ffc107); stroke-width: 1; stroke-linejoin: round; }
.wi .fogl line { stroke: var(--secondary-text-color); stroke-width: 2.6; stroke-linecap: round; }
.wi .wind path { fill: none; stroke: var(--teal-color, #009688); stroke-width: 2.6; stroke-linecap: round; }
.wi .warn path, .wi .warn line { fill: none; stroke: var(--error-color, #db4437); stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
.wi .warn circle { fill: var(--error-color, #db4437); }
.wi.anim .rays { transform-box: fill-box; transform-origin: center; animation: cw-spin 30s linear infinite; }
.wi.anim .drop { animation: cw-fall 1.4s ease-in infinite; }
.wi.anim .flake { animation: cw-snow 2.6s ease-in-out infinite; }
.wi.anim .hailstone { animation: cw-hail 1.2s ease-in infinite; }
.wi.anim .bolt { animation: cw-bolt 3.2s linear infinite; }
.wi.anim .spark { transform-box: fill-box; transform-origin: center; animation: cw-twinkle 3s ease-in-out infinite; }
.wi.anim .fogl line { animation: cw-drift 4s ease-in-out infinite alternate; }
.wi.anim .wind path { stroke-dasharray: 60 12; animation: cw-wind 3s linear infinite; }
@keyframes cw-spin { to { transform: rotate(360deg); } }
@keyframes cw-fall { 0% { transform: translate(0, -3px); opacity: 0; } 25% { opacity: 1; } 100% { transform: translate(-2px, 5px); opacity: 0; } }
@keyframes cw-snow { 0% { transform: translate(0, -3px); opacity: 0; } 30% { opacity: 1; } 100% { transform: translate(2px, 5px); opacity: 0; } }
@keyframes cw-hail { 0% { transform: translateY(-4px); opacity: 0; } 30% { opacity: 1; } 70% { transform: translateY(3px); } 85% { transform: translateY(1px); } 100% { transform: translateY(3px); opacity: 0; } }
@keyframes cw-bolt { 0%, 7%, 13%, 100% { opacity: 1; } 9% { opacity: 0.25; } 15% { opacity: 0.5; } }
@keyframes cw-twinkle { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(0.6); opacity: 0.5; } }
@keyframes cw-drift { from { transform: translateX(-2px); } to { transform: translateX(3px); } }
@keyframes cw-wind { from { stroke-dashoffset: 72; } to { stroke-dashoffset: 0; } }

/* Clock scale presets, overridable via --cw-clock-scale in themes or card-mod */
.wrap { --_cs: var(--cw-clock-scale, 1); }
.wrap[data-clock-size="small"] { --_cs: var(--cw-clock-scale, 0.78); }
.wrap[data-clock-size="large"] { --_cs: var(--cw-clock-scale, 1.28); }
.wrap[data-clock-size="xlarge"] { --_cs: var(--cw-clock-scale, 1.56); }

/* Clock and date block shared by card and kiosk layouts */
.clock { display: flex; flex-direction: column; min-width: 0; }
.ctime { display: flex; align-items: baseline; font-weight: 200; line-height: 0.95; letter-spacing: -0.04em; font-variant-numeric: tabular-nums; white-space: nowrap; }
.cper { font-size: 0.26em; font-weight: var(--ha-font-weight-normal, 400); letter-spacing: 0; margin-left: 0.3em; }
.cday { font-weight: 200; line-height: 1.02; letter-spacing: -0.03em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }
.cdate { line-height: 1.3; opacity: 0.92; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

/* Stacked editorial clock style */
.cstack {
  display: inline-grid; grid-template-columns: auto auto; align-items: start;
  font-weight: 700; line-height: 0.84; letter-spacing: -0.05em; font-variant-numeric: tabular-nums;
}
.cs-h { grid-column: 1; grid-row: 1; }
.cs-m { grid-column: 1; grid-row: 2; opacity: 0.78; }
.cs-p { grid-column: 2; grid-row: 1; font-size: 0.22em; font-weight: 500; letter-spacing: 0.06em; line-height: 1; margin: 0.14em 0 0 0.24em; opacity: 0.88; }

/* Frosted glass split-flap clock style */
.cflip { display: inline-flex; align-items: center; gap: 0.16em; font-weight: 500; line-height: 1; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; perspective: 420px; }
.cf-tile {
  position: relative; display: inline-flex; align-items: center; justify-content: center;
  min-width: 1.56em; height: 1.44em; padding: 0 0.16em; box-sizing: border-box;
  border-radius: 0.16em; overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(0, 0, 0, 0.3);
  -webkit-backdrop-filter: blur(16px) saturate(1.3);
  backdrop-filter: blur(16px) saturate(1.3);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.2);
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
}
.cf-tile::before {
  content: ""; position: absolute; top: 0; right: 0; bottom: 50%; left: 0; pointer-events: none;
  background: linear-gradient(to bottom, rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0.02));
}
.cf-tile::after {
  content: ""; position: absolute; left: 0; right: 0; top: 50%; height: 2px; margin-top: -1px; pointer-events: none;
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0.45) 50%, rgba(255, 255, 255, 0.14) 50%);
}
.cf-val { position: relative; z-index: 1; }
.cf-per {
  position: absolute; top: 0.32em; left: 0.38em; z-index: 2;
  font-size: 0.2em; font-weight: 600; letter-spacing: 0.04em; line-height: 1; opacity: 0.88;
}
.cf-tile.tick { animation: cw-flip 300ms cubic-bezier(0.22, 1, 0.36, 1); }
@keyframes cw-flip { 0% { transform: rotateX(-24deg); opacity: 0.85; } 100% { transform: rotateX(0); opacity: 1; } }

/* Translucent Swiss glass analog dial style */
.canalog {
  width: var(--_dial, 96px); height: var(--_dial, 96px); flex: none;
  border-radius: 50%; box-sizing: border-box;
  border: 1px solid rgba(255, 255, 255, 0.22);
  background: rgba(0, 0, 0, 0.24);
  -webkit-backdrop-filter: blur(14px) saturate(1.3);
  backdrop-filter: blur(14px) saturate(1.3);
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.2);
}
.ad-svg { display: block; width: 100%; height: 100%; }
.ad-tick { stroke: currentColor; stroke-width: 2.8; stroke-linecap: round; opacity: 0.9; }
.ad-tick.top { stroke-width: 3.4; opacity: 1; }
.ad-dot { fill: currentColor; opacity: 0.62; }
.ad-hand { stroke: currentColor; stroke-linecap: round; filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.35)); }
.ad-hand.ah { stroke-width: 4.4; }
.ad-hand.am { stroke-width: 2.6; opacity: 0.96; }
.ad-hub { fill: currentColor; }
.ad-pin { fill: var(--amber-color, #ffc107); }

/* Card layout with clock enabled */
.wrap.has-clock:not(.kiosk) .scrim {
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0.26), rgba(0, 0, 0, 0) 52%), radial-gradient(130% 100% at 0% 0%, rgba(0, 0, 0, 0.22), rgba(0, 0, 0, 0) 62%);
}
.wrap.has-clock:not(.kiosk) .overlay {
  display: grid; grid-template-columns: minmax(0, 1fr) auto; grid-template-rows: auto 1fr;
  column-gap: var(--ha-space-3, 12px); row-gap: var(--ha-space-1, 4px);
}
.wrap.has-clock:not(.kiosk) .top { grid-column: 1; grid-row: 1; }
.wrap.has-clock.scrubbing:not(.kiosk) .top { grid-column: 1 / -1; }
/* --_oh is the height the clock faces are sized against. */
.wrap.has-clock:not(.kiosk) .clock { --_oh: var(--cw-overlay-h, 140px); grid-column: 2; grid-row: 1; align-self: start; align-items: flex-end; text-align: end; text-shadow: 0 1px 3px rgba(0, 0, 0, 0.34), 0 0 18px rgba(0, 0, 0, 0.26); }
.wrap.veil .overlay, .wrap.veil.has-clock:not(.kiosk) .clock { text-shadow: 0 1px 3px rgba(0, 0, 0, 0.45), 0 0 26px rgba(0, 0, 0, 0.32); }
.wrap.has-clock:not(.kiosk) .ctime {
  font-size: min(calc(32px * var(--_cs)), var(--_tcap, calc(var(--_oh) * 0.38)));
  font-size: min(calc(clamp(24px, 7.5cqw, 36px) * var(--_cs)), var(--_tcap, calc(var(--_oh) * 0.38)));
  font-weight: var(--ha-font-weight-light, 300); letter-spacing: -0.03em;
}
.wrap.has-clock:not(.kiosk) .cper { font-size: 0.38em; margin-left: 0.24em; opacity: 0.9; }
.wrap.has-clock:not(.kiosk) .cstack {
  justify-items: end;
  font-size: min(calc(24px * var(--_cs)), var(--_scap, calc(var(--_oh) * 0.22)));
  font-size: min(calc(clamp(19px, 6cqw, 25px) * var(--_cs)), var(--_scap, calc(var(--_oh) * 0.22)));
}
.wrap.has-clock:not(.kiosk) .cflip {
  font-size: min(calc(22px * var(--_cs)), var(--_fcap, calc(var(--_oh) * 0.27)));
  font-size: min(calc(clamp(17px, 5.2cqw, 25px) * var(--_cs)), var(--_fcap, calc(var(--_oh) * 0.27)));
}
.wrap.has-clock:not(.kiosk) .canalog { --_dial: min(calc(46px * var(--_cs)), var(--_dcap, calc(var(--_oh) * 0.44))); }
.wrap.has-clock:not(.kiosk) .cdate {
  font-size: calc(12px * var(--cw-date-scale, 1));
  line-height: 1.25; margin-top: 3px; opacity: 0.9;
}
.wrap.has-clock:not(.kiosk)[data-clock-style="flip"] .cdate,
.wrap.has-clock:not(.kiosk)[data-clock-style="analog"] .cdate { margin-top: 5px; }
.wrap.has-clock:not(.kiosk) .main { grid-column: 1 / -1; grid-row: 2; align-self: start; margin-top: 2px; }
@container (min-width: 380px) {
  .wrap.has-clock:not(.kiosk):not(.scrubbing)[data-clock-style="stack"] .main,
  .wrap.has-clock:not(.kiosk):not(.scrubbing)[data-clock-style="analog"] .main { grid-column: 1; align-self: end; margin-top: 0; }
  .wrap.has-clock:not(.kiosk)[data-clock-style="stack"] .clock,
  .wrap.has-clock:not(.kiosk)[data-clock-style="analog"] .clock { grid-row: 1 / -1; align-self: end; }
  .wrap.has-clock:not(.kiosk)[data-clock-style="analog"] .clock { align-items: center; text-align: center; }
  .wrap.has-clock:not(.kiosk) .cstack {
    font-size: min(calc(clamp(30px, 8.8cqw, 42px) * var(--_cs)), var(--_scap, calc((var(--_oh) - 22px) * 0.52)));
  }
  .wrap.has-clock:not(.kiosk) .canalog { --_dial: min(calc(76px * var(--_cs)), 24cqw, var(--_dcap, calc(var(--_oh) - 24px))); }
}
@container (min-width: 520px) {
  .wrap.has-clock:not(.kiosk):not(.scrubbing) .main { grid-column: 1; align-self: end; margin-top: 0; }
  .wrap.has-clock:not(.kiosk) .clock { grid-row: 1 / -1; align-self: end; }
  .wrap.has-clock:not(.kiosk) .ctime {
    font-size: min(calc(clamp(32px, 7.5cqw, 46px) * var(--_cs)), var(--_tcap, calc(var(--_oh) * 0.62)));
  }
  .wrap.has-clock:not(.kiosk) .cstack {
    font-size: min(calc(clamp(36px, 7.6cqw, 48px) * var(--_cs)), var(--_scap, calc((var(--_oh) - 24px) * 0.54)));
  }
  .wrap.has-clock:not(.kiosk) .cflip {
    font-size: min(calc(clamp(24px, 5.8cqw, 36px) * var(--_cs)), var(--_fcap, calc(var(--_oh) * 0.42)));
  }
  .wrap.has-clock:not(.kiosk) .canalog { --_dial: min(calc(86px * var(--_cs)), 24cqw, var(--_dcap, calc(var(--_oh) - 24px))); }
  .wrap.has-clock:not(.kiosk) .cdate {
    font-size: calc(13px * var(--cw-date-scale, 1));
    margin-top: 4px;
  }
  .wrap.has-clock:not(.kiosk)[data-clock-style="flip"] .cdate,
  .wrap.has-clock:not(.kiosk)[data-clock-style="analog"] .cdate { margin-top: 6px; }
}
/* swap_clock: the clock sits under the title on the start side, as on the wall panel, and the
   weather block takes the other side at every width, scrubbing included. With the title above
   it, the clock is sized against the overlay less the title's 36px and the row gap. The clock
   has that whole row to itself, so each face is capped by its own height in em once 26px are
   kept for the date, instead of by the shares the shared rows above use, and clock_size can
   take it as large as the row allows. The .overlay step outranks the container query rules above. */
.wrap.swap.has-clock:not(.kiosk) .overlay { grid-template-columns: auto minmax(0, 1fr); }
.wrap.swap.has-clock:not(.kiosk) .overlay > .top { grid-column: 1 / -1; grid-row: 1; }
.wrap.swap.has-clock:not(.kiosk) .overlay > .clock {
  --_oh: calc(var(--cw-overlay-h, 140px) - 40px);
  --_tcap: calc((var(--_oh) - 26px) / 0.95);
  --_scap: calc((var(--_oh) - 26px) / 1.68);
  --_fcap: calc((var(--_oh) - 26px) / 1.44);
  --_dcap: calc(var(--_oh) - 26px);
  grid-column: 1; grid-row: 2; align-self: end; align-items: flex-start; text-align: start;
}
.wrap.swap.has-clock:not(.kiosk) .overlay > .main { grid-column: 2; grid-row: 2; align-self: end; justify-content: flex-end; margin-top: 0; }
.wrap.swap.has-clock:not(.kiosk) .cstack { justify-items: start; }

/* Wall panel layout (kiosk) */
/* Wrapper elements are transparent to layout in standard card mode. */
.deck, .panel { display: contents; }
.wrap.kiosk {
  --cw-pad: clamp(16px, 3.2vw, 44px);
  position: relative; height: 100%;
  min-height: var(--cw-kiosk-height, calc(100vh - var(--header-height, 56px)));
}
.kiosk .hero { position: absolute; top: 0; right: 0; bottom: 0; left: 0; height: auto; }
.kiosk .scrim { background: linear-gradient(to bottom, rgba(0, 0, 0, 0.26), rgba(0, 0, 0, 0) 45%), radial-gradient(110% 80% at 0% 0%, rgba(0, 0, 0, 0.16), rgba(0, 0, 0, 0) 60%); }
.kiosk .overlay {
  padding: var(--cw-pad) var(--cw-pad) calc(var(--cw-ground) + var(--cw-pad) * 0.6);
  display: grid; grid-template-columns: minmax(0, 1fr) auto; grid-template-rows: auto 1fr; column-gap: var(--cw-pad);
}
.kiosk .top { grid-column: 1 / -1; }
.kiosk .place { font-size: clamp(16px, 1.9vw, 26px); font-size: clamp(16px, 1.9cqw, 26px); }
.kiosk .when { font-size: clamp(12px, 1.3vw, 18px); font-size: clamp(12px, 1.3cqw, 18px); line-height: 1.4; }
.kiosk .now-btn { height: 40px; padding: 0 16px 0 12px; font-size: var(--ha-font-size-m, 14px); }
.kiosk .now-btn .mi { width: 20px; height: 20px; }
.kiosk .clock { grid-column: 1; align-self: end; align-items: flex-start; }
.kiosk .ctime {
  font-size: min(clamp(calc(52px * var(--_cs)), calc(12vw * var(--_cs)), calc(180px * var(--_cs))), calc(var(--cw-sky-free, 420px) * 0.58));
  font-size: min(clamp(calc(52px * var(--_cs)), calc(12cqw * var(--_cs)), calc(180px * var(--_cs))), calc(var(--cw-sky-free, 420px) * 0.58));
}
.kiosk .cday {
  font-size: min(clamp(44px, 7.2vw, 112px), calc(var(--cw-sky-free, 420px) * 0.44));
  font-size: min(clamp(44px, 7.2cqw, 112px), calc(var(--cw-sky-free, 420px) * 0.44));
}
.kiosk .cstack {
  font-size: min(clamp(calc(38px * var(--_cs)), calc(8.4vw * var(--_cs)), calc(122px * var(--_cs))), calc(var(--cw-sky-free, 420px) * 0.34));
  font-size: min(clamp(calc(38px * var(--_cs)), calc(8.4cqw * var(--_cs)), calc(122px * var(--_cs))), calc(var(--cw-sky-free, 420px) * 0.34));
}
.kiosk .cflip {
  font-size: min(clamp(calc(38px * var(--_cs)), calc(8.8vw * var(--_cs)), calc(128px * var(--_cs))), calc(var(--cw-sky-free, 420px) * 0.38));
  font-size: min(clamp(calc(38px * var(--_cs)), calc(8.8cqw * var(--_cs)), calc(128px * var(--_cs))), calc(var(--cw-sky-free, 420px) * 0.38));
}
.kiosk .canalog {
  --_dial: min(clamp(calc(84px * var(--_cs)), calc(15vw * var(--_cs)), calc(200px * var(--_cs))), calc(var(--cw-sky-free, 420px) * 0.68));
}
.kiosk .cdate {
  font-size: min(calc(clamp(15px, 2.3vw, 32px) * var(--cw-date-scale, 1)), max(12px, calc(var(--cw-sky-free, 420px) * 0.2)));
  font-size: min(calc(clamp(15px, 2.3cqw, 32px) * var(--cw-date-scale, 1)), max(12px, calc(var(--cw-sky-free, 420px) * 0.2)));
  margin-top: 0.35em;
}
.kiosk[data-clock-style="flip"] .cdate,
.kiosk[data-clock-style="analog"] .cdate { margin-top: 0.55em; }
.kiosk .main { grid-column: 2; align-self: end; justify-content: flex-end; gap: clamp(12px, 1.6vw, 24px); gap: clamp(12px, 1.6cqw, 24px); }
.kiosk .temp { font-size: clamp(64px, 9.5vw, 144px); font-size: clamp(64px, 9.5cqw, 144px); }
.kiosk .cond { font-size: clamp(18px, 2.4vw, 34px); font-size: clamp(18px, 2.4cqw, 34px); }
.kiosk .hilo { font-size: clamp(13px, 1.5vw, 20px); font-size: clamp(13px, 1.5cqw, 20px); line-height: 1.4; }
/* The date, the temperature digits and the highs and lows sit on one baseline, rather than on
   the bottoms of their boxes, where the large digits leave their descender room. The .tv rule
   makes the digits, not the degree sign, give .temp its baseline. Browsers without last
   baseline alignment keep the end and center alignment above. */
.kiosk .clock, .kiosk .main { align-self: last baseline; }
.kiosk .main { align-items: last baseline; }
.kiosk .tv { align-self: last baseline; }
.kiosk .deck { position: absolute; left: var(--cw-pad); right: var(--cw-pad); bottom: var(--cw-pad); z-index: 2; display: flex; flex-direction: column; gap: 12px; }
.kiosk .metrics { margin: 0; height: auto; padding: 0; }
.kiosk .chip { height: 44px; padding: 0 16px 0 12px; }
.kiosk .chip .mi { width: 20px; height: 20px; }
.kiosk .cl { font-size: var(--ha-font-size-s, 12px); line-height: 12px; }
.kiosk .cv { font-size: var(--ha-font-size-m, 14px); }
/* Translucent forecast deck inheriting the active Home Assistant card surface color. */
.kiosk .panel {
  display: block; overflow: hidden; padding: var(--ha-space-2, 8px) var(--ha-space-2, 8px) 0;
  --cw-panel-radius: var(--ha-border-radius-4xl, 28px);
  --cw-day-inset: var(--ha-space-4, 16px);
  border-radius: var(--cw-panel-radius);
  background: var(--ha-card-background, var(--card-background-color, #fff));
  background: color-mix(in srgb, var(--ha-card-background, var(--card-background-color, #fff)) 86%, transparent);
  -webkit-backdrop-filter: blur(24px) saturate(1.3);
  backdrop-filter: blur(24px) saturate(1.3);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.18);
}
/* Equal outer inset and concentric day-tile radius (panel radius minus inset, accounting for the panel's 8px padding). */
.kiosk .daily { padding: var(--ha-space-1, 4px) calc(var(--cw-day-inset) - var(--ha-space-2, 8px)) var(--cw-day-inset); }
.kiosk .hourly[hidden] + .daily, .kiosk.split .daily { padding-top: calc(var(--cw-day-inset) - var(--ha-space-2, 8px)); }
.kiosk .day { border-radius: calc(var(--cw-panel-radius) - var(--cw-day-inset)); }
@container (max-width: 640px) {
  .kiosk:not(.tall) .overlay { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto 1fr auto; }
  .kiosk:not(.tall) .main { grid-column: 1; justify-content: flex-start; margin-top: var(--ha-space-3, 12px); }
  .kiosk:not(.tall) .ctime { font-size: min(clamp(calc(52px * var(--_cs)), calc(12cqw * var(--_cs)), calc(180px * var(--_cs))), calc(var(--cw-sky-free, 420px) * 0.45)); }
  .kiosk:not(.tall) .cstack { font-size: min(clamp(calc(36px * var(--_cs)), calc(10cqw * var(--_cs)), calc(96px * var(--_cs))), calc(var(--cw-sky-free, 420px) * 0.24)); }
  .kiosk:not(.tall) .cflip { font-size: min(clamp(calc(34px * var(--_cs)), calc(10cqw * var(--_cs)), calc(96px * var(--_cs))), calc(var(--cw-sky-free, 420px) * 0.28)); }
  .kiosk:not(.tall) .canalog { --_dial: min(clamp(calc(76px * var(--_cs)), calc(22cqw * var(--_cs)), calc(150px * var(--_cs))), calc(var(--cw-sky-free, 420px) * 0.42)); }
}
@container (max-width: 780px) {
  .kiosk:not(.tall)[data-clock-size="large"]:not([data-clock-style="stack"]):not([data-clock-style="analog"]):not([data-weather-pos="top"]) .overlay { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto 1fr auto; }
  .kiosk:not(.tall)[data-clock-size="large"]:not([data-clock-style="stack"]):not([data-clock-style="analog"]):not([data-weather-pos="top"]) .main { grid-column: 1; justify-content: flex-start; margin-top: var(--ha-space-3, 12px); }
  .kiosk:not(.tall)[data-clock-size="large"]:not([data-clock-style="stack"]):not([data-clock-style="analog"]) .ctime { font-size: min(clamp(calc(52px * var(--_cs)), calc(12cqw * var(--_cs)), calc(180px * var(--_cs))), calc(var(--cw-sky-free, 420px) * 0.45)); }
  .kiosk:not(.tall)[data-clock-size="large"]:not([data-clock-style="stack"]):not([data-clock-style="analog"]) .cflip { font-size: min(clamp(calc(36px * var(--_cs)), calc(8.8cqw * var(--_cs)), calc(116px * var(--_cs))), calc(var(--cw-sky-free, 420px) * 0.28)); }
}
@container (max-width: 980px) {
  .kiosk:not(.tall)[data-clock-size="xlarge"]:not([data-clock-style="stack"]):not([data-clock-style="analog"]):not([data-weather-pos="top"]) .overlay { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto 1fr auto; }
  .kiosk:not(.tall)[data-clock-size="xlarge"]:not([data-clock-style="stack"]):not([data-clock-style="analog"]):not([data-weather-pos="top"]) .main { grid-column: 1; justify-content: flex-start; margin-top: var(--ha-space-3, 12px); }
  .kiosk:not(.tall)[data-clock-size="xlarge"]:not([data-clock-style="stack"]):not([data-clock-style="analog"]) .ctime { font-size: min(clamp(calc(52px * var(--_cs)), calc(12cqw * var(--_cs)), calc(180px * var(--_cs))), calc(var(--cw-sky-free, 420px) * 0.45)); }
  .kiosk:not(.tall)[data-clock-size="xlarge"]:not([data-clock-style="stack"]):not([data-clock-style="analog"]) .cflip { font-size: min(clamp(calc(36px * var(--_cs)), calc(8.8cqw * var(--_cs)), calc(116px * var(--_cs))), calc(var(--cw-sky-free, 420px) * 0.28)); }
}
/* Portrait wall panels stack the clock at the top and anchor weather details near the horizon. */
.kiosk.tall .overlay { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto auto 1fr auto; }
.kiosk.tall .clock { grid-column: 1; grid-row: 2; align-self: start; margin-top: clamp(16px, 5vw, 56px); margin-top: clamp(16px, 5cqw, 56px); }
.kiosk.tall .ctime {
  font-size: min(calc(clamp(60px, 22vw, 210px) * (0.4 + 0.6 * var(--_cs))), 29vw, calc(var(--cw-sky-free, 420px) * 0.46));
  font-size: min(calc(clamp(60px, 22cqw, 210px) * (0.4 + 0.6 * var(--_cs))), 29cqw, calc(var(--cw-sky-free, 420px) * 0.46));
}
.kiosk.tall .cday {
  font-size: min(clamp(40px, 13vw, 116px), calc(var(--cw-sky-free, 420px) * 0.38));
  font-size: min(clamp(40px, 13cqw, 116px), calc(var(--cw-sky-free, 420px) * 0.38));
}
.kiosk.tall .cstack {
  font-size: min(calc(clamp(48px, 18vw, 160px) * (0.5 + 0.5 * var(--_cs))), 28vw, calc(var(--cw-sky-free, 420px) * 0.32));
  font-size: min(calc(clamp(48px, 18cqw, 160px) * (0.5 + 0.5 * var(--_cs))), 28cqw, calc(var(--cw-sky-free, 420px) * 0.32));
}
.kiosk.tall .cflip {
  font-size: min(calc(clamp(44px, 16vw, 148px) * (0.45 + 0.55 * var(--_cs))), 23vw, calc(var(--cw-sky-free, 420px) * 0.34));
  font-size: min(calc(clamp(44px, 16cqw, 148px) * (0.45 + 0.55 * var(--_cs))), 23cqw, calc(var(--cw-sky-free, 420px) * 0.34));
}
.kiosk.tall .canalog {
  --_dial: min(calc(clamp(108px, 34vw, 240px) * (0.55 + 0.45 * var(--_cs))), 52vw, calc(var(--cw-sky-free, 420px) * 0.52));
}
.kiosk.tall .cper { font-size: 0.24em; margin-left: 0.25em; }
.kiosk.tall .cdate {
  font-size: min(calc(clamp(15px, 4vw, 34px) * var(--cw-date-scale, 1)), max(12px, calc(var(--cw-sky-free, 420px) * 0.2)));
  font-size: min(calc(clamp(15px, 4cqw, 34px) * var(--cw-date-scale, 1)), max(12px, calc(var(--cw-sky-free, 420px) * 0.2)));
}
.kiosk.tall .main { grid-column: 1; grid-row: 4; justify-content: flex-start; margin-top: 0; }
.kiosk.tall .temp { font-size: clamp(56px, 13vw, 132px); font-size: clamp(56px, 13cqw, 132px); }
.kiosk.tall .cond { font-size: clamp(18px, 3.8vw, 32px); font-size: clamp(18px, 3.8cqw, 32px); }
.kiosk.tall .hilo { font-size: clamp(13px, 2.4vw, 20px); font-size: clamp(13px, 2.4cqw, 20px); }
/* Upgrade kiosk custom properties from vw to cqw where container query units are supported (Chrome 105+). */
@supports (width: 1cqw) {
  .wrap.kiosk { --cw-pad: clamp(16px, 3.2cqw, 44px); }
  .kiosk .canalog {
    --_dial: min(clamp(calc(84px * var(--_cs)), calc(15cqw * var(--_cs)), calc(200px * var(--_cs))), calc(var(--cw-sky-free, 420px) * 0.68));
  }
  .kiosk.tall .canalog {
    --_dial: min(calc(clamp(108px, 34cqw, 240px) * (0.55 + 0.45 * var(--_cs))), 52cqw, calc(var(--cw-sky-free, 420px) * 0.52));
  }
}
/* Wide wall panels place hourly and daily sections side by side to preserve vertical sky area. */
.kiosk.split .panel { display: flex; align-items: center; }
.kiosk.split .hourly { flex: 1.4 1 0; min-width: 0; }
.kiosk.split .day { flex-basis: 48px; }
.kiosk.split .daily { flex: 1 1 0; min-width: 0; align-self: stretch; align-items: center; border-left: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12)); }
/* Hide the daily strip when vertical space is too constrained for both forecast rows. */
.kiosk.compact .daily { display: none !important; }
/* weather_position: top puts the weather block in the top corner, opposite the place name,
   and leaves the rest of the sky to the clock. Narrow panels stack the temperature above the
   condition so the corner stays compact. */
.kiosk[data-weather-pos="top"] .overlay { grid-template-columns: minmax(0, 1fr) auto; grid-template-rows: auto 1fr; }
.kiosk[data-weather-pos="top"] .top { grid-column: 1; grid-row: 1; }
.kiosk[data-weather-pos="top"] .main { grid-column: 2; grid-row: 1; align-self: start; justify-content: flex-end; margin-top: 0; }
.kiosk[data-weather-pos="top"] .clock { grid-column: 1 / -1; grid-row: 2; align-self: end; }
.kiosk.tall[data-weather-pos="top"] .clock { align-self: start; }
@container (max-width: 640px) {
  .kiosk[data-weather-pos="top"] .main { flex-direction: column; align-items: flex-end; gap: 2px; }
  .kiosk[data-weather-pos="top"] .desc { align-items: flex-end; text-align: end; }
}
/* Extra entities sit in the top corner opposite the place name (kiosk layout with
   weather_position: bottom). They scroll when they run out of width. */
.extras {
  display: flex; gap: var(--ha-space-2, 8px); min-width: 0; max-width: 100%; min-height: 44px; margin-inline-start: auto;
  overflow-x: auto; scrollbar-width: none; pointer-events: auto; text-shadow: none;
}
.extras::-webkit-scrollbar { display: none; }
.extras .chip { max-width: 220px; }
.extras .chip.off { opacity: 0.6; }
.extras .ct { min-width: 0; }
.extras .cl, .extras .cv { overflow: hidden; text-overflow: ellipsis; }
.extras ha-state-icon { --mdc-icon-size: 20px; flex: none; width: 20px; height: 20px; }
.extras ha-state-icon:not(:defined) { display: none; }
.has-extras .titles { flex: none; max-width: 40%; }
@container (max-width: 640px) {
  .has-extras .top { flex-wrap: wrap; }
  .has-extras .top .extras { order: 1; flex: 1 0 100%; }
  .has-extras .titles { max-width: 60%; }
}

/* Alert banner and responsive container overrides */
.alert { position: relative; margin: var(--ha-space-4, 16px); padding: var(--ha-space-3, 12px); border-radius: var(--ha-border-radius-lg, 12px); overflow: hidden; --alert-color: var(--warning-color, #ffa600); }
.alert::before { content: ""; position: absolute; top: 0; right: 0; bottom: 0; left: 0; background: var(--alert-color); opacity: 0.12; }
.alert span { position: relative; }
.wrap.missing .hero, .wrap.missing .metrics, .wrap.missing .hourly, .wrap.missing .daily { display: none !important; }

@container (max-width: 420px) {
  .metrics { gap: 6px; padding: 0 var(--ha-space-3, 12px); }
  .chip { gap: 6px; padding: 0 10px 0 8px; }
  /* Visually hidden on narrow cards while remaining accessible to screen readers. */
  .metrics .chip .cl { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
}
@container (max-width: 340px) {
  .temp { font-size: 52px; }
  .overlay { padding-left: var(--ha-space-3, 12px); padding-right: var(--ha-space-3, 12px); }
  .cond { font-size: var(--ha-font-size-m, 14px); }
}
@container (min-width: 560px) {
  .temp { font-size: 76px; }
  .cond { font-size: var(--ha-font-size-xl, 20px); }
  .day { flex-basis: 56px; }
  .track { height: 60px; }
}
/* Right-to-left languages. The layout mirrors with the page direction; numbers, clocks and the
   hourly graph's time axis stay left-to-right, and asymmetric physical details are mirrored. */
.temp, .ctime, .cstack, .cflip, .graph { direction: ltr; }
.wrap.rtl .scrim { background: radial-gradient(130% 100% at 100% 0%, rgba(0, 0, 0, 0.28), rgba(0, 0, 0, 0) 62%); }
.wrap.rtl.kiosk .scrim { background: linear-gradient(to bottom, rgba(0, 0, 0, 0.26), rgba(0, 0, 0, 0) 45%), radial-gradient(110% 80% at 100% 0%, rgba(0, 0, 0, 0.16), rgba(0, 0, 0, 0) 60%); }
.wrap.rtl.has-clock:not(.kiosk) .scrim {
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0.26), rgba(0, 0, 0, 0) 52%), radial-gradient(130% 100% at 100% 0%, rgba(0, 0, 0, 0.22), rgba(0, 0, 0, 0) 62%);
}
.wrap.rtl .more-l { --fl: 36px; }
.wrap.rtl .more-r { --fr: 20px; }
.wrap.rtl .now-btn { padding: 0 9px 0 12px; }
.wrap.rtl.kiosk .now-btn { padding: 0 12px 0 16px; }
.wrap.rtl .chip { padding: 0 10px 0 12px; }
.wrap.rtl.kiosk .chip { padding: 0 12px 0 16px; }
.wrap.rtl.kiosk.split .daily { border-left: 0; border-right: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12)); }
/* The divider separates the days from the graph, so it goes when the graph is hidden. */
.kiosk.split .hourly[hidden] + .daily { border-left: 0; border-right: 0; }
@container (max-width: 420px) {
  .wrap.rtl .chip { padding: 0 8px 0 10px; }
}
.wrap.still .wi.anim * { animation: none !important; }
@media (prefers-reduced-motion: reduce) {
  .wi.anim *, .cf-tile.tick { animation: none !important; }
  .arrow, .scrim::after { transition: none; }
}
`;

function analogDialSvg() {
  const ticks = [];
  for (let i = 0; i < 12; i++) {
    const a = (i * 30 * Math.PI) / 180;
    const s = Math.sin(a);
    const c = -Math.cos(a);
    if (i % 3 === 0) {
      const r1 = i === 0 ? 41.5 : 43;
      const r2 = 52;
      ticks.push(
        `<line class="ad-tick${i === 0 ? " top" : ""}" x1="${(60 + r1 * s).toFixed(2)}" y1="${(60 + r1 * c).toFixed(2)}" x2="${(60 + r2 * s).toFixed(2)}" y2="${(60 + r2 * c).toFixed(2)}"/>`
      );
    } else {
      const r = 47.5;
      ticks.push(`<circle class="ad-dot" cx="${(60 + r * s).toFixed(2)}" cy="${(60 + r * c).toFixed(2)}" r="1.7"/>`);
    }
  }
  return `<svg class="ad-svg" viewBox="0 0 120 120" aria-hidden="true">${ticks.join("")}<line class="ad-hand ah" x1="60" y1="67" x2="60" y2="28"/><line class="ad-hand am" x1="60" y1="70" x2="60" y2="15"/><circle class="ad-hub" cx="60" cy="60" r="3.6"/><circle class="ad-pin" cx="60" cy="60" r="1.7"/></svg>`;
}

const TEMPLATE = `
<ha-card>
  <div class="wrap">
    <div class="hero canvas-off" role="button" tabindex="0">
      <canvas aria-hidden="true"></canvas>
      <div class="scrim"></div>
      <div class="overlay">
        <div class="top">
          <div class="titles"><div class="place"></div><div class="when"></div></div>
          <div class="extras" role="group" hidden></div>
          <button class="now-btn" type="button" hidden>${'<svg class="mi" viewBox="0 0 24 24" aria-hidden="true">' + METRIC_ICONS.now + "</svg>"}<span class="now-label"></span></button>
        </div>
        <div class="clock" hidden>
          <div class="ctime"><span class="cnum"></span><span class="cper"></span></div>
          <div class="cstack" hidden><span class="cs-h"></span><span class="cs-m"></span><span class="cs-p"></span></div>
          <div class="cflip" hidden><span class="cf-tile cf-h"><span class="cf-val"></span><span class="cf-per"></span></span><span class="cf-tile cf-m"><span class="cf-val"></span></span></div>
          <div class="canalog" hidden>${analogDialSvg()}</div>
          <div class="cday" hidden></div>
          <div class="cdate"></div>
        </div>
        <div class="main">
          <div class="temp"><span class="tv"></span><span class="deg">°</span></div>
          <div class="desc"><div class="cond"></div><div class="hilo"></div></div>
        </div>
      </div>
    </div>
    <div class="deck">
      <div class="metrics"></div>
      <div class="panel">
        <div class="hourly">
          <div class="graph" tabindex="0" role="slider" aria-valuemin="0" aria-valuemax="100"></div>
          <div class="graph-empty" hidden></div>
        </div>
        <div class="daily" role="group"></div>
      </div>
    </div>
    <div class="alert" hidden><span></span></div>
  </div>
</ha-card>
`;

const SCENERY = { none: 0, mountains: 1, hills: 2 };
const IDLE_RESET_MS = 45000;
// Travel in px after which a finger on the graph is scrubbing rather than tapping or scrolling.
const SCRUB_SLOP = 6;

// Pauses before a refused forecast request is repeated; the last one repeats. Errors that a
// later request cannot fix are left alone.
const FORECAST_RETRY_MS = [2000, 5000, 15000, 30000, 60000];
const FORECAST_FINAL_ERRORS = new Set(["forecast_not_supported", "unknown_command", "unauthorized"]);

// Tiers quality "auto" moves through, lightest first. After a step down a richer tier is tried
// again after a minute; each failed attempt makes the next pause four times longer, up to an hour.
const AUTO_TIERS = ["lite", "low", "medium"];
const STEP_UP_MS = 60000;
const STEP_UP_MAX_MS = 3600000;

// Maps metric chip keys to their corresponding `config.sensors` override key.
const SENSOR_FOR_METRIC = {
  feels_like: "feels_like",
  dew_point: "dew_point",
  wind: "wind_speed",
  wind_gust: "wind_gust",
  humidity: "humidity",
  cloud_coverage: "cloud_coverage",
  precipitation: "precipitation",
  uv_index: "uv_index",
  pressure: "pressure",
  visibility: "visibility",
};

// Shared LRU pool of cards currently holding a live WebGL context. Keeps total active
// contexts safely below mobile browser limits (8 on Chrome Android, 16 on desktop).
const ACTIVE_GL = new Set();

// Connection-scoped forecast cache so view switches and editor previews render complete on frame 1.
const FORECAST_CACHE = new WeakMap();
const FORECAST_CACHE_TTL = 15 * 60000;

function maxGlContexts() {
  const ua = typeof navigator !== "undefined" ? navigator.userAgent || "" : "";
  const coarse = typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse)").matches;
  const mobile = /Android|iPhone|iPad|iPod|Mobile/i.test(ua) || coarse;
  if (!mobile) return 12;
  const minDim = typeof screen !== "undefined" ? Math.min(screen.width || 0, screen.height || 0) : 0;
  return minDim >= 700 ? 6 : 4;
}

function normalizeForecast(list) {
  if (!Array.isArray(list)) return [];
  return list
    .map((f) => ({
      t: Date.parse(f.datetime),
      temp: num(f.temperature),
      low: num(f.templow),
      cond: f.condition,
      precip: num(f.precipitation),
      prob: num(f.precipitation_probability),
      wind: num(f.wind_speed),
      gust: num(f.wind_gust_speed),
      bearing: bearingDeg(f.wind_bearing),
      humidity: num(f.humidity),
      uv: num(f.uv_index),
      cloud: num(f.cloud_coverage),
      apparent: num(f.apparent_temperature),
      dew: num(f.dew_point),
      pressure: num(f.pressure),
      isDay: f.is_daytime,
    }))
    .filter((f) => Number.isFinite(f.t))
    .sort((a, b) => a.t - b.t);
}

const CONDITION_RANK = ["sunny", "clear-night", "windy", "partlycloudy", "windy-variant", "cloudy", "fog", "rainy", "snowy-rainy", "snowy", "pouring", "hail", "lightning", "lightning-rainy", "exceptional"];

class CieloWeatherCard extends HTMLElement {
  static getConfigElement() {
    return document.createElement(EDITOR_TYPE);
  }

  static getStubConfig(hass) {
    const id = Object.keys(hass?.states || {}).find((e) => e.startsWith("weather."));
    return { entity: id || "" };
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._uid = Math.random().toString(36).slice(2, 8);
    this._forecast = { hourly: null, daily: null, twice_daily: null };
    this._dataVersion = 0;
    this._unsubs = [];
    this._subToken = 0;
    this._subKey = null;
    this._sel = null;
    this._hover = null;
    this._dayKey = null;
    this._time = Math.random() * 500;
    this._wind = [Math.random() * 200, Math.random() * 200];
    this._par = [0, 0];
    this._parTarget = [0, 0];
    this._flash = { v: 0, t: 99, az: 0, bolt: 0, seed: 0, next: 2.5, hasBolt: false };
    this._view = { w: 0, h: 0, hfov: 2, hMin: -0.4, hMax: 0.7, front: -0.1 };
    this._ground = 52;
    this._perf = { ema: 0, slowFor: 0 };
    this._extras = [];
    this._onVisibility = () => {
      // Timers pause while a device sleeps, so refresh the clock and "now" as soon as it wakes.
      if (!document.hidden && this._connected) {
        this._updateAll();
        this._scheduleMinute();
      }
      this._startLoop();
    };
    this._tick = this._tick.bind(this);
  }

  // Home Assistant Lovelace card API

  setConfig(config) {
    if (!config || typeof config !== "object") throw new Error("Invalid card configuration.");
    if (config.entity && !String(config.entity).startsWith("weather.")) {
      throw new Error("Cielo Weather Card requires an entity in the weather domain.");
    }
    const prevEntity = this._config?.entity;
    const merged = { ...DEFAULTS, ...config };
    const newQuality = this._config && this._config.quality !== merged.quality;
    merged.show_clock = config.show_clock !== undefined ? Boolean(config.show_clock) : merged.layout === "kiosk";
    merged.clock_style = CLOCK_STYLES.includes(merged.clock_style) ? merged.clock_style : DEFAULTS.clock_style;
    merged.clock_size = CLOCK_SIZES.includes(merged.clock_size) ? merged.clock_size : DEFAULTS.clock_size;
    merged.weather_position = WEATHER_POSITIONS.includes(merged.weather_position) ? merged.weather_position : DEFAULTS.weather_position;
    merged.language = normalizeLanguage(merged.language);
    merged.time_format = TIME_FORMATS.includes(merged.time_format) ? merged.time_format : DEFAULTS.time_format;
    if (!Array.isArray(merged.metrics)) merged.metrics = DEFAULTS.metrics.slice();
    const sensors = {};
    if (config.sensors && typeof config.sensors === "object") {
      for (const k of SENSOR_KEYS) {
        const v = config.sensors[k];
        if (typeof v === "string" && v.trim()) sensors[k] = v.trim();
      }
    }
    merged.sensors = sensors;
    this._sensorIds = Object.values(sensors);
    this._extras = merged.layout === "kiosk" && merged.weather_position !== "top" ? normalizeExtras(merged.extra_entities) : [];
    merged.tap_action =
      config.tap_action && typeof config.tap_action === "object" && typeof config.tap_action.action === "string" && config.tap_action.action.trim()
        ? { ...config.tap_action, action: config.tap_action.action.trim() }
        : undefined;
    // Start loading the cached/baked epic noise volume immediately so Epic is ready at mount.
    if (merged.quality === "epic") epicCells();
    this._config = merged;
    this._lh = localizedHass(this._hass, merged);
    if (newQuality) {
      this._cinemaOff = false;
      this._epicOff = false;
      this._epicLost = 0;
      this._resetAuto();
    }
    this._build();
    if (prevEntity !== this._config.entity) {
      this._sel = this._hover = this._dayKey = null;
      this._forecast = { hourly: null, daily: null, twice_daily: null };
      this._pendingForecasts = null;
      clearTimeout(this._forecastTimer);
      clearTimeout(this._forecastFailTimer);
      this._forecastTimer = 0;
      this._forecastFailTimer = 0;
      this._dataVersion++;
      this._subKey = null;
    }
    if (this._hass) {
      this._maybeSubscribe();
      this._updateAll();
    }
  }

  set hass(hass) {
    const old = this._hass;
    this._hass = hass;
    if (!this._config) return;
    this._lh = localizedHass(hass, this._config);
    this._maybeSubscribe(old);
    if (!old || this._changed(old, hass)) this._updateAll();
    else if (this._extrasChanged(old, hass)) this._renderExtras();
  }

  get hass() {
    return this._hass;
  }

  getCardSize() {
    const c = this._config || DEFAULTS;
    if (c.layout === "kiosk") return 12;
    return Math.round((Number(c.sky_height) || 220) / 50) + (c.show_hourly ? 3 : 0) + (c.show_daily ? 3 : 0);
  }

  getGridOptions() {
    if (this._config?.layout === "kiosk") return { columns: "full", min_columns: 12 };
    return { columns: 12, min_columns: 6 };
  }

  connectedCallback() {
    this._connected = true;
    clearTimeout(this._disposeTimer);
    if (!this._els) return;
    this._attach();
  }

  disconnectedCallback() {
    this._connected = false;
    this._detach();
  }

  // Element lifecycle and observers

  _attach() {
    if (!this._ro) {
      this._ro = new ResizeObserver(() => {
        const painted = this._layout();
        for (const el of this._scrollers || []) this._edges(el);
        this._renderGraph();
        this._updateCursor(this._lastFocus);
        if (!painted) this._requestStill();
      });
    }
    this._ro.observe(this._els.card);
    this._ro.observe(this._els.deck);
    // The clock and the weather block change size with their text, which changes how much
    // room the clock can have above the deck.
    this._ro.observe(this._els.main);
    this._ro.observe(this._els.clock);
    document.addEventListener("visibilitychange", this._onVisibility);
    this._scheduleMinute();
    this._resumeIdle();
    if (this._hass) {
      this._maybeSubscribe();
      this._updateAll();
    }
    this._layout(true);
    if ("IntersectionObserver" in window) {
      this._visible = null;
      if (!this._io) {
        this._io = new IntersectionObserver(
          (entries) => {
            this._onIntersect(entries[entries.length - 1].isIntersecting);
          },
          { rootMargin: "40px 0px" }
        );
      }
      this._io.observe(this._els.hero);
      const r = this._els.hero.getBoundingClientRect();
      if (r.width > 0 && r.height > 0 && r.bottom >= -40 && r.top <= (window.innerHeight || 900) + 40) {
        this._onIntersect(true);
      }
    } else {
      this._visible = true;
      this._ensureRenderer();
    }
    this._startLoop();
  }

  _onIntersect(vis) {
    if (this._visible === vis) return;
    this._visible = vis;
    if (vis) {
      clearTimeout(this._releaseTimer);
      if (this._renderer) {
        ACTIVE_GL.delete(this);
        ACTIVE_GL.add(this);
      } else {
        this._ensureRenderer();
      }
      this._requestStill();
      this._startLoop();
    } else {
      cancelAnimationFrame(this._raf);
      this._raf = 0;
      clearTimeout(this._releaseTimer);
      // Release off-screen WebGL contexts promptly so scrolling pages never hit mobile caps.
      const delay = ACTIVE_GL.size >= Math.max(2, maxGlContexts() - 1) ? 200 : 1800;
      this._releaseTimer = setTimeout(() => {
        if (this._visible || !this._renderer) return;
        this._releaseRenderer();
      }, delay);
    }
  }

  // Align periodic refreshes to the minute boundary so the clock and "now"
  // marker advance immediately with the system clock.
  _scheduleMinute() {
    clearTimeout(this._minuteTimer);
    this._minuteTimer = setTimeout(() => {
      this._updateAll();
      // Still frames have no frame loop to notice that a richer tier is due.
      if (this._perfStill) this._stepUp();
      this._scheduleMinute();
    }, 60050 - (Date.now() % 60000));
  }
  _detach() {
    cancelAnimationFrame(this._raf);
    this._raf = 0;
    clearTimeout(this._minuteTimer);
    clearTimeout(this._idleTimer);
    clearTimeout(this._releaseTimer);
    clearTimeout(this._recoverTimer);
    // No pointerleave or pointerup reaches a detached graph.
    this._hover = this._press = this._dragging = null;
    this._ro?.disconnect();
    this._io?.disconnect();
    document.removeEventListener("visibilitychange", this._onVisibility);
    this._unsubscribe();
    // Defer WebGL context teardown so transient DOM reparenting during dashboard
    // layout updates does not trigger expensive shader recompilation.
    clearTimeout(this._disposeTimer);
    this._disposeTimer = setTimeout(() => {
      if (this._connected) return;
      this._releaseRenderer();
    }, 4000);
  }

  _build() {
    if (!this._els) {
      this.shadowRoot.innerHTML = `<style>${STYLES}</style>${TEMPLATE}`;
      const $ = (s) => this.shadowRoot.querySelector(s);
      this._els = {
        card: $("ha-card"),
        wrap: $(".wrap"),
        hero: $(".hero"),
        overlay: $(".overlay"),
        main: $(".main"),
        canvas: $("canvas"),
        place: $(".place"),
        when: $(".when"),
        top: $(".top"),
        extras: $(".extras"),
        nowBtn: $(".now-btn"),
        nowLabel: $(".now-label"),
        temp: $(".tv"),
        cond: $(".cond"),
        hilo: $(".hilo"),
        metrics: $(".metrics"),
        deck: $(".deck"),
        panel: $(".panel"),
        clock: $(".clock"),
        ctime: $(".ctime"),
        cnum: $(".cnum"),
        cper: $(".cper"),
        cstack: $(".cstack"),
        csH: $(".cs-h"),
        csM: $(".cs-m"),
        csP: $(".cs-p"),
        cflip: $(".cflip"),
        cfTileH: $(".cf-h"),
        cfTileM: $(".cf-m"),
        cfH: $(".cf-h .cf-val"),
        cfM: $(".cf-m .cf-val"),
        cfP: $(".cf-per"),
        canalog: $(".canalog"),
        ah: $(".ah"),
        am: $(".am"),
        cday: $(".cday"),
        cdate: $(".cdate"),
        hourly: $(".hourly"),
        graph: $(".graph"),
        graphEmpty: $(".graph-empty"),
        daily: $(".daily"),
        alert: $(".alert"),
      };
      this._bindEvents();
      if (this._connected) this._attach();
    }
    const c = this._config;
    this._kiosk = c.layout === "kiosk";
    this._showClock = c.show_clock;
    this.toggleAttribute("kiosk", this._kiosk);
    this._els.wrap.classList.toggle("kiosk", this._kiosk);
    this._els.wrap.classList.toggle("has-clock", this._showClock);
    this._els.wrap.classList.toggle("swap", c.swap_clock === true);
    if (this._els.wrap.dataset.clockStyle !== c.clock_style) this._flipH = this._flipM = null;
    this._els.wrap.dataset.clockStyle = c.clock_style;
    this._els.wrap.dataset.clockSize = c.clock_size;
    this._els.wrap.dataset.weatherPos = c.weather_position;
    this._els.wrap.classList.toggle("veil", c.veil === true);
    this._els.wrap.classList.toggle("metrics-blur", c.metrics_blur === true);
    const hasTap = c.tap_action?.action !== "none";
    this._els.hero.classList.toggle("no-tap", !hasTap);
    if (hasTap) {
      this._els.hero.setAttribute("role", "button");
      this._els.hero.setAttribute("tabindex", "0");
    } else {
      this._els.hero.removeAttribute("role");
      this._els.hero.removeAttribute("tabindex");
    }
    this._buildExtras();
    this._els.clock.hidden = !this._showClock;
    this._els.ctime.hidden = c.clock_style !== "minimal";
    this._els.cstack.hidden = c.clock_style !== "stack";
    this._els.cflip.hidden = c.clock_style !== "flip";
    this._els.canalog.hidden = c.clock_style !== "analog";
    this._els.panel.hidden = this._kiosk && !c.show_hourly && !c.show_daily;
    this._ground = c.show_metrics ? 52 : 12;
    const height = clamp(Number(c.sky_height) || DEFAULTS.sky_height, 120, 600);
    const overlayH = Math.max(40, height - 16 - (this._ground + 12));
    this._els.card.style.setProperty("--cw-sky-height", `${height}px`);
    this._els.card.style.setProperty("--cw-ground", `${this._ground}px`);
    this._els.card.style.setProperty("--cw-overlay-h", `${overlayH}px`);
    this._kioskGround = null;
    this._kioskSkyFree = null;
    this._els.metrics.hidden = !c.show_metrics;
    this._els.hourly.hidden = !c.show_hourly;
    this._els.daily.hidden = !c.show_daily;
    this._syncStill();
    if (this._renderer && this._qualityName() === "cinema" && !this._renderer.gl2 && !this._renderer.software) {
      // Canvas elements cannot switch from WebGL 1 to WebGL 2 in place; replace the canvas to upgrade.
      this._releaseRenderer();
      if (this._connected && this._visible === true) this._ensureRenderer();
    } else if (this._renderer) {
      this._syncEpic();
      this._renderer.setQuality(this._qualityName());
      if (this._renderer.failed) this._noGL();
    }
    this._graphKey = null;
    this._metricsHtml = null;
    this._dailyHtml = null;
    this._layout();
    this._startLoop();
  }

  _bindEvents() {
    const e = this._els;
    const moreInfo = (entityId) => {
      const id = typeof entityId === "string" && entityId ? entityId : this._config?.entity;
      if (id) this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: id }, bubbles: true, composed: true }));
    };
    const runTap = () => {
      const tap = this._config?.tap_action;
      if (tap?.action === "none") return;
      if (tap) {
        this.dispatchEvent(
          new CustomEvent("hass-action", {
            detail: { config: { entity: this._config.entity, tap_action: tap }, action: "tap" },
            bubbles: true,
            composed: true,
          })
        );
        return;
      }
      moreInfo();
    };
    e.hero.addEventListener("click", (ev) => {
      if (ev.target.closest(".now-btn")) return;
      runTap();
    });
    e.hero.addEventListener("keydown", (ev) => {
      if (ev.target !== e.hero) return;
      if (ev.key === "Enter" || ev.key === " ") {
        if (this._config?.tap_action?.action === "none") return;
        ev.preventDefault();
        runTap();
      }
    });
    e.hero.addEventListener("pointermove", (ev) => {
      if (ev.pointerType !== "mouse" || this._config?.parallax === false) return;
      const r = e.hero.getBoundingClientRect();
      this._parTarget = [((ev.clientX - r.left) / r.width) * 2 - 1, -(((ev.clientY - r.top) / r.height) * 2 - 1)];
    });
    e.hero.addEventListener("pointerleave", () => {
      this._parTarget = [0, 0];
    });
    e.nowBtn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      this._resetFocus();
    });
    e.metrics.addEventListener("click", (ev) => {
      const chip = ev.target.closest(".chip");
      moreInfo(chip?.dataset?.entity);
    });
    e.extras.addEventListener("click", (ev) => {
      // The sky behind opens the weather entity.
      ev.stopPropagation();
      const chip = ev.target.closest(".chip");
      if (chip) moreInfo(chip.dataset.entity);
    });

    const g = e.graph;
    g.addEventListener("pointerdown", (ev) => {
      if (!this._graph || ev.button > 0) return;
      try {
        g.setPointerCapture(ev.pointerId);
      } catch (err) {
        /* Pointer capture is optional on synthetic events. */
      }
      if (ev.pointerType === "mouse") {
        this._dragging = ev.pointerId;
        this._scrub(ev, true);
      } else {
        // A finger may be about to scroll the page: wait for a sideways move or a tap.
        this._press = { id: ev.pointerId, x: ev.clientX, sel: this._sel };
      }
    });
    g.addEventListener("pointermove", (ev) => {
      if (!this._graph) return;
      if (this._press?.id === ev.pointerId && Math.abs(ev.clientX - this._press.x) >= SCRUB_SLOP) this._dragging = ev.pointerId;
      if (this._dragging === ev.pointerId) this._scrub(ev, true);
      else if (ev.pointerType === "mouse") this._scrub(ev, false);
    });
    const end = (ev) => {
      if (this._dragging === ev.pointerId) this._dragging = null;
      if (this._press?.id === ev.pointerId) this._press = null;
    };
    g.addEventListener("pointerup", (ev) => {
      if (this._graph && this._press?.id === ev.pointerId && this._dragging !== ev.pointerId) this._scrub(ev, true);
      end(ev);
    });
    g.addEventListener("pointercancel", (ev) => {
      // The browser took the gesture over to scroll: undo what a slanted start may have selected.
      if (this._press?.id === ev.pointerId && this._dragging === ev.pointerId) {
        this._sel = this._press.sel;
        this._updateFocus();
      }
      end(ev);
    });
    g.addEventListener("pointerleave", (ev) => {
      if (ev.pointerType === "mouse" && this._dragging == null && this._hover) {
        this._hover = null;
        this._updateFocus();
      }
    });
    g.addEventListener("keydown", (ev) => this._onGraphKey(ev));

    e.daily.addEventListener("click", (ev) => {
      const b = ev.target.closest(".day");
      if (b) this._selectDay(b.dataset.key);
    });
    this._scrollers = [e.metrics, e.daily, e.extras];
    for (const el of this._scrollers) this._bindScroller(el);
  }

  // Enable wheel and mouse-drag horizontal scrolling on overflow strips while
  // suppressing click propagation immediately after a drag gesture.
  _bindScroller(el) {
    el.addEventListener("scroll", () => this._edges(el), { passive: true });
    el.addEventListener(
      "wheel",
      (ev) => {
        if (Math.abs(ev.deltaY) <= Math.abs(ev.deltaX)) return;
        const before = el.scrollLeft;
        el.scrollLeft += ev.deltaY * (ev.deltaMode === 1 ? 16 : 1) * (this._rtl ? -1 : 1);
        if (el.scrollLeft !== before) ev.preventDefault();
      },
      { passive: false }
    );
    let drag = null;
    let dragEnd = 0;
    el.addEventListener(
      "click",
      (ev) => {
        if (performance.now() - dragEnd < 250) ev.stopPropagation();
      },
      { capture: true }
    );
    el.addEventListener("pointerdown", (ev) => {
      if (ev.pointerType !== "mouse" || ev.button !== 0 || el.scrollWidth <= el.clientWidth) return;
      drag = { id: ev.pointerId, x: ev.clientX, left: el.scrollLeft, moved: false };
    });
    el.addEventListener("pointermove", (ev) => {
      if (!drag || ev.pointerId !== drag.id) return;
      const dx = ev.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) < 5) return;
      if (!drag.moved) {
        drag.moved = true;
        el.setPointerCapture(ev.pointerId);
        el.classList.add("dragging");
      }
      el.scrollLeft = drag.left - dx;
    });
    const end = (ev) => {
      if (!drag || ev.pointerId !== drag.id) return;
      if (drag.moved) {
        el.classList.remove("dragging");
        dragEnd = performance.now();
      }
      drag = null;
    };
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
  }

  _edges(el) {
    const max = el.scrollWidth - el.clientWidth;
    // Distance from the left edge, whichever way this browser counts RTL scrollLeft.
    const fromLeft = scrollFromLeft(el.scrollLeft, max, this._rtl, this._rtl && rtlScrollIsPositive());
    el.classList.toggle("more-l", max > 1 && fromLeft > 1);
    el.classList.toggle("more-r", max > 1 && fromLeft < max - 1);
  }

  // Forecast WebSocket subscriptions

  _hasForecastData() {
    const f = this._forecast;
    return Boolean((f.hourly && f.hourly.length) || (f.daily && f.daily.length) || (f.twice_daily && f.twice_daily.length));
  }

  _awaitingForecast() {
    return Boolean(this._pendingForecasts && this._pendingForecasts.size > 0);
  }

  _seedForecastCache() {
    const conn = this._hass?.connection;
    const id = this._config?.entity;
    if (!conn || !id || this._hasForecastData()) return;
    const map = FORECAST_CACHE.get(conn);
    const hit = map && map.get(id);
    if (!hit || Date.now() - hit.at > FORECAST_CACHE_TTL) return;
    if (hit.hourly) this._forecast.hourly = hit.hourly;
    if (hit.daily) this._forecast.daily = hit.daily;
    if (hit.twice_daily) this._forecast.twice_daily = hit.twice_daily;
    this._dataVersion++;
  }

  _cacheForecast(conn, id, type, list) {
    if (!conn || !id) return;
    let map = FORECAST_CACHE.get(conn);
    if (!map) {
      map = new Map();
      FORECAST_CACHE.set(conn, map);
    }
    let entry = map.get(id);
    if (!entry) {
      entry = { hourly: null, daily: null, twice_daily: null, at: 0 };
      map.set(id, entry);
      if (map.size > 30) map.delete(map.keys().next().value);
    }
    entry[type] = list;
    entry.at = Date.now();
  }

  _clearPendingForecasts() {
    clearTimeout(this._forecastTimer);
    clearTimeout(this._forecastFailTimer);
    this._forecastTimer = 0;
    this._forecastFailTimer = 0;
    this._pendingForecasts = null;
  }

  _maybeSubscribe(old) {
    const hass = this._hass;
    const id = this._config?.entity;
    if (!hass || !id) return;
    this._seedForecastCache();
    if (!this._connected) return;
    const so = hass.states[id];
    if (!so) return;
    const key = `${id}|${so.attributes.supported_features}`;
    if (key !== this._subKey || (old && old.connection !== hass.connection)) this._subscribe(so, key);
  }

  _subscribe(so, key) {
    this._unsubscribe();
    this._subKey = key;
    const hass = this._hass;
    if (!hass.connection?.subscribeMessage) return;
    const feat = Number(so.attributes.supported_features) || 0;
    const types = [];
    if (feat & 2) types.push("hourly");
    if (feat & 1) types.push("daily");
    // Subscribe to twice_daily when hourly or daily is missing so integrations like ARPAV/NWS
    // can populate the forecast curve and/or daily strip.
    if ((feat & 4) && (!(feat & 2) || !(feat & 1))) types.push("twice_daily");
    const token = ++this._subToken;
    const legacy = Array.isArray(so.attributes.forecast) && so.attributes.forecast.length > 0;
    if (types.length && !this._hasForecastData() && !legacy) {
      this._pendingForecasts = new Set(types);
      // Failsafe so slow or non-responding integrations never keep placeholder height open.
      this._forecastFailTimer = setTimeout(() => {
        if (token !== this._subToken) return;
        this._clearPendingForecasts();
        this._updateAll();
      }, 1500);
    }
    for (const type of types) this._openForecast(hass.connection, so.entity_id, type, token, 0);
  }

  // Opens one forecast stream. A refused request is repeated with growing pauses, because the
  // weather integration may still be loading after a Home Assistant restart.
  _openForecast(conn, id, type, token, attempt) {
    conn
      .subscribeMessage(
        (msg) => {
          if (token !== this._subToken) return;
          const list = normalizeForecast(msg?.forecast);
          this._forecast[type] = list;
          this._cacheForecast(conn, id, type, list);
          this._dataVersion++;
          if (this._pendingForecasts && this._pendingForecasts.has(type)) {
            this._pendingForecasts.delete(type);
            // Coalesce initial multi-stream responses so hourly and daily land in one layout pass.
            if (this._pendingForecasts.size > 0) {
              if (!this._forecastTimer) {
                this._forecastTimer = setTimeout(() => {
                  if (token !== this._subToken) return;
                  this._clearPendingForecasts();
                  this._updateAll();
                }, 80);
              }
              return;
            }
            this._clearPendingForecasts();
          }
          this._updateAll();
        },
        { type: "weather/subscribe_forecast", forecast_type: type, entity_id: id }
      )
      .then((unsub) => {
        if (token !== this._subToken) Promise.resolve(unsub()).catch(() => {});
        else this._unsubs.push(unsub);
      })
      .catch((err) => {
        if (token !== this._subToken) return;
        if (!attempt) console.warn(`Cielo Weather Card: unable to subscribe to ${type} forecast for ${id}`, err?.message || err);
        if (this._pendingForecasts && this._pendingForecasts.has(type)) {
          this._pendingForecasts.delete(type);
          if (this._pendingForecasts.size === 0) {
            this._clearPendingForecasts();
            this._updateAll();
          }
        }
        if (FORECAST_FINAL_ERRORS.has(err?.code)) return;
        setTimeout(() => {
          if (token === this._subToken) this._openForecast(conn, id, type, token, attempt + 1);
        }, FORECAST_RETRY_MS[Math.min(attempt, FORECAST_RETRY_MS.length - 1)]);
      });
  }

  _unsubscribe() {
    this._subToken++;
    this._subKey = null;
    this._clearPendingForecasts();
    for (const u of this._unsubs) {
      try {
        Promise.resolve(u()).catch(() => {});
      } catch (err) {
        /* Subscription already closed. */
      }
    }
    this._unsubs = [];
  }

  _changed(old, hass) {
    const id = this._config.entity;
    if (
      old.states[id] !== hass.states[id] ||
      old.locale !== hass.locale ||
      old.language !== hass.language ||
      old.themes !== hass.themes ||
      old.config !== hass.config
    ) {
      return true;
    }
    for (const sid of this._sensorIds || []) {
      if (old.states[sid] !== hass.states[sid]) return true;
    }
    return false;
  }

  // Checked apart from the weather, so a busy power sensor does not redraw the whole card.
  _extrasChanged(old, hass) {
    if (!this._extras.length) return false;
    return old.formatEntityState !== hass.formatEntityState || this._extras.some((x) => old.states[x.entity] !== hass.states[x.entity]);
  }

  // Reads an optional override sensor from `config.sensors`, converting its unit into the
  // card's active unit system and returning undefined when unavailable so weather.* takes over.
  _sensorValue(key, targetUnit, kind) {
    const id = this._config.sensors?.[key];
    if (!id) return undefined;
    const so = this._hass?.states?.[id];
    if (!so || NO_VALUE.has(so.state)) return undefined;
    if (kind === "bearing") return bearingDeg(so.state);
    const v = num(so.state);
    if (v === undefined) return undefined;
    return convertUnit(v, so.attributes?.unit_of_measurement, targetUnit, kind);
  }

  // Data normalization and view model

  _buildModel() {
    const hass = this._hass;
    const c = this._config;
    const so = hass.states[c.entity];
    if (!so) return null;
    const a = so.attributes;
    const us = hass.config?.unit_system || {};
    const units = {
      temp: a.temperature_unit || us.temperature || "°C",
      wind: a.wind_speed_unit || us.wind_speed || "km/h",
      pressure: a.pressure_unit || us.pressure || "hPa",
      visibility: a.visibility_unit || us.length || "km",
      precip: a.precipitation_unit || us.accumulated_precipitation || "mm",
    };
    const now = Date.now();
    const lat = num(hass.config?.latitude) ?? 45;
    const lon = num(hass.config?.longitude) ?? 9;

    let hourly = this._forecast.hourly;
    let daily = this._forecast.daily;
    const twice = this._forecast.twice_daily;
    if (!hourly && !daily && !twice && Array.isArray(a.forecast) && a.forecast.length) {
      const legacy = normalizeForecast(a.forecast);
      const gap = legacy.length > 1 ? legacy[1].t - legacy[0].t : 86400000;
      if (gap < 3 * 3600000) hourly = legacy;
      else daily = legacy;
    }
    hourly = (hourly || []).filter((h) => h.t > now - 3600000);
    for (const h of hourly) {
      const p = dateParts(h.t, hass);
      h.key = p.key;
      h.hour = p.hour;
    }
    const hoursByDay = new Map();
    for (const h of hourly) {
      if (!hoursByDay.has(h.key)) hoursByDay.set(h.key, []);
      hoursByDay.get(h.key).push(h);
    }
    const todayKey = dateParts(now, hass).key;
    const tomorrowKey = nextDayKey(todayKey);

    let days = [];
    if (daily && daily.length) {
      days = daily.map((d) => ({ ...d, key: dateParts(d.t, hass).key, high: d.temp }));
    } else if (twice && twice.length) {
      const byKey = new Map();
      for (const e of twice) {
        const key = dateParts(e.t, hass).key;
        if (!byKey.has(key)) byKey.set(key, { key, t: e.t, entries: [] });
        byKey.get(key).entries.push(e);
      }
      days = [...byKey.values()].map((d) => this._mergeDay(d.key, d.t, d.entries));
    } else if (hourly.length) {
      days = [...hoursByDay.entries()].map(([key, hrs]) => this._mergeDay(key, hrs[0].t, hrs));
    }
    const seen = new Set();
    days = days.filter((d) => d.key >= todayKey && !seen.has(d.key) && seen.add(d.key));
    for (const d of days) {
      const hrs = hoursByDay.get(d.key);
      if (hrs && hrs.length) {
        const temps = hrs.map((h) => h.temp).filter((v) => v !== undefined);
        if (d.low === undefined && temps.length) d.low = Math.min(...temps);
        if (d.high === undefined && temps.length) d.high = Math.max(...temps);
      }
    }
    days = days.slice(0, clamp(Number(c.forecast_days) || DEFAULTS.forecast_days, 1, 14));

    const cur = {
      t: now,
      temp: num(a.temperature),
      apparent: num(a.apparent_temperature),
      cond: so.state,
      humidity: num(a.humidity),
      wind: num(a.wind_speed),
      gust: num(a.wind_gust_speed),
      bearing: bearingDeg(a.wind_bearing),
      pressure: num(a.pressure),
      visibility: num(a.visibility),
      dew: num(a.dew_point),
      cloud: num(a.cloud_coverage),
      uv: num(a.uv_index),
    };
    const first = hourly.find((h) => h.t <= now + 1800000 && h.t > now - 3600000) || (hourly[0] && hourly[0].t - now < 5400000 ? hourly[0] : null);
    if (first) {
      cur.precip = first.precip;
      cur.prob = first.prob;
      if (cur.uv === undefined) cur.uv = first.uv;
      if (cur.cloud === undefined) cur.cloud = first.cloud;
      if (cur.apparent === undefined) cur.apparent = first.apparent;
      if (cur.dew === undefined) cur.dew = first.dew;
      if (cur.gust === undefined) cur.gust = first.gust;
      if (cur.pressure === undefined) cur.pressure = first.pressure;
    } else if (days[0] && days[0].key === todayKey) {
      cur.prob = days[0].prob;
    }
    if (NO_VALUE.has(cur.cond) && first) cur.cond = first.cond;

    // Apply optional per-metric sensor overrides to current ("Now") readings only.
    const override = (field, key, targetUnit, kind) => {
      const val = this._sensorValue(key, targetUnit, kind);
      if (val !== undefined) cur[field] = val;
    };
    override("temp", "temperature", units.temp, "temp");
    override("apparent", "feels_like", units.temp, "temp");
    override("dew", "dew_point", units.temp, "temp");
    override("humidity", "humidity");
    override("pressure", "pressure", units.pressure, "pressure");
    override("wind", "wind_speed", units.wind, "speed");
    override("gust", "wind_gust", units.wind, "speed");
    override("bearing", "wind_bearing", null, "bearing");
    override("precip", "precipitation", units.precip, "length");
    override("uv", "uv_index");
    override("visibility", "visibility", units.visibility, "length");
    override("cloud", "cloud_coverage");

    // Build the graph timeline: prefer hourly, fall back to twice_daily (extended with
    // subsequent daily points when few slots remain), and finally daily highs.
    let timeline = hourly;
    let timelineMode = "hourly";
    if (hourly.length < 2) {
      const pts = [];
      const seenT = new Set();
      const pushPt = (pt) => {
        if (pt.temp === undefined || seenT.has(pt.t)) return;
        seenT.add(pt.t);
        pts.push(pt);
      };
      const upcomingTwice = (twice || [])
        .filter((e) => e.t > now - 2 * 3600000)
        .map((e) => {
          const p = dateParts(e.t, hass);
          return { ...e, temp: e.temp !== undefined ? e.temp : e.low, key: p.key, hour: p.hour };
        });
      if (upcomingTwice.length) {
        if (cur.temp !== undefined && upcomingTwice[0].t > now + 1800000) {
          const p = dateParts(now, hass);
          pushPt({ ...cur, t: now, key: todayKey, hour: p.hour, isNow: true });
        }
        for (const e of upcomingTwice.slice(0, 8)) pushPt(e);
        if (pts.length < 4 && days.length) {
          const lastKey = upcomingTwice[upcomingTwice.length - 1].key;
          for (const d of days) {
            if (d.key <= lastKey) continue;
            const p = dateParts(d.t, hass);
            const noon = d.t + ((13 - p.hour) * 60 - p.minute) * 60000;
            const temp = d.high !== undefined ? d.high : d.low;
            pushPt({ ...d, t: noon, temp, key: d.key, hour: 13, isDay: true, dailyOnly: true });
            if (pts.length >= 6) break;
          }
        }
        pts.sort((a, b) => a.t - b.t);
        if (pts.length >= 2) {
          timeline = pts;
          timelineMode = "twice_daily";
        }
      }
      if (timelineMode === "hourly" && days.length >= 2) {
        for (const d of days) {
          const isToday = d.key === todayKey;
          const temp = isToday && cur.temp !== undefined ? cur.temp : d.high !== undefined ? d.high : d.low;
          const p = dateParts(d.t, hass);
          const t = isToday ? now : d.t + ((13 - p.hour) * 60 - p.minute) * 60000;
          pushPt({
            ...(isToday && cur.temp !== undefined ? { ...d, ...cur } : d),
            t,
            temp,
            key: d.key,
            hour: isToday ? dateParts(now, hass).hour : 13,
            isDay: isToday && cur.temp !== undefined ? undefined : true,
            isNow: isToday && cur.temp !== undefined,
            dailyOnly: !(isToday && cur.temp !== undefined),
          });
        }
        pts.sort((a, b) => a.t - b.t);
        if (pts.length >= 2) {
          timeline = pts;
          timelineMode = "daily";
        }
      }
    }

    return { so, units, now, lat, lon, hourly, hoursByDay, days, todayKey, tomorrowKey, cur, timeline, timelineMode };
  }

  // Aggregates multiple forecast entries (hourly or twice-daily) into one daily summary.
  _mergeDay(key, t, entries) {
    const temps = entries.map((e) => e.temp).filter((v) => v !== undefined);
    const lows = entries.map((e) => (e.low !== undefined ? e.low : e.temp)).filter((v) => v !== undefined);
    const dayEntries = entries.filter((e) => e.isDay !== false && (e.hour === undefined || (e.hour >= 8 && e.hour <= 19)));
    const pool = dayEntries.length ? dayEntries : entries;
    let cond = pool[0]?.cond;
    let rank = -1;
    const counts = {};
    for (const e of pool) counts[e.cond] = (counts[e.cond] || 0) + 1;
    for (const [k, n] of Object.entries(counts)) {
      const r = n * 10 + CONDITION_RANK.indexOf(k);
      if (r > rank) {
        rank = r;
        cond = k;
      }
    }
    const max = (f) => {
      const v = entries.map((e) => e[f]).filter((x) => x !== undefined);
      return v.length ? Math.max(...v) : undefined;
    };
    const precipSum = entries.some((e) => e.precip !== undefined) ? entries.reduce((s, e) => s + (e.precip || 0), 0) : undefined;
    return {
      key,
      t,
      cond,
      high: temps.length ? Math.max(...temps) : undefined,
      low: lows.length ? Math.min(...lows) : undefined,
      temp: temps.length ? Math.max(...temps) : undefined,
      prob: max("prob"),
      precip: precipSum,
      wind: max("wind"),
      gust: max("gust"),
      bearing: pool[0]?.bearing,
      humidity: max("humidity"),
      uv: max("uv"),
      cloud: max("cloud"),
    };
  }

  // Resolves the active display focus: current weather, scrubbed hour, or selected day.
  _focus() {
    const m = this._model;
    const tSel = this._hover?.t ?? this._sel?.t;
    if (tSel !== undefined && m.timeline.length) {
      const e = this._nearest(m.timeline, tSel);
      if ((m.timelineMode === "daily" || e.dailyOnly) && !e.isNow) {
        return { kind: "day", t: e.t, key: e.key, v: e, day: m.days.find((d) => d.key === e.key) };
      }
      return { kind: "time", t: tSel, key: e.key, v: e };
    }
    if (this._dayKey && this._dayKey !== m.todayKey) {
      const day = m.days.find((d) => d.key === this._dayKey);
      const hrs = m.hoursByDay.get(this._dayKey);
      if (hrs && hrs.length >= 3) {
        const e = hrs.reduce((best, h) => (Math.abs(h.hour - 13) < Math.abs(best.hour - 13) ? h : best));
        return { kind: "dayhour", t: e.t, key: this._dayKey, v: e, day };
      }
      if (m.timelineMode === "twice_daily") {
        const slots = m.timeline.filter((e) => e.key === this._dayKey);
        if (slots.length) {
          const e = slots.find((s) => s.isDay !== false) || slots[0];
          return { kind: "dayhour", t: e.t, key: this._dayKey, v: e, day };
        }
      }
      if (day) {
        const p = dateParts(day.t, this._hass);
        const noon = day.t + ((13 - p.hour) * 60 - p.minute) * 60000;
        return { kind: "day", t: noon, key: day.key, v: { ...day, temp: day.high }, day };
      }
    }
    return { kind: "now", t: Date.now(), key: m.todayKey, v: m.cur };
  }

  _nearest(list, t) {
    let best = list[0];
    for (const e of list) if (Math.abs(e.t - t) < Math.abs(best.t - t)) best = e;
    return best;
  }

  _dayRange(key) {
    const m = this._model;
    const day = m.days.find((d) => d.key === key);
    let high = day?.high;
    let low = day?.low;
    const hrs = m.hoursByDay.get(key);
    if (hrs && hrs.length) {
      const temps = hrs.map((h) => h.temp).filter((v) => v !== undefined);
      if (temps.length) {
        if (high === undefined) high = Math.max(...temps);
        if (low === undefined) low = Math.min(...temps);
      }
    }
    return { high, low };
  }

  _sunDay(key, around) {
    const m = this._model;
    const cacheKey = `${key}|${m.lat}|${m.lon}|${timeZoneOf(this._hass) || ""}`;
    if (!this._sunCache) this._sunCache = new Map();
    if (!this._sunCache.has(cacheKey)) {
      const ev = sunEvents(around - 30 * 3600000, around + 30 * 3600000, m.lat, m.lon).filter((e) => dateParts(e.t, this._hass).key === key);
      this._sunCache.set(cacheKey, ev);
      if (this._sunCache.size > 40) this._sunCache.delete(this._sunCache.keys().next().value);
    }
    return this._sunCache.get(cacheKey);
  }

  // Returns "polar_night", "midnight_sun", or null when the sun rises and sets normally that day.
  _polarState(key, around) {
    const m = this._model;
    if (Math.abs(m.lat) < 60) return null;
    if (this._sunDay(key, around).length > 0) return null;
    return isSunUp(around, m.lat, m.lon) ? "midnight_sun" : "polar_night";
  }

  // Localized formatting helpers

  _fmtTemp(v) {
    if (v === undefined) return "-";
    return this._bidi(`${formatNumber(this._lh, v, clamp(Number(this._config.decimals) || 0, 0, 2))}°`);
  }

  // Isolate numbers and units only in right-to-left layouts, so left-to-right output is unchanged.
  _bidi(s) {
    return this._rtl ? bidi(s) : s;
  }

  _condLabel(cond) {
    if (!cond) return "";
    const hass = this._lh;
    const so = this._model?.so;
    // Home Assistant's condition names are always in its own language; when the language option differs, use the bundled cond_* strings instead.
    if (so && baseLang(hass) === baseLang(this._hass) && typeof this._hass.formatEntityState === "function") {
      try {
        const s = this._hass.formatEntityState(so, cond);
        if (s && s !== cond) return s;
      } catch (err) {
        /* Fall back to bundled condition strings. */
      }
    }
    return t(hass, `cond_${cond}`, null) ?? cond;
  }

  _dayName(key, ms, style = "long") {
    const m = this._model;
    if (key === m.todayKey) return t(this._lh, "today");
    if (key === m.tomorrowKey && style === "long") return t(this._lh, "tomorrow");
    return capitalize(formatWeekday(ms, this._lh, style));
  }

  // DOM rendering

  _updateAll() {
    if (!this._els || !this._hass || !this._config) return;
    const e = this._els;
    // Language option must set the layout direction, as it would otherwise follow Home Assistant's language which may differ from the card's language.
    if (this._config.language !== "auto") e.wrap.setAttribute("dir", RTL_LANGUAGES.has(langOf(this._lh)) ? "rtl" : "ltr");
    else e.wrap.removeAttribute("dir");
    this._rtl = getComputedStyle(e.wrap).direction === "rtl";
    e.wrap.classList.toggle("rtl", this._rtl);
    const id = this._config.entity;
    const so = id ? this._hass.states[id] : null;
    if (!so) {
      e.wrap.classList.add("missing");
      e.alert.hidden = false;
      e.alert.firstElementChild.textContent = id ? t(this._lh, "entity_missing", { entity: id }) : t(this._lh, "no_entity");
      this._model = null;
      return;
    }
    e.wrap.classList.remove("missing");
    e.alert.hidden = true;
    this._model = this._buildModel();
    e.wrap.classList.toggle("loading-forecast", this._awaitingForecast());
    this._renderGraph();
    this._renderDaily();
    this._renderExtras();
    this._updateFocus();
  }

  _updateFocus(skyOnly) {
    if (!this._model) return;
    const f = this._focus();
    this._lastFocus = f;
    this._focusKind = f.kind;
    if (skyOnly) {
      this._setSkyTarget(f);
      return;
    }
    const hass = this._lh;
    const m = this._model;
    const e = this._els;
    const v = f.v;

    const place = this._config.name || m.so.attributes.friendly_name || hass.config?.location_name || "";
    e.place.textContent = place;
    const scrubbing = f.kind !== "now";
    const clockVisible = this._showClock && (this._kiosk || !scrubbing);
    e.wrap.classList.toggle("scrubbing", scrubbing);
    e.clock.hidden = !clockVisible;
    let when = "";
    if (f.kind === "now") when = clockVisible ? t(hass, "now") : `${t(hass, "now")} · ${formatTime(Date.now(), hass)}`;
    else if (f.kind === "time") when = clockVisible ? this._dayName(f.key, v.t) : `${this._dayName(f.key, v.t)} · ${formatTime(v.t, hass)}`;
    else if (!clockVisible) when = capitalize(formatDayLong(v.t, hass));
    const polar = this._polarState(f.key, f.t ?? v.t);
    if (polar) when += `${when ? " · " : ""}${t(hass, polar)}`;
    e.when.textContent = when;
    if (clockVisible) this._updateClock(f);

    const temp = v.temp;
    e.temp.textContent = temp === undefined ? "-" : formatNumber(hass, temp, clamp(Number(this._config.decimals) || 0, 0, 2));
    const condText = NO_VALUE.has(v.cond) ? this._condLabel(v.cond || "unknown") : this._condLabel(v.cond);
    e.cond.textContent = condText;
    const r = this._dayRange(f.key);
    const parts = [];
    if (r.high !== undefined) parts.push(`↑ ${this._fmtTemp(r.high)}`);
    if (r.low !== undefined) parts.push(`↓ ${this._fmtTemp(r.low)}`);
    let hilo = parts.join("  ");
    if (v.apparent !== undefined) hilo += `${hilo ? " · " : ""}${t(hass, "feels_like")} ${this._fmtTemp(v.apparent)}`;
    e.hilo.textContent = hilo;
    const tapType = this._config.tap_action?.action || "more-info";
    const heroHint = tapType === "more-info" ? `. ${t(hass, "open_details")}` : "";
    e.hero.setAttribute("aria-label", `${place}: ${condText}, ${temp === undefined ? "" : formatNumber(hass, temp, 0)}${m.units.temp}${heroHint}`);

    e.nowBtn.hidden = f.kind === "now";
    e.nowLabel.textContent = t(hass, "now");
    e.nowBtn.setAttribute("aria-label", t(hass, "back_to_now"));

    this._renderMetrics(f);
    this._updateCursor(f);
    this._markSelectedDay(f.key);
    for (const el of this._scrollers || []) this._edges(el);
    const needsPaint = this._connected && (this._kiosk || !this._view.w) ? this._layout(true) : false;
    this._setSkyTarget(f, needsPaint);
  }

  _updateClock(f) {
    const hass = this._lh;
    const e = this._els;
    const style = this._config.clock_style;
    const kind = f?.kind || "now";
    const isDay = kind === "day" || kind === "dayhour";
    const at = kind === "now" ? Date.now() : f.v.t;

    e.ctime.hidden = isDay || style !== "minimal";
    e.cstack.hidden = isDay || style !== "stack";
    e.cflip.hidden = isDay || style !== "flip";
    e.canalog.hidden = isDay || style !== "analog";
    e.cday.hidden = !isDay;

    if (isDay) {
      const label = this._dayName(f.key, at, "long");
      const sub = f.key === this._model?.tomorrowKey ? capitalize(formatDayLong(at, hass)) : capitalize(formatMonthDay(at, hass));
      e.cday.textContent = label;
      e.cdate.textContent = sub;
      e.clock.setAttribute("aria-label", `${label}, ${sub}`);
      return;
    }

    const parts = cachedFormatter("d", dateLocale(hass), {
      timeZone: timeZoneOf(hass),
      hour: "numeric",
      minute: "2-digit",
      hour12: hour12Of(hass),
    }).formatToParts(new Date(at));
    const period = parts.find((p) => p.type === "dayPeriod")?.value || "";
    const numText = parts.filter((p) => p.type !== "dayPeriod").map((p) => p.value).join("").trim();
    const w = e.hero.clientWidth || 0;
    const compact = !this._kiosk && w > 0 && w < 460;
    this._clockCompact = compact;
    const dateStr = capitalize((compact ? formatDayShort : formatDayLong)(at, hass));
    e.cdate.textContent = dateStr;
    e.clock.setAttribute("aria-label", `${period ? `${numText} ${period}` : numText}, ${dateStr}`);

    if (style === "minimal") {
      e.cnum.textContent = numText;
      e.cper.textContent = period;
      e.cper.hidden = !period;
      return;
    }
    if (style === "analog") {
      const dp = dateParts(at, hass);
      e.ah.setAttribute("transform", `rotate(${(((dp.hour % 12) + dp.minute / 60) * 30).toFixed(2)} 60 60)`);
      e.am.setAttribute("transform", `rotate(${(dp.minute * 6).toFixed(2)} 60 60)`);
      return;
    }
    const hourPart = parts.find((p) => p.type === "hour")?.value || "";
    const minPart = parts.find((p) => p.type === "minute")?.value || "";
    const h2 = hourPart.padStart(2, "0");
    const m2 = minPart.padStart(2, "0");
    if (style === "stack") {
      e.csH.textContent = h2;
      e.csM.textContent = m2;
      e.csP.textContent = period;
      e.csP.hidden = !period;
      return;
    }
    // Split-flap style: zero-padded in 24-hour mode, natural hour with corner AM/PM in 12-hour mode.
    const flipH = period ? hourPart : h2;
    const pulse = (tile) => {
      if (this._still) return;
      tile.classList.remove("tick");
      void tile.offsetWidth;
      tile.classList.add("tick");
    };
    if (this._flipH !== null && this._flipH !== undefined && this._flipH !== flipH) pulse(e.cfTileH);
    if (this._flipM !== null && this._flipM !== undefined && this._flipM !== m2) pulse(e.cfTileM);
    this._flipH = flipH;
    this._flipM = m2;
    e.cfH.textContent = flipH;
    e.cfM.textContent = m2;
    e.cfP.textContent = period;
    e.cfP.hidden = !period;
  }

  // One chip per extra entity; _renderExtras() fills them in place, which keeps the keyboard focus
  // and the icons while the states change.
  _buildExtras() {
    const e = this._els;
    const shown = this._extras.length > 0;
    e.extras.hidden = !shown;
    e.wrap.classList.toggle("has-extras", shown);
    e.extras.innerHTML = this._extras
      .map(
        (x) =>
          `<button class="chip" type="button" data-entity="${escapeHtml(x.entity)}"><ha-state-icon></ha-state-icon><span class="ct"><span class="cl"></span><span class="cv"></span></span></button>`
      )
      .join("");
  }

  _renderExtras() {
    const hass = this._hass;
    const box = this._els.extras;
    this._extras.forEach((x, i) => {
      const so = hass.states[x.entity];
      const chip = box.children[i];
      const icon = chip.firstElementChild;
      const name = x.name || so?.attributes?.friendly_name || x.entity;
      const value = this._stateText(so);
      chip.querySelector(".cl").textContent = name;
      chip.querySelector(".cv").textContent = this._bidi(value);
      chip.title = `${name}: ${value}`;
      chip.classList.toggle("off", !so || NO_VALUE.has(so.state));
      icon.hass = hass;
      // Home Assistant 2024.1 names this property "state", later versions "stateObj".
      icon.state = icon.stateObj = so;
      icon.icon = x.icon || (so ? undefined : "mdi:alert-circle-outline");
      icon.style.color = so?.state === "on" ? `var(--state-${x.entity.split(".")[0]}-active-color, var(--state-active-color, #ffc107))` : "";
    });
    this._edges(box);
  }

  _stateText(so) {
    const hass = this._hass;
    const override = this._config.language && this._config.language !== "auto";
    if (so && typeof hass.formatEntityState === "function" && !(override && NO_VALUE.has(so.state)))
      return hass.formatEntityState(so);
    if (!so || NO_VALUE.has(so.state))
      return t(localizedHass(hass, this._config), so?.state === "unknown" ? "cond_unknown" : "cond_unavailable");
    const unit = so.attributes?.unit_of_measurement;
    return unit ? `${so.state} ${unit}` : so.state;
  }

  _renderMetrics(f) {
    if (!this._config.show_metrics) return;
    const html = this._config.metrics.map((k) => this._chip(k, f)).join("");
    if (html !== this._metricsHtml) {
      const el = this._els.metrics;
      const held = this.shadowRoot.activeElement?.closest(".chip")?.dataset.metric;
      el.innerHTML = html;
      this._metricsHtml = html;
      // Keep keyboard focus on the same chip when its value changes.
      if (held) el.querySelector(`.chip[data-metric="${held}"]`)?.focus({ preventScroll: true });
    }
  }

  _chip(key, f) {
    const hass = this._lh;
    const v = f.v;
    const u = this._model.units;
    const n = (x, d = 0) => formatNumber(hass, x, d);
    let value;
    let extra = "";
    switch (key) {
      case "feels_like":
        if (v.apparent === undefined) return "";
        value = this._fmtTemp(v.apparent);
        break;
      case "dew_point":
        if (v.dew === undefined) return "";
        value = this._fmtTemp(v.dew);
        break;
      case "wind":
        if (v.wind === undefined) return "";
        value = `${n(v.wind, u.wind === "m/s" ? 1 : 0)} ${u.wind}`;
        if (v.bearing !== undefined) {
          extra = windArrow(v.bearing);
          value += ` ${cardinal(v.bearing, hass)}`;
        }
        break;
      case "wind_gust":
        if (v.gust === undefined) return "";
        value = `${n(v.gust, u.wind === "m/s" ? 1 : 0)} ${u.wind}`;
        break;
      case "humidity":
        if (v.humidity === undefined) return "";
        value = `${n(v.humidity)}%`;
        break;
      case "cloud_coverage":
        if (v.cloud === undefined) return "";
        value = `${n(v.cloud)}%`;
        break;
      case "precipitation": {
        const bits = [];
        if (v.precip !== undefined) bits.push(`${n(v.precip, /in/i.test(u.precip) ? 2 : 1)} ${u.precip}`);
        if (v.prob !== undefined) bits.push(`${n(v.prob)}%`);
        if (!bits.length) return "";
        value = bits.join(" · ");
        break;
      }
      case "uv_index": {
        if (v.uv === undefined) return "";
        const level = v.uv < 3 ? "uv_low" : v.uv < 6 ? "uv_moderate" : v.uv < 8 ? "uv_high" : v.uv < 11 ? "uv_very_high" : "uv_extreme";
        value = `${n(v.uv)} · ${t(hass, level)}`;
        break;
      }
      case "pressure": {
        if (v.pressure === undefined) return "";
        const d = /inhg/i.test(u.pressure) ? 2 : /kpa/i.test(u.pressure) ? 1 : 0;
        value = `${n(v.pressure, d)} ${u.pressure}`;
        break;
      }
      case "visibility":
        if (v.visibility === undefined) return "";
        value = `${n(v.visibility, v.visibility < 10 ? 1 : 0)} ${u.visibility}`;
        break;
      case "sunrise":
      case "sunset": {
        const ev = this._sunDay(f.key, v.t ?? f.t).find((x) => x.type === (key === "sunrise" ? "rise" : "set"));
        if (!ev) return "";
        value = formatTime(ev.t, hass);
        break;
      }
      default:
        return "";
    }
    const label = t(hass, key);
    let chipEntity = "";
    if (f.kind === "now") {
      const sKey = SENSOR_FOR_METRIC[key];
      const sid = (sKey && this._config.sensors?.[sKey]) || (key === "wind" && this._config.sensors?.wind_bearing) || "";
      if (sid && hass.states?.[sid] && !NO_VALUE.has(hass.states[sid].state)) chipEntity = sid;
    }
    const dataEntity = chipEntity ? ` data-entity="${escapeHtml(chipEntity)}"` : "";
    return `<button class="chip" type="button" data-metric="${key}"${dataEntity} title="${escapeHtml(label)}">${metricIcon(key)}<span class="ct"><span class="cl">${escapeHtml(label)}</span><span class="cv">${extra}${escapeHtml(this._bidi(value))}</span></span></button>`;
  }

  _graphWindow() {
    const m = this._model;
    if (m.timelineMode !== "hourly") {
      if (!m.timeline || m.timeline.length < 2) return null;
      return { points: m.timeline, t0: m.timeline[0].t, t1: m.timeline[m.timeline.length - 1].t, mode: m.timelineMode };
    }
    if (!m.hourly.length) return null;
    if (this._dayKey && this._dayKey !== m.todayKey) {
      const hrs = m.hoursByDay.get(this._dayKey);
      if (!hrs || hrs.length < 3) return { empty: true };
      return { points: hrs, t0: hrs[0].t, t1: hrs[hrs.length - 1].t, mode: "hourly" };
    }
    let start = m.hourly.findIndex((h) => h.t + 3600000 > m.now);
    if (start < 0) start = 0;
    // Counted in hours, not entries: some integrations forecast every 3 or 6 hours.
    const hours = clamp(Number(this._config.hours_to_show) || DEFAULTS.hours_to_show, 6, 72);
    const rest = m.hourly.slice(start);
    let pts = rest.filter((h) => h.t <= rest[0].t + hours * 3600000);
    if (pts.length < 2) pts = rest.slice(0, 2);
    if (pts.length < 2) return null;
    return { points: pts, t0: pts[0].t, t1: pts[pts.length - 1].t, mode: "hourly" };
  }

  _renderGraph() {
    if (!this._model || !this._config.show_hourly || !this._connected) return;
    const e = this._els;
    if (this._awaitingForecast()) {
      e.hourly.hidden = false;
      e.graph.hidden = false;
      e.graphEmpty.hidden = true;
      this._graph = null;
      this._win = null;
      return;
    }
    const win = this._graphWindow();
    if (!win) {
      e.hourly.hidden = true;
      this._graph = null;
      this._win = null;
      return;
    }
    e.hourly.hidden = false;
    if (win.empty) {
      e.graph.hidden = true;
      e.graphEmpty.hidden = false;
      e.graphEmpty.textContent = t(this._lh, "hourly_missing");
      this._graph = null;
      this._win = null;
      this._graphKey = null;
      return;
    }
    e.graph.hidden = false;
    e.graphEmpty.hidden = true;
    const width = Math.round(e.graph.clientWidth || e.card.clientWidth || 360);
    const m = this._model;
    const hass = this._lh;
    const key = [win.mode, win.t0, win.t1, width, langOf(hass), dateLocale(hass) || "", hass.locale?.time_format, hass.locale?.number_format, Math.floor(m.now / 60000), this._config.decimals, this._dataVersion, m.units.temp].join("|");
    this._win = win;
    if (key === this._graphKey && this._graph) return;
    this._graphKey = key;
    const pts = win.points.map((p) => ({
      ...p,
      night: p.dailyOnly ? false : p.isDay !== undefined ? !p.isDay : !isSunUp(p.t, m.lat, m.lon),
    }));
    this._graphPoints = pts;
    const showNights = win.t1 - win.t0 <= 56 * 3600000;
    this._graph = buildGraph({
      uid: this._uid,
      width,
      mode: win.mode,
      points: pts,
      t0: win.t0,
      t1: win.t1,
      now: m.now,
      unit: m.units.temp,
      fmtTemp: (v) => this._fmtTemp(v),
      fmtHour: (ms) => formatHour(ms, hass),
      fmtTime: (ms) => formatTime(ms, hass),
      fmtDay: (ms, k) => this._dayName(k, ms, "short"),
      hourOf: (ms) => dateParts(ms, hass).hour,
      nights: showNights ? nightIntervals(win.t0, win.t1, m.lat, m.lon) : [],
      events: win.mode === "hourly" ? sunEvents(win.t0, win.t1, m.lat, m.lon) : [],
      labels: { now: t(hass, "now"), sunrise: t(hass, "sunrise"), sunset: t(hass, "sunset") },
    });
    if (!this._graph) {
      e.graph.innerHTML = "";
      return;
    }
    e.graph.innerHTML = this._graph.svg;
    const cg = e.graph.querySelector(".cursor");
    this._cursorEls = { g: cg, dot: cg.querySelector(".cdot"), pill: cg.querySelector(".cpill"), text: cg.querySelector("text") };
    e.graph.setAttribute("aria-label", t(hass, "graph_label"));
  }

  _updateCursor(f) {
    const gr = this._graph;
    const ce = this._cursorEls;
    if (!gr || !ce || !f || !this._win) return;
    const hass = this._lh;
    const g = this._els.graph;
    let tc = null;
    if (f.kind === "time") tc = f.t;
    else if (f.kind === "dayhour") tc = f.v.t;
    else if (f.kind === "day" && this._win.mode !== "hourly") tc = f.t;
    const inWin = tc !== null && tc >= this._win.t0 - 60000 && tc <= this._win.t1 + 60000;
    if (!inWin) {
      ce.g.style.display = "none";
      g.setAttribute("aria-valuenow", "0");
      g.setAttribute("aria-valuetext", t(hass, "now"));
      return;
    }
    const x = gr.xOf(tc);
    ce.g.style.display = "";
    ce.g.setAttribute("transform", `translate(${x.toFixed(1)} 0)`);
    ce.dot.setAttribute("cy", gr.yAt(x).toFixed(1));
    const tempC = toCelsius(f.v.temp, this._model.units.temp);
    ce.dot.style.stroke = tempC === undefined ? "var(--primary-text-color)" : tempColorVar(tempC);
    const isDaySlot = this._win.mode === "daily" || f.kind === "day" || f.v.dailyOnly;
    const pillLabel = isDaySlot ? this._dayName(f.key, f.v.t ?? f.t, "short") : formatHour(f.v.t, hass);
    ce.text.textContent = pillLabel;
    const shift = clamp(x, 28, gr.width - 28) - x;
    ce.pill.setAttribute("transform", `translate(${shift.toFixed(1)} 0)`);
    const pct = ((tc - this._win.t0) / Math.max(this._win.t1 - this._win.t0, 1)) * 100;
    g.setAttribute("aria-valuenow", pct.toFixed(0));
    g.setAttribute("aria-valuetext", `${pillLabel}, ${this._fmtTemp(f.v.temp)}, ${this._condLabel(f.v.cond)}`);
  }

  _renderDaily() {
    if (!this._config.show_daily) return;
    const m = this._model;
    const e = this._els;
    if (this._awaitingForecast() || !m.days.length) {
      e.daily.innerHTML = "";
      this._dailyHtml = "";
      return;
    }
    const hass = this._lh;
    const unit = m.units.temp;
    const highs = m.days.map((d) => d.high).filter((v) => v !== undefined);
    const lows = m.days.map((d) => (d.low !== undefined ? d.low : d.high)).filter((v) => v !== undefined);
    if (m.cur.temp !== undefined) {
      highs.push(m.cur.temp);
      lows.push(m.cur.temp);
    }
    const wMax = highs.length ? Math.max(...highs) : 1;
    const wMin = lows.length ? Math.min(...lows) : 0;
    const range = Math.max(wMax - wMin, 1);
    const grad = tempGradientCss(wMin, wMax, unit);
    const html = m.days
      .map((d) => {
        const hi = d.high;
        const lo = d.low !== undefined ? d.low : d.high;
        const label = this._dayName(d.key, d.t, "short");
        const top = hi === undefined ? 100 : ((wMax - hi) / range) * 100;
        const bottom = lo === undefined ? 0 : ((lo - wMin) / range) * 100;
        let dot = "";
        if (d.key === m.todayKey && m.cur.temp !== undefined) {
          dot = `<span class="tdot" style="bottom:${(((m.cur.temp - wMin) / range) * 100).toFixed(1)}%"></span>`;
        }
        const prob = d.prob !== undefined && d.prob >= 10 ? this._bidi(`${formatNumber(hass, d.prob)}%`) : "";
        const aria = `${capitalize(formatDayLong(d.t, hass))}: ${this._condLabel(d.cond)}, ${this._fmtTemp(hi)} / ${this._fmtTemp(lo)}`;
        return `<button class="day" type="button" data-key="${escapeHtml(d.key)}" aria-label="${escapeHtml(aria)}" aria-pressed="false"><span class="dn">${escapeHtml(label)}</span>${weatherIcon(d.cond, false, { size: 30 })}<span class="dp">${escapeHtml(prob)}</span><span class="dh">${escapeHtml(this._fmtTemp(hi))}</span><span class="track"><span class="fill" style="background:${grad};clip-path:inset(${top.toFixed(1)}% 0 ${bottom.toFixed(1)}% 0 round 99px)"></span>${dot}</span><span class="dl">${escapeHtml(this._fmtTemp(lo))}</span></button>`;
      })
      .join("");
    if (html !== this._dailyHtml) {
      e.daily.innerHTML = html;
      this._dailyHtml = html;
      this._selectedDayEl = null;
    }
  }

  _markSelectedDay(key) {
    const sel = this._dayKey && this._dayKey !== this._model.todayKey ? this._dayKey : key;
    for (const b of this._els.daily.children) {
      const on = b.dataset.key === sel;
      b.classList.toggle("sel", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    }
  }

  // Scrubbing, keyboard navigation, and day selection

  _scrub(ev, persist) {
    const gr = this._graph;
    if (!gr) return;
    const rect = this._els.graph.getBoundingClientRect();
    const x = ((ev.clientX - rect.left) / Math.max(rect.width, 1)) * gr.width;
    const tt = clamp(gr.tOf(x), this._win.t0, this._win.t1);
    if (persist) {
      this._sel = { t: tt };
      this._hover = null;
      this._touch();
    } else {
      this._hover = { t: tt };
    }
    this._updateFocus();
  }

  _onGraphKey(ev) {
    const pts = this._graphPoints;
    if (!pts || !pts.length || !this._graph) return;
    const curT = this._sel?.t ?? (this._lastFocus?.kind === "dayhour" ? this._lastFocus.v.t : pts[0].t);
    let i = pts.findIndex((p) => p.t >= curT - 1800000);
    if (i < 0) i = 0;
    let next = null;
    if (ev.key === "ArrowRight" || ev.key === "ArrowUp") next = Math.min(i + 1, pts.length - 1);
    else if (ev.key === "ArrowLeft" || ev.key === "ArrowDown") next = Math.max(i - 1, 0);
    else if (ev.key === "Home") next = 0;
    else if (ev.key === "End") next = pts.length - 1;
    else if (ev.key === "Escape") {
      this._resetFocus();
      ev.preventDefault();
      return;
    }
    if (next === null) return;
    ev.preventDefault();
    if (!this._sel && ev.key.startsWith("Arrow") && this._lastFocus?.kind === "now") next = Math.min(i + (ev.key === "ArrowRight" || ev.key === "ArrowUp" ? 1 : 0), pts.length - 1);
    this._sel = { t: pts[next].t };
    this._touch();
    this._updateFocus();
  }

  _selectDay(key) {
    const m = this._model;
    if (!m) return;
    this._sel = null;
    this._hover = null;
    if (!key || key === m.todayKey || key === this._dayKey) this._dayKey = null;
    else this._dayKey = key;
    this._touch();
    this._renderGraph();
    this._updateFocus();
  }

  _resetFocus() {
    this._sel = null;
    this._hover = null;
    const hadDay = this._dayKey;
    this._dayKey = null;
    clearTimeout(this._idleTimer);
    if (hadDay) this._renderGraph();
    this._updateFocus();
  }

  // Return unattended wall panels to live conditions after IDLE_RESET_MS.
  _touch() {
    clearTimeout(this._idleTimer);
    this._idleAt = performance.now() + IDLE_RESET_MS;
    this._idleTimer = setTimeout(() => this._resetFocus(), IDLE_RESET_MS);
  }

  // Detaching stops the idle timer. Back on screen, run out the time left, or drop a selection
  // that expired in the meantime.
  _resumeIdle() {
    if (!this._sel && !this._dayKey) return;
    clearTimeout(this._idleTimer);
    const left = (this._idleAt || 0) - performance.now();
    if (left > 0) this._idleTimer = setTimeout(() => this._resetFocus(), left);
    else this._sel = this._dayKey = null;
  }

  // WebGL sky lifecycle and adaptive performance control

  // Select initial tier for quality "auto" before frame timings are observed:
  // software renderers switch to still frames, constrained hardware starts low, others medium.
  _guessQuality(r) {
    const auto = !this._config.quality || this._config.quality === "auto";
    if (r.software && auto) {
      this._autoQuality = "lite";
      this._goStill();
      return;
    }
    const cores = navigator.hardwareConcurrency || 8;
    const memory = navigator.deviceMemory || 8;
    this._autoQuality = this._autoMax = cores <= 4 || memory <= 2 ? "low" : "medium";
  }

  // Forgets what "auto" learned about this device, when the quality option changes.
  _resetAuto() {
    this._perfStill = false;
    this._autoQuality = null;
    this._upAt = 0;
    this._upFails = 0;
    this._raised = false;
    this._perf = { ema: 0, slowFor: 0 };
    if (this._renderer) this._guessQuality(this._renderer);
  }

  _syncStill() {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    this._still = this._config.animations === false || Boolean(reduce) || this._perfStill === true;
    this._els.wrap.classList.toggle("still", this._still);
  }

  _goStill() {
    this._perfStill = true;
    this._syncStill();
    if (this._raf) cancelAnimationFrame(this._raf);
    this._raf = 0;
    this._requestStill();
  }
  _qualityName() {
    const q = this._config?.quality;
    if (q === "cinema") return this._cinemaOff ? "high" : "cinema";
    if (q === "epic") return !this._epicOff && this._epic?.ready ? "epic" : "high";
    if (q === "low" || q === "medium" || q === "high") return q;
    return this._autoQuality || "medium";
  }

  _ensureRenderer() {
    if (this._renderer || this._glFailed || !this._els || !this._connected || this._visible !== true) return;
    const cap = maxGlContexts();
    if (ACTIVE_GL.size >= cap) {
      // Prefer evicting an off-screen card first; otherwise evict the oldest active card.
      let victim = null;
      for (const card of ACTIVE_GL) {
        if (card !== this && !card._visible) {
          victim = card;
          break;
        }
      }
      if (!victim) {
        for (const card of ACTIVE_GL) {
          if (card !== this) {
            victim = card;
            break;
          }
        }
      }
      if (victim) victim._releaseRenderer();
    }
    const r = new SkyRenderer(this._els.canvas, {
      webgl2: this._qualityName() === "cinema",
      onLost: () => this._onContextLost(),
      onRestored: () => this._onContextRestored(),
    });
    if (!r.failed && !this._autoQuality) this._guessQuality(r);
    if (r.failed) {
      r.dispose();
      this._noGL();
      return;
    }
    this._renderer = r;
    this._syncEpic();
    ACTIVE_GL.delete(this);
    ACTIVE_GL.add(this);
    // Keep canvas-off until the first WebGL frame is actually drawn so the canvas never flashes blank.
    this._els.hero.classList.remove("nogl");
    const waitingEpic = this._config?.quality === "epic" && !this._epicOff && this._epic && !this._epic.ready && !r.software;
    if (waitingEpic) {
      // Hold off compiling the high-tier fallback for a short window so cached/fast Epic loads
      // open directly into volumetric clouds without flashing high + landscape silhouettes first.
      clearTimeout(this._epicWaitTimer);
      this._epicWaitTimer = setTimeout(() => {
        this._epicWaitTimer = 0;
        if (!this._connected || !this._renderer || this._renderer.program || this._epic?.ready) return;
        this._renderer.setQuality(this._qualityName());
        if (this._renderer.failed) {
          this._noGL();
          return;
        }
        this._layout();
        this._startLoop();
      }, 350);
      this._layout(true);
    } else {
      r.setQuality(this._qualityName());
      if (r.failed) {
        this._noGL();
        return;
      }
      this._layout();
    }
  }

  // Creates or disposes the EpicSky layer to match quality "epic" (hardware WebGL only). A layer
  // that fails to start stays off until the quality option changes; one that loses its context
  // is rebuilt by _onEpicLost().
  _syncEpic() {
    const want = this._config?.quality === "epic" && !this._epicOff && this._renderer && !this._renderer.software;
    if (!want) {
      clearTimeout(this._epicWaitTimer);
      this._epicWaitTimer = 0;
      if (this._epic) {
        this._epic.dispose();
        this._epic = null;
      }
      return;
    }
    if (this._epic) return;
    const epic = new EpicSky(this._els.hero, this._els.canvas);
    epic.onReady = () => {
      if (this._epic !== epic || !this._renderer) return;
      clearTimeout(this._epicWaitTimer);
      this._epicWaitTimer = 0;
      const hadHigh = Boolean(this._renderer.program) && !this._els.hero.classList.contains("canvas-off") && this._skyTarget && this._view.w > 0 && this._view.h > 0;
      if (hadHigh && !this._still) {
        // Snapshot a fresh high-tier frame into epic.fade so the handoff dissolves smoothly.
        this._paintSync();
        epic.dissolveFrom(this._els.canvas, 0.7);
      }
      this._renderer.setQuality(this._qualityName());
      if (this._renderer.failed) {
        this._noGL();
        return;
      }
      this._layout(true);
      this._paintSync();
      this._startLoop();
      if (this._still) this._requestStill();
    };
    epic.onFail = () => {
      if (this._epic !== epic) return;
      clearTimeout(this._epicWaitTimer);
      this._epicWaitTimer = 0;
      this._epicOff = true;
      this._syncEpic();
      if (this._renderer && !this._renderer.program) {
        this._renderer.setQuality(this._qualityName());
        if (this._renderer.failed) {
          this._noGL();
          return;
        }
        this._layout();
        this._startLoop();
      }
    };
    epic.onLost = () => {
      if (this._epic === epic) this._onEpicLost();
    };
    this._epic = epic;
  }

  // The browser dropped the epic layer's WebGL context (a GPU reset, memory pressure or the
  // context limit). The sky falls back to high at once and a new layer starts on a fresh canvas
  // after a pause. Three losses less than a minute apart leave epic off until the quality option
  // changes.
  _onEpicLost() {
    this._epic.dispose();
    this._epic = null;
    const now = performance.now();
    this._epicLost = now - (this._epicLostAt ?? -Infinity) < 60000 ? (this._epicLost || 0) + 1 : 1;
    this._epicLostAt = now;
    if (this._epicLost >= 3) this._epicOff = true;
    if (this._renderer) {
      this._renderer.setQuality(this._qualityName());
      this._layout();
      this._requestStill();
    }
    clearTimeout(this._epicTimer);
    if (this._epicOff) return;
    this._epicTimer = setTimeout(() => {
      // A lost main context rebuilds the renderer, and the epic layer with it.
      if (this._connected && this._renderer && !this._renderer.lost) this._syncEpic();
    }, 1200);
  }

  _releaseRenderer() {
    clearTimeout(this._releaseTimer);
    clearTimeout(this._recoverTimer);
    clearTimeout(this._epicTimer);
    clearTimeout(this._epicWaitTimer);
    this._epicWaitTimer = 0;
    cancelAnimationFrame(this._raf);
    this._raf = 0;
    ACTIVE_GL.delete(this);
    this._epic?.dispose();
    this._epic = null;
    if (this._renderer) {
      this._renderer.dispose();
      this._renderer = null;
      this._sky = null;
      // dispose() calls loseContext(), permanently marking the canvas lost; swap in a fresh element.
      if (this._els?.canvas) {
        const canvas = document.createElement("canvas");
        canvas.setAttribute("aria-hidden", "true");
        this._els.canvas.replaceWith(canvas);
        this._els.canvas = canvas;
      }
    }
    this._els?.hero.classList.add("canvas-off");
    this._paintFallback();
  }

  _onContextLost() {
    cancelAnimationFrame(this._raf);
    this._raf = 0;
    this._els?.hero.classList.add("canvas-off");
    this._paintFallback();
    // If the browser does not auto-restore (e.g. context-limit eviction), rebuild on a fresh canvas.
    clearTimeout(this._recoverTimer);
    this._recoverTimer = setTimeout(() => {
      if (!this._connected || !this._renderer?.lost) return;
      // Give up only on repeated losses less than a minute apart, not on a few over many days.
      const now = performance.now();
      this._lostCount = now - (this._lostAt ?? -Infinity) < 60000 ? (this._lostCount || 0) + 1 : 1;
      this._lostAt = now;
      if (this._lostCount > 3) {
        this._releaseRenderer();
        this._noGL();
        return;
      }
      this._releaseRenderer();
      if (this._visible === true) {
        this._ensureRenderer();
        this._requestStill();
        this._startLoop();
      }
    }, 1200);
  }

  _onContextRestored() {
    clearTimeout(this._recoverTimer);
    this._lostCount = 0;
    if (!this._renderer || this._renderer.failed) {
      this._noGL();
      return;
    }
    this._layout();
    this._requestStill();
    this._startLoop();
  }

  _noGL() {
    this._glFailed = true;
    this._releaseRenderer();
    this._els?.hero.classList.add("nogl");
    this._paintFallback();
  }

  _paintFallback() {
    const s = this._skyTarget;
    if (!this._els || !s) return;
    const k = s.exposure;
    this._els.hero.style.background = `linear-gradient(to bottom, ${linCss(s.zenith, k)}, ${linCss(s.horizon, k)} calc(100% - var(--cw-ground) - 20px), ${linCss(s.ridge, k * 0.75)} calc(100% - var(--cw-ground)))`;
  }

  _layout(deferPaint) {
    if (!this._els) return false;
    const hero = this._els.hero;
    const w = hero.clientWidth;
    const h = hero.clientHeight;
    if (!w || !h) return false;
    let ground = this._ground;
    // Height of the foreground crest above the bottom edge, in px.
    let crest = ground + 9;
    // Choose wall panel sub-layout based on viewport aspect ratio and height.
    const kiosk = !!this._kiosk;
    const split = kiosk && (w >= 1000 || (w >= 820 && h < 760));
    this._els.wrap.classList.toggle("tall", kiosk && h > w * 1.15);
    this._els.wrap.classList.toggle("split", split);
    this._els.wrap.classList.toggle("compact", kiosk && (split ? h < 480 : h < 720));
    if (this._kiosk) {
      // Compute ground band height from deck offsetTop rather than getBoundingClientRect
      // so parent CSS transforms (e.g. scaled demo frames) do not skew sky framing.
      ground = clamp(Math.round(h - this._els.deck.offsetTop), 12, h * 0.8);
      if (ground !== this._kioskGround) {
        this._kioskGround = ground;
        this._els.card.style.setProperty("--cw-ground", `${ground}px`);
      }
      this._fitSky(Math.max(120, Math.round(h - ground - 96)));
      // The foreground meadow starts behind the forecast sheet (or below the deck when the
      // sheet is hidden), so the metric chips float over the sky and the ridges instead of
      // over a strip of ground that reads as a box behind them.
      const deck = this._els.deck;
      const panel = this._els.panel;
      const below = panel.hidden ? deck.offsetTop + deck.offsetHeight : deck.offsetTop + panel.offsetTop;
      crest = clamp(Math.round(h - below - 30), 12, ground + 9);
    } else if (this._showClock && this._hass) {
      const compact = w < 460;
      if (compact !== this._clockCompact) this._updateClock(this._lastFocus);
    }
    const range = 1.1;
    const f = (ground + 0.18 * (h - ground)) / h;
    const hMin = -f * range;
    const pxh = range / h;
    const hfov = clamp(range * (w / h), 1.1, 2.9);
    const front = hMin + crest * pxh;
    const prev = this._view;
    const hfovChanged = Math.abs(hfov - prev.hfov) > 0.005;
    const viewChanged = hfovChanged || Math.abs(hMin - prev.hMin) > 0.002 || Math.abs(front - prev.front) > 0.002;
    this._view = { w, h, hfov, hMin, hMax: hMin + range, front };
    const resized = Boolean(this._renderer?.resize(w, h));
    const epicResized = Boolean(this._epic?.resize(w, h));
    if (hfovChanged && this._skyInput) {
      this._skyInput.hfov = hfov;
      this._skyTarget = buildSkyTarget(this._skyInput);
    }
    const needsPaint = resized || epicResized || viewChanged || this._els.hero.classList.contains("canvas-off");
    if (!deferPaint && needsPaint) return this._paintSync();
    return needsPaint;
  }

  // The clock is sized from the sky left above the deck. On short skies the clock and the
  // weather block can still need more than that and run into the metric chips, so the free
  // height is narrowed until the overlay fits, by halving the range a few times.
  _fitSky(free) {
    const apply = (v) => {
      if (v === this._kioskSkyFree) return;
      this._kioskSkyFree = v;
      this._els.card.style.setProperty("--cw-sky-free", `${v}px`);
    };
    // The overlay's bottom padding is the deck's room, so measure where its blocks end
    // against the top of that padding rather than against its scroll height.
    const ov = this._els.overlay;
    const pad = parseFloat(getComputedStyle(ov).paddingBottom) || 0;
    const overflows = (v) => {
      apply(v);
      let bottom = 0;
      for (const el of ov.children) bottom = Math.max(bottom, el.offsetTop + el.offsetHeight);
      return bottom > ov.clientHeight - pad + 1;
    };
    if (!overflows(free)) return;
    let lo = 40;
    let hi = free;
    for (let i = 0; i < 6 && hi - lo > 2; i++) {
      const mid = Math.round((lo + hi) / 2);
      if (overflows(mid)) hi = mid;
      else lo = mid;
    }
    apply(lo);
  }

  _setSkyTarget(f, forcePaint) {
    const m = this._model;
    const v = f.v;
    let cond = v.cond;
    if (NO_VALUE.has(cond) || !cond) cond = m.hourly[0]?.cond || "partlycloudy";
    const input = {
      t: f.t,
      lat: m.lat,
      lon: m.lon,
      hfov: this._view.hfov,
      cond,
      cloud: v.cloud,
      precip: convertUnit(v.precip, m.units.precip, "mm", "length"),
      windMs: windToMs(v.wind, m.units.wind),
      bearing: v.bearing,
      tempC: toCelsius(v.temp, m.units.temp),
      // Set while the forecast is browsed rather than showing the live weather.
      browsing: f.kind !== "now",
    };
    this._skyInput = input;
    this._skyTarget = buildSkyTarget(input);
    this._targetStamp = performance.now();
    // Scale readability veil with daylight using the sky model's twilight transition (-4 deg to -13 deg).
    const veil = (1 - smooth(-4, -13, this._skyTarget.altDeg)).toFixed(2);
    if (veil !== this._veil) {
      const firstVeil = this._veil === undefined;
      this._veil = veil;
      this._els.card.style.setProperty("--cw-veil", veil);
      if (firstVeil) {
        requestAnimationFrame(() => {
          if (this._connected && this._els) this._els.wrap.classList.add("veil-ready");
        });
      }
    }
    this._paintFallback();
    if (forcePaint || this._els.hero.classList.contains("canvas-off")) this._paintSync();
    else this._requestStill();
    this._startLoop();
  }

  // Synchronously paints the current sky so canvas resizes and initial reveal never flash blank.
  _paintSync() {
    if (!this._connected || !this._renderer || this._renderer.failed || this._renderer.lost || !this._skyTarget || !this._view.w || !this._view.h) return false;
    return this._frame(0, this._still);
  }

  _requestStill() {
    if (!this._still || !this._renderer || this._stillPending) return;
    this._stillPending = true;
    requestAnimationFrame(() => {
      this._stillPending = false;
      this._frame(0, true);
    });
  }

  _shouldRun() {
    return this._connected && !this._still && !document.hidden && this._visible === true && this._renderer && !this._renderer.failed && !this._renderer.lost && this._skyTarget;
  }

  _startLoop() {
    if (this._raf || !this._shouldRun()) return;
    this._lastTs = 0;
    this._raf = requestAnimationFrame(this._tick);
  }

  _tick(ts) {
    this._raf = 0;
    if (!this._shouldRun()) return;
    this._raf = requestAnimationFrame(this._tick);
    const q = QUALITY[this._renderer.quality] || QUALITY.medium;
    const minDt = 1000 / q.fps;
    if (!this._lastTs) this._lastTs = ts - minDt;
    const elapsed = ts - this._lastTs;
    if (elapsed < minDt - 2) return;
    this._lastTs = ts;
    this._watchPerf(elapsed, minDt);
    this._frame(Math.min(elapsed / 1000, 0.1), false);
  }

  // EMA frame-time watchdog for quality "auto" and "cinema": steps down from medium to low,
  // lite, and still frames (or drops cinema once to high) when frame times exceed budget for >3 s.
  // Auto tries a richer tier again later, see _stepUp().
  // Epic is never stepped down: it is an explicit choice, and a stuttering sky is the cue to pick
  // another tier.
  _watchPerf(elapsed, minDt) {
    const cinema = this._renderer.quality === "cinema";
    if (this._config.quality && this._config.quality !== "auto" && !cinema) return;
    const p = this._perf;
    p.ema = p.ema ? p.ema * 0.92 + elapsed * 0.08 : elapsed;
    if (p.ema > minDt * 1.7 && elapsed < 500) p.slowFor += elapsed;
    else p.slowFor = Math.max(0, p.slowFor - elapsed * 0.5);
    if (p.slowFor > 3000) {
      p.ema = 0;
      p.slowFor = 0;
      if (cinema) {
        this._cinemaOff = true;
        this._renderer.setQuality("high");
        this._layout();
        return;
      }
      if (this._raised) this._upFails = (this._upFails || 0) + 1;
      this._raised = false;
      this._planStepUp();
      const next = { high: "medium", medium: "low", low: "lite" }[this._qualityName()];
      if (!next) {
        this._goStill();
        return;
      }
      this._autoQuality = next;
      this._renderer.setQuality(next);
      this._layout();
    } else if (!p.slowFor) this._stepUp();
  }

  _planStepUp() {
    this._upAt = performance.now() + Math.min(STEP_UP_MS * 4 ** (this._upFails || 0), STEP_UP_MAX_MS);
  }

  // Undoes one step down once its pause is over, so a busy page load does not leave the sky on a
  // low tier, or on still frames, for good. Never goes past the tier auto started from.
  _stepUp() {
    if (!this._upAt || performance.now() < this._upAt || document.hidden) return;
    if (!this._renderer || this._renderer.lost || this._visible !== true) return;
    if (this._perfStill) {
      this._perfStill = false;
      this._syncStill();
    } else {
      const next = AUTO_TIERS[AUTO_TIERS.indexOf(this._autoQuality) + 1];
      if (!next || this._autoQuality === this._autoMax) {
        this._upAt = 0;
        return;
      }
      this._autoQuality = next;
      this._renderer.setQuality(next);
      if (this._renderer.failed) {
        this._noGL();
        return;
      }
      this._layout();
    }
    this._perf = { ema: 0, slowFor: 0 };
    this._raised = true;
    this._planStepUp();
    this._startLoop();
  }

  _frame(dt, snap) {
    const tgt = this._skyTarget;
    if (!tgt || !this._renderer) return;
    if (!snap && this._focusKind === "now" && performance.now() - this._targetStamp > 30000 && this._model) {
      this._updateFocus(true);
    }
    let s = this._sky;
    if (!s || snap) {
      s = this._sky = JSON.parse(JSON.stringify(this._skyTarget));
    } else {
      const k = 1 - Math.exp(-dt * 5);
      const kw = 1 - Math.exp(-dt * 2.5);
      for (const key of SKY_VEC3) s[key] = v3mix(s[key], this._skyTarget[key], k);
      s.sunDir = v3norm(s.sunDir);
      s.moonDir = v3norm(s.moonDir);
      s.lightDir = v3norm(s.lightDir);
      for (const key of SKY_FLOAT) s[key] = lerp(s[key], this._skyTarget[key], key === "rain" || key === "snow" || key === "hail" ? kw : k);
      s.moonPhase += wrapPi(this._skyTarget.moonPhase - s.moonPhase) * k;
      s.slant = lerp(s.slant, this._skyTarget.slant, kw);
      s.lightning = lerp(s.lightning, this._skyTarget.lightning, kw);
      s.windSpeed = lerp(s.windSpeed, this._skyTarget.windSpeed, kw);
      s.windDir = [lerp(s.windDir[0], this._skyTarget.windDir[0], kw), lerp(s.windDir[1], this._skyTarget.windDir[1], kw)];
    }
    this._time = (this._time + dt) % 100000;
    this._wind[0] = (this._wind[0] + s.windDir[0] * s.windSpeed * dt) % 4096;
    this._wind[1] = (this._wind[1] + s.windDir[1] * s.windSpeed * dt) % 4096;
    this._stepLightning(dt, s.lightning);
    const kp = snap ? 1 : 1 - Math.exp(-dt * 4);
    this._par = [lerp(this._par[0], this._parTarget[0], kp), lerp(this._par[1], this._parTarget[1], kp)];
    const v = this._view;
    const L = this._flash;
    const epic = this._epic?.ready && this._renderer.quality === "epic" ? this._epic : null;
    epic?.draw(s, v, this._skyInput, dt, snap);
    const drawn = this._renderer.draw(s, {
      time: this._time,
      wind: this._wind,
      flash: L.v,
      flashAz: L.az,
      bolt: L.bolt,
      boltSeed: L.seed,
      hfov: v.hfov,
      hMin: v.hMin,
      hMax: v.hMax,
      front: v.front,
      par: this._par,
      scenery: SCENERY[this._config.scenery] ?? 1,
      snap,
      epicHz: epic?.hz,
    });
    if (drawn && this._els?.hero.classList.contains("canvas-off")) {
      this._els.hero.classList.remove("canvas-off");
    }
    return Boolean(drawn);
  }

  _stepLightning(dt, amount) {
    const L = this._flash;
    if (amount > 0.3 && !this._still) {
      L.next -= dt;
      if (L.next <= 0) {
        L.t = 0;
        L.az = (Math.random() - 0.5) * this._view.hfov * 0.75;
        L.hasBolt = Math.random() < 0.65;
        L.seed = Math.random() * 100;
        L.next = (2.2 + Math.random() * 6) / amount;
      }
    }
    L.t += dt;
    const env = L.t < 0.05 ? 1 : L.t < 0.1 ? 0.25 : L.t < 0.17 ? 0.85 : Math.exp(-(L.t - 0.17) * 9);
    L.v = L.t > 1.2 ? 0 : env * Math.min(amount, 1);
    L.bolt = L.hasBolt && L.t < 0.28 ? env : 0;
  }
}

// ---- 95-editor.js ----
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

// ---- 99-register.js ----
// Defer custom element registration until Home Assistant initializes its element
// registry; registering too early can trigger "Custom element doesn't exist" errors.

const defineCielo = () => {
  const registry = window.customElements;
  if (!registry.get(CARD_TYPE)) registry.define(CARD_TYPE, CieloWeatherCard);
  if (!registry.get(EDITOR_TYPE)) registry.define(EDITOR_TYPE, CieloWeatherCardEditor);
};

if (window.customElements.get("home-assistant") || window.customElements.get("hc-main")) {
  defineCielo();
} else {
  Promise.race([
    window.customElements.whenDefined("home-assistant"),
    window.customElements.whenDefined("hc-main"),
    new Promise((resolve) => setTimeout(resolve, 30000)),
  ]).then(defineCielo);
}

window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === CARD_TYPE)) {
  window.customCards.push({
    type: CARD_TYPE,
    name: "Cielo Weather Card",
    description: "A living sky for any weather entity, with astronomical sun and moon tracking, volumetric clouds, precipitation, and an interactive forecast.",
    preview: true,
    documentationURL: "https://github.com/fabioscarparo/cielo-weather-card",
  });
}

console.info(`%c CIELO-WEATHER-CARD %c ${VERSION} `, "color: #fff; background: #3a72c3; font-weight: 500", "");

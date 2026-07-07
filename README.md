# India Crop Atlas 🌾

An interactive, educational atlas of crops, plants, soils and climate across
every Indian state and union territory — built for students, teachers,
farmers and researchers.

Explore an interactive map of India, click any state to see its climate,
soils, irrigation and full crop list, search for a crop to see everywhere it
grows, toggle colour-coded "crop belt" layers, compare two states side by
side, and test your knowledge in Quiz Mode.

## Tech stack

100% open-source, no proprietary APIs or paid keys required:

- **React 18 + Vite** — app shell and build tooling
- **Tailwind CSS** — styling, with a custom "Field Ledger" design system
- **Leaflet.js + react-leaflet** — the interactive map
- **OpenStreetMap** tile layer — map imagery, no Google Maps
- **GeoJSON** boundaries — state/UT polygons, dissolved and simplified from
  the public [`udit-001/india-maps-data`](https://github.com/udit-001/india-maps-data)
  district dataset (itself derived from Survey of India-aligned open sources)
- **lucide-react** — icon set

All agricultural data lives in plain JSON files (`src/data/*.json`) so it can
be edited or replaced without touching any component code.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

To build a production bundle:

```bash
npm run build
npm run preview   # serve the built dist/ folder locally
```

## Project structure

```
india-crop-atlas/
├── public/
│   └── india-states.geojson.json   # state/UT boundaries, fetched lazily by the map
├── scripts/                         # data AUTHORING source (see "Extending the data")
│   ├── cropLibrary.mjs              # one entry per crop/plant, reused across states
│   ├── states.mjs                   # one entry per state/UT: climate, soil, crop refs
│   ├── cropBelts.mjs                # map-layer definitions (Rice Belt, Cotton Belt, …)
│   ├── quizQuestions.mjs            # Quiz Mode question bank
│   └── build-data.mjs               # compiles the above into src/data/*.json
├── src/
│   ├── data/                        # GENERATED JSON consumed by the app — do not hand-edit
│   ├── components/
│   │   ├── Header.jsx                Top bar: logo, search, compare/quiz/theme buttons
│   │   ├── SearchBar.jsx             Live search across states and crops
│   │   ├── MapView.jsx               Leaflet map: hover, click, belt colouring
│   │   ├── ControlsPanel.jsx         Crop-layer legend + category filters (side drawer)
│   │   ├── StatePanel.jsx            State detail "specimen card" side panel
│   │   ├── CropModal.jsx             Full educational detail for one crop
│   │   ├── CompareDrawer.jsx         Two-state side-by-side comparison table
│   │   ├── Quiz.jsx                  Quiz Mode overlay (MCQ + map-click questions)
│   │   └── Stamp.jsx                 Shared "ink stamp" badge + category icons
│   ├── hooks/useTheme.js            Light/dark mode persistence
│   ├── utils/atlasData.js           Search, filtering, crop/state lookups
│   ├── App.jsx                       Top-level state and layout wiring
│   ├── main.jsx / index.css
├── tailwind.config.js               Design tokens (palette, type, motion)
└── vite.config.js
```

## Extending the data

**Do not hand-edit files in `src/data/` — they are generated.** Instead:

1. Add or edit a crop in `scripts/cropLibrary.mjs` (its biology, uses, season —
   written once, reused everywhere it grows).
2. Reference that crop's id from any state's category list in
   `scripts/states.mjs`, along with the districts where it's a local product.
3. Optionally add the state to a layer in `scripts/cropBelts.mjs`, or add new
   questions to `scripts/quizQuestions.mjs`.
4. Regenerate the static data the app reads:

   ```bash
   node scripts/build-data.mjs
   ```

   The script sanity-checks that every crop id referenced by a state actually
   exists in the library before writing anything.

This structure makes it straightforward to plug in future datasets — ICAR
crop calendars, National Horticulture Board production statistics, real
rainfall/soil map layers, or agricultural export data — by extending the
same JSON shapes.

### Data provenance

Sample data was written to reflect widely known, publicly documented
agricultural facts about each state (dominant crops, climate zones, soil
types) in the spirit of open sources such as ICAR, the National Horticulture
Board, the Ministry of Agriculture & Farmers Welfare, and FAOSTAT. Sixteen
major agricultural states have detailed multi-category crop records; the
remaining states/UTs have a working baseline entry flagged for extension —
every state is fully searchable, filterable and clickable on the map
regardless.

## Feature guide

- **Map** — click any state or UT to open its detail panel; hover shows its
  name; zoom and pan are smooth and touch-friendly.
- **Search** — type a crop, fruit, spice, flower or state name for instant
  results; picking a crop opens its full educational detail, picking a state
  opens (and highlights) it on the map.
- **Filters** — toggle any crop category (cereals, pulses, spices, …) or
  "Organic farming" to highlight every matching state at once.
- **Crop layers** — colour the whole map by belt (Rice, Wheat, Cotton, Tea,
  Coffee, Millet, Sugarcane, Spice, Fruit, Vegetable), with an inline legend.
- **Compare** — pick any two states for a side-by-side table of climate,
  rainfall, soil, irrigation, forest cover and major crop categories.
- **Quiz Mode** — a 12-question mix of multiple-choice and click-the-map
  questions, with instant feedback, explanations and a running score.
- **Light/dark mode** — persisted across visits, respects
  `prefers-color-scheme` on first launch, and keeps visible keyboard focus
  throughout.

## Performance notes

- The GeoJSON boundary file is fetched lazily by `MapView` only once the map
  mounts, rather than bundled into the initial JS payload.
- Leaflet and react-leaflet are split into their own chunk (see
  `vite.config.js`) so the app shell paints before the map library loads.
- The boundary file itself was dissolved from a 750-feature district dataset
  down to 36 state/UT polygons and simplified with `mapshaper`, shrinking it
  from tens of megabytes to ~37 KB.

## Accessibility

- All interactive elements are real `<button>`/`<select>` elements reachable
  by keyboard, with a visible focus ring (`:focus-visible`) in both themes.
- `prefers-reduced-motion` is respected — animations collapse to near-zero
  duration for users who request it.
- Map tooltips and panels use sufficient color contrast in both light and
  dark themes.

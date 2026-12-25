# NAU Web Example · React

Fern Stationery is a fictional React catalogue. Its [Vue counterpart](https://github.com/pedromagalhaes/nau-web-example-vue) uses the same content, layout and search behaviour. Search for ` INK ` to filter by name, then `coffee` to see the empty state. Clear the search to recover the three products.

Use Node 24.15.0 and pnpm 12.30.1. Install with `pnpm install --frozen-lockfile`, then run `pnpm dev`. Run the checks in AGENTS.md in order. The browser tests use the production build and require Chromium.

The [example controller](https://github.com/pedromagalhaes/nau-controller-example) selects the react/web profile. Keep delivery and model credentials outside this repository.

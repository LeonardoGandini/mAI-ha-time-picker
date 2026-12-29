# Development

[Back to the main page](../README.md)

## Manual install

1. Copy `dist/mai-ha-time-picker.js` to `/config/www/`.
2. Settings > Dashboards > three-dot menu > **Resources** > Add `/local/mai-ha-time-picker.js?v=1` as a **JavaScript module**.
3. Reload the browser. When you replace the file, raise the number after `?v=` and reload again.

## Working on the card

```bash
npm install
npm start      # rebuilds on save, serves http://127.0.0.1:5100
npm test       # unit tests
npm run build  # typecheck, test, minified build to dist/
```

- **Playground:** open `http://127.0.0.1:5100/dev/`. It runs the card against a fake Home Assistant: a mock sections grid, a gallery of layouts, and a YAML box with the visual editor's color picker that render as you type. No Home Assistant needed.
- **Live in Home Assistant:** while `npm start` runs, add `http://127.0.0.1:5100/dist/mai-ha-time-picker.js` as a dashboard resource (on the same machine) and reload.

### Source layout

| File                           | What it does                                         |
| ------------------------------ | ---------------------------------------------------- |
| `src/mai-ha-time-picker.ts`    | The card: rendering, interactions, fitting, service calls |
| `src/styles.ts`                | All CSS and the `--mtp-*` variables                  |
| `src/config.ts`                | Options, defaults and validation                     |
| `src/colors.ts`                | Color names, hex and contrast                        |
| `src/time.ts`                  | Time math (stepping, 12/24 h, parsing)               |
| `src/editor.ts`                | Visual editor, including the color picker            |
| `dev/index.html`               | Playground with a fake Home Assistant                |

## Releasing

1. Bump `version` in `package.json` and `src/version.ts`, and add what is new to `CHANGELOG.md`.
2. `npm run build` and commit, including `dist/`.
3. `git tag v0.3.2 && git push origin main v0.3.2`, or on GitHub: **Releases > Draft a new release**, create tag `v0.3.2`, **Publish release**.

The release workflow builds the card and attaches it. The Marketplace (HACS before Home Assistant 2026.11) shows the release as the new version.

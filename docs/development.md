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

## Versions

Every push to `main` goes out with its own number, and GitHub does the work: it tests and builds the card, raises the number at the end (0.3.2, 0.3.3, 0.3.4) and makes the release. The Marketplace (HACS before Home Assistant 2026.11) then shows an update.

- **Say what's new:** write it under `## Next` at the top of the [changelog](../CHANGELOG.md), in words for people who use the card. If the heading isn't there, add it. GitHub turns "Next" into the number and the date, and shows your lines with the update. Without them it takes the titles of the commits.
- **Something bigger?** Raise the number yourself, from 0.3.4 to 0.4.0: `npm version 0.4.0 --no-git-tag-version`, and the same in `src/version.ts`. That number goes out as it is.
- **Pull before you push again.** The number comes back as a commit of its own.

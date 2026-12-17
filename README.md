# mAI HA Time Picker

> [!WARNING]
> **Testing project, built with AI.** This card is an experiment, written almost entirely by AI. Expect rough edges and breaking changes between versions, and don't rely on it for anything important yet.
>
> Built with Claudio :)

A Home Assistant dashboard card for setting `input_datetime` and `time` entities, built around flexible layout.

- **Arrangement:** fields in a row, a column, or a grid.
- **Controls:** arrows, +/- buttons, a scroll wheel, or a plain input. Vertical or horizontal. Set one style for all fields or a different style per field.
- **Header:** name and icon on top, bottom, start or end, as plain text or a colored bar. Icon before, after or above the name.
- **Field labels:** hidden, above, below, at the start or at the end of each field.
- **AM/PM:** stacked, inline, or a single toggle.
- **Fits any card size:** in the sections view the fields scale to the space you give the card, so it never spills into other cards.
- **Colors:** pick from Home Assistant's palette, use the full color picker, or type a hex value. Text stays readable on any background.
- Hold a button to repeat, scroll or drag wheels, type values, use the keyboard.
- Visual editor included.

![Preview](docs/preview.png)

Inspired by [GeorgeSG/lovelace-time-picker-card](https://github.com/GeorgeSG/lovelace-time-picker-card). This is a separate card with its own config, so both can be installed side by side.

## Install

### HACS (custom repository)

1. HACS > three-dot menu > **Custom repositories**.
2. Add `https://github.com/LeonardoGandini/mAI-ha-time-picker`, type **Dashboard**.
3. Download **mAI HA Time Picker** and reload the browser.

### Manual

1. Copy `dist/mai-ha-time-picker.js` to `/config/www/`.
2. Settings > Dashboards > three-dot menu > **Resources** > Add `/local/mai-ha-time-picker.js` as a **JavaScript module**.
3. Reload the browser.

Requires Home Assistant 2024.11 or newer.

## Entities

- `input_datetime` helpers with **time** enabled (time only, or date and time: the date is kept).
- `time` entities from integrations.

## Examples

```yaml
type: custom:mai-ha-time-picker
entity: input_datetime.wake_up
```

```yaml
type: custom:mai-ha-time-picker
entity: input_datetime.wake_up
hour_mode: 12
controls: wheel
labels: below
header:
  style: bar
  align: center
```

```yaml
type: custom:mai-ha-time-picker
entity: input_datetime.sprinkler
show_seconds: true
layout:
  arrangement: column
  align: stretch
controls: buttons
labels: start
```

```yaml
type: custom:mai-ha-time-picker
entity: input_datetime.lights_off
controls:
  style: buttons
  hour: wheel
labels: above
header:
  position: bottom
  align: center
```

`controls`, `labels` and `header` accept a short form: `controls: wheel` is the same as `controls: { style: wheel }`.

## Options

| Option         | Type               | Default         | Description                                                                 |
| -------------- | ------------------ | --------------- | --------------------------------------------------------------------------- |
| `entity`       | string             | **required**    | `input_datetime` (with time) or `time` entity                               |
| `name`         | string             | entity name     | Card name. Structured names work on HA 2026.4+                              |
| `icon`         | string             | entity icon     | Header icon                                                                 |
| `hour_mode`    | `12` / `24`        | `24`            | `12` adds an AM/PM control                                                  |
| `show_seconds` | boolean            | `false`         | Show the seconds field                                                      |
| `link_values`  | boolean            | `false`         | Carry over: 11:55 + 5 min gives 12:00 instead of 11:00                      |
| `delay`        | number (ms)        | `0`             | Wait before sending a change to Home Assistant                              |
| `steps`        | object             |                 | `hour` (1), `minute` (5), `second` (5): how much one step moves             |
| `color`        | color              | theme primary   | Main color. See [Colors](#colors)                                           |
| `colors`       | object             |                 | Colors for individual parts. See [Colors](#colors)                          |
| `layout`       | object             |                 | See below                                                                   |
| `controls`     | object / string    |                 | See below                                                                   |
| `labels`       | object / string    |                 | See below                                                                   |
| `header`       | object / string    |                 | See below                                                                   |
| `tap_action`   | action             | `more-info`     | Action when tapping the header                                              |
| `hold_action`  | action             | `none`          | Action when holding the header                                              |

### `layout`

| Option        | Values                                    | Default  | Description                                                          |
| ------------- | ----------------------------------------- | -------- | -------------------------------------------------------------------- |
| `arrangement` | `row`, `column`, `grid`                   | `row`    | How the fields are placed                                            |
| `columns`     | 1 to 4                                    | `2`      | Columns in `grid`                                                    |
| `align`       | `start`, `center`, `end`, `stretch`       | `center` | Where the fields sit. `stretch` spreads them across the card         |
| `separator`   | any text, or `none`                       | `:`      | Shown between fields in `row`                                        |
| `period`      | `auto`, `stacked`, `inline`, `toggle`     | `auto`   | AM/PM style. `auto` stacks it next to tall controls in a row         |
| `fit`         | `shrink`, `fill`, `none`                  | `shrink` | Scale the fields to the card size. See [Card size](#card-size)       |
| `compact`     | boolean                                   | `false`  | Smaller padding and gaps                                             |
| `embedded`    | boolean                                   | `false`  | No card background, border or padding (for stacks and other cards)  |

### `controls`

| Option                       | Values                                   | Default  | Description                                                                 |
| ---------------------------- | ---------------------------------------- | -------- | --------------------------------------------------------------------------- |
| `style`                      | `arrows`, `buttons`, `wheel`, `input`    | `arrows` | Control style for all fields                                                |
| `direction`                  | `auto`, `vertical`, `horizontal`         | `auto`   | Controls above/below or beside the value. `auto`: beside in `column`, above/below otherwise |
| `hour`, `minute`, `second`   | same as `style`                          |          | Different style for one field                                               |

Wheel: scroll with a mouse or trackpad, drag, tap the value above or below, or use the arrow keys.
Arrows and buttons: hold to repeat. Values can also be typed, and arrow keys work in a focused value.

### `labels`

| Option                                | Values                                         | Default                          |
| ------------------------------------- | ---------------------------------------------- | -------------------------------- |
| `position`                            | `hidden`, `above`, `below`, `start`, `end`     | `hidden`                         |
| `hour`, `minute`, `second`, `period`  | text                                           | `Hours`, `Minutes`, `Seconds`, empty |

### `header`

| Option      | Values                                       | Default |
| ----------- | -------------------------------------------- | ------- |
| `position`  | `top`, `bottom`, `start`, `end`, `hidden`    | `top`   |
| `style`     | `plain`, `bar`                               | `plain` |
| `align`     | `start`, `center`, `end`                     | `start` |
| `icon`      | `start`, `end`, `top`, `hidden`              | `start` |
| `show_name` | boolean                                      | `true`  |

### Card size

In the sections view, the card fills the space you give it in the **Layout** tab and the fields scale to fit:

- **Height:** by default the card is as tall as its content. Set a number of rows and the fields shrink to fit that height.
- **Width:** a narrow card (for example 3 or 6 columns) shrinks the fields instead of overflowing.
- Padding and gaps tighten as space gets short. Below 45% the card clips instead of overlapping other cards.

`layout.fit`:

- `shrink` (default): scale down when needed, never above normal size.
- `fill`: also scale up to fill big cards (wall tablets, large rows).
- `none`: always normal size.

For short cards (1 or 2 rows), a header at the side (`header: start`) or no header (`header: hidden`) leaves more room for the digits.

### Colors

In the visual editor, **Color** has Home Assistant's palette, a full color picker (click the swatch) and a field where you can type a hex value. **More colors** holds the rest.

A color can be:

- a Home Assistant color name: `primary`, `accent`, `red`, `pink`, `purple`, `deep-purple`, `indigo`, `blue`, `light-blue`, `cyan`, `teal`, `green`, `light-green`, `lime`, `yellow`, `amber`, `orange`, `deep-orange`, `brown`, `grey`, `blue-grey`, `black`, `white`. These follow your theme.
- hex: `'#ff9800'` or `ff9800` (quote it in YAML when it starts with `#`)
- `[r, g, b]`, or any CSS color like `rgb(255 152 0)` or `tomato`

| Option              | What it colors                                                                 |
| ------------------- | ------------------------------------------------------------------------------ |
| `color`             | Value highlights, wheel band, active AM/PM, focus rings, header bar            |
| `colors.text`       | The digits                                                                     |
| `colors.controls`   | Arrows, +/- buttons and the neighbor values in a wheel                         |
| `colors.header`     | Header bar background (`style: bar`), or the name (`style: plain`)            |
| `colors.icon`       | Header icon                                                                    |
| `colors.background` | Card background. Text colors flip to light or dark to stay readable            |

Text on the main color and on the header bar switches between white and dark automatically.

```yaml
type: custom:mai-ha-time-picker
entity: input_datetime.wake_up
color: '#ffb300'
colors:
  background: '#15171c'
  text: white
  controls: '#7d8596'
  icon: amber
```

## Styling

Set these in a theme, with [card-mod](https://github.com/thomasloven/lovelace-card-mod), or on any parent element.

| Variable                   | Default                                   |
| -------------------------- | ----------------------------------------- |
| `--mtp-font-size`          | `1.6rem` (value digits)                   |
| `--mtp-gap`                | `8px` (between fields)                    |
| `--mtp-card-padding`       | `16px` (`8px` when compact)               |
| `--mtp-value-background`   | main color at 14%                         |
| `--mtp-value-color`        | `--primary-text-color`                    |
| `--mtp-value-radius`       | `10px`                                    |
| `--mtp-value-padding`      | `0.2em 0.35em`                            |
| `--mtp-control-size`       | `36px` (button hit area)                  |
| `--mtp-control-color`      | `--secondary-text-color`                  |
| `--mtp-button-background`  | text color at 6%                          |
| `--mtp-accent-color`       | `--primary-color` (focus, active AM/PM)   |
| `--mtp-on-accent-color`    | `--text-primary-color`                    |
| `--mtp-label-color`        | `--secondary-text-color`                  |
| `--mtp-label-size`         | `0.75rem`                                 |
| `--mtp-label-width`        | `5em` (labels beside fields in a column)  |
| `--mtp-header-background`  | main color (bar style)                    |
| `--mtp-header-color`       | `--text-primary-color` (bar style)        |
| `--mtp-header-text-color`  | `--primary-text-color` (plain style)      |
| `--mtp-header-font-size`   | `1rem`                                    |
| `--mtp-header-gap`         | `12px` (header to fields)                 |
| `--mtp-icon-color`         | `--state-icon-color`                      |
| `--mtp-icon-size`          | `24px`                                    |
| `--mtp-wheel-item-size`    | `1.5em` (row height in a wheel)           |
| `--mtp-wheel-item-width`   | `2ch + 0.7em` (item width, horizontal wheel) |

card-mod example:

```yaml
card_mod:
  style: |
    :host {
      --mtp-font-size: 2.4rem;
      --mtp-value-radius: 50%;
      --mtp-accent-color: #ff9800;
    }
```

## Development

```bash
npm install
npm start      # rebuilds on save, serves http://127.0.0.1:5100
npm test       # unit tests
npm run build  # typecheck, test, minified build to dist/
```

- **Playground:** open `http://127.0.0.1:5100/dev/`. It runs the card against a fake Home Assistant: a gallery of layouts plus a YAML box that renders as you type. No Home Assistant needed.
- **Live in Home Assistant:** while `npm start` runs, add `http://127.0.0.1:5100/dist/mai-ha-time-picker.js` as a dashboard resource (on the same machine) and reload.

### Source layout

| File                              | What it does                                         |
| --------------------------------- | ---------------------------------------------------- |
| `src/mai-ha-time-picker.ts`    | The card: rendering, interactions, service calls     |
| `src/styles.ts`                   | All CSS and the `--mtp-*` variables                  |
| `src/config.ts`                   | Options, defaults and validation                     |
| `src/time.ts`                     | Time math (stepping, 12/24 h, parsing)               |
| `src/editor.ts`                   | Visual editor                                        |
| `dev/index.html`                  | Playground with a fake Home Assistant                |

### Releasing

1. Bump `version` in `package.json` and `src/version.ts`.
2. `npm run build` and commit, including `dist/`.
3. Publish a release, either way:
   - `git tag v0.3.0 && git push origin main v0.3.0`
   - or on GitHub: **Releases > Draft a new release**, create tag `v0.3.0`, **Publish release**.

   The release workflow builds the card and attaches it. HACS shows the release as the new version.

## License

MIT

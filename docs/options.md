# Options and YAML examples

You don't need this page to use the card: everything here is also in the visual editor. It's for people who prefer YAML.

[Back to the main page](../README.md)

## Entities

- Time helpers (`input_datetime` with time on). Helpers with date and time keep their date.
- `time` entities from integrations, like the alarm time of a device.

## Examples

The simplest card:

```yaml
type: custom:mai-ha-time-picker
entity: input_datetime.wake_up
```

Scroll wheel with AM and PM, under a colored bar:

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

A column with plus and minus buttons, labels on the left and seconds:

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

A wheel for the hours, buttons for the minutes, name at the bottom:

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

Big digits that fill a large card, for a wall tablet:

```yaml
type: custom:mai-ha-time-picker
entity: input_datetime.wake_up
controls: wheel
layout:
  fit: fill
header: hidden
grid_options:
  columns: 12
  rows: 4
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
| `fit`         | `shrink`, `fill`, `none`                  | `shrink` | Scale the fields to the card size. See [How it works](how-it-works.md#card-size)       |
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

## Colors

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

Text on the main color and on the header bar switches between white and dark automatically. More in [How it works](how-it-works.md#colors).

Amber on a dark card:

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

## Styling with CSS variables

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

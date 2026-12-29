<img src="https://raw.githubusercontent.com/LeonardoGandini/mAI-ha-time-picker/main/docs/icon.png" width="96" alt="Time picker card icon">

# mAI HA Time Picker

> [!WARNING]
> **Testing project, built with AI.** This card is an experiment, written almost entirely by AI. Expect rough edges and breaking changes between versions, and don't rely on it for anything important yet.
>
> Built with Claudio :)

**Set times your way.** A Home Assistant card for alarms, schedules and anything else that runs at a set time, with the look and layout up to you.

![Three versions of the card: a scroll wheel with AM and PM under a blue bar, plus and minus buttons in a column, and a dark card in amber](https://raw.githubusercontent.com/LeonardoGandini/mAI-ha-time-picker/main/docs/preview.png)

- **Your layout.** Hours and minutes in a row, a column or a grid, with the name and labels wherever you like.
- **Your controls.** Arrows, plus and minus buttons, a scroll wheel you can spin or drag, or just type the time.
- **Your colors.** Pick from Home Assistant's palette or use any hex color. The text stays readable on its own.
- **It fits.** Make the card small or large on your dashboard and the time scales with it, without spilling over other cards.

## Pick your controls

![The same time with arrows, plus and minus buttons, a scroll wheel and typed values](https://raw.githubusercontent.com/LeonardoGandini/mAI-ha-time-picker/main/docs/controls.png)

Use one style for everything, or mix them: a wheel for the hours and buttons for the minutes.

## Make it yours

![Six cards with different layouts and colors: a side bar, a grid with AM and PM, the name at the bottom, a compact row, wheels in a column and a single AM/PM toggle](https://raw.githubusercontent.com/LeonardoGandini/mAI-ha-time-picker/main/docs/layouts.png)

Choose the layout, controls, labels and colors in the visual editor. **No code needed.**

<!-- ha-marketplace:exclude-start -->

## Install

[![Open in the Home Assistant Marketplace](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=LeonardoGandini&repository=mAI-ha-time-picker&category=plugin)

1. Click the button and install the card. Home Assistant may ask you to connect your GitHub account first.
2. Reload your browser.
3. Add **mAI HA Time Picker** to a dashboard and choose a time.

If the button doesn't work, go to **Settings > Marketplace > Add from link** and paste this page's address. Before Home Assistant 2026.11 the Marketplace was called HACS: there, open the three-dot menu, choose **Custom repositories** and add the address as type **Dashboard**.

<!-- ha-marketplace:exclude-end -->

It works with time helpers (**Settings > Devices & services > Helpers > Date and/or time**) and with the time settings of your devices, like the alarm of a coffee machine. Written for Home Assistant 2024.11 or newer.

## Want to know more?

- [What's new](CHANGELOG.md) in each version
- [All options and YAML examples](docs/options.md)
- [How it works](docs/how-it-works.md)
- [Development and manual install](docs/development.md)

Inspired by [Lovelace Time Picker Card](https://github.com/GeorgeSG/lovelace-time-picker-card). MIT license.

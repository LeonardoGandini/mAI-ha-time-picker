# How it works

[Back to the main page](../README.md)

## Setting the time

- **When changes are sent:** a tap or a typed value goes to Home Assistant right away. Holding a button or spinning a wheel sends only the last value, half a second after you stop, and dragging a wheel sends it when you let go. The **Delay** option waits longer.
- **Carry over:** off by default, so 11:55 plus 5 minutes gives 11:00. Turn it on and it gives 12:00.
- **Typing:** a value that doesn't fit the field, like 75 minutes, snaps back. In 12-hour mode, typing an hour keeps AM or PM.
- **Wheel:** scroll with a mouse or trackpad, drag it, tap the number above or below, or use the arrow keys.
- **Arrows and buttons:** hold one to keep going.
- **Unavailable devices:** the card shows dashes and can't be changed until the device is back.

## Card size

In the sections view, the card fills the space you give it in the **Layout** tab:

- **Height:** by default the card is as tall as its content. Set a number of rows and the time shrinks to fit.
- **Width:** a narrow card, for example 3 or 6 columns, shrinks the time instead of overflowing.
- Padding and gaps tighten as space gets short. Below 45% of the normal size the card clips instead of overlapping other cards.
- **Fit to card size** in the editor: **shrink** (the default) only scales down, **fill** also scales up for big cards like a wall tablet, **none** always keeps the normal size.

For short cards (1 or 2 rows), putting the name at the side or hiding it leaves more room for the time.

## Colors

- **Palette colors** follow your theme, so they change if your theme defines them differently.
- **Readable text:** text on the main color and on a colored header bar switches between white and dark, whichever reads better. Yellow, amber or lime get dark text, most others white.
- **Card background:** with a custom background, the name, labels and controls switch to light or dark text too.

import { css } from 'lit';

/**
 * Public theme variables are --mtp-*. Set them in a theme, with card-mod, or on any
 * ancestor. Internally each one is read once into a private --_* variable.
 */
export const cardStyles = css`
  :host {
    /* --_s is the fit scale (set by the card); every size inside the fields uses it. */
    --_s: 1;
    /* Padding and gaps around the fields tighten too, but only down to half. */
    --_chrome: clamp(0.5, var(--_s), 1);
    --_gap: calc(var(--mtp-gap, 8px) * var(--_s));
    --_pad: calc(var(--mtp-card-padding, 16px) * var(--_chrome));
    --_font: calc(var(--mtp-font-size, 1.6rem) * var(--_s));
    --_value-bg: var(--mtp-value-background, color-mix(in srgb, var(--_accent) 14%, transparent));
    --_value-color: var(--mtp-value-color, var(--primary-text-color, #212121));
    --_value-radius: calc(var(--mtp-value-radius, 10px) * var(--_s));
    --_value-pad: var(--mtp-value-padding, 0.2em 0.35em);
    --_control-color: var(--mtp-control-color, var(--secondary-text-color, #727272));
    --_control-size: calc(var(--mtp-control-size, 36px) * var(--_s));
    --_button-bg: var(--mtp-button-background, rgba(var(--rgb-primary-text-color, 33, 33, 33), 0.06));
    --_accent: var(--mtp-accent-color, var(--primary-color, #03a9f4));
    --_on-accent: var(--mtp-on-accent-color, var(--text-primary-color, #fff));
    --_label-color: var(--mtp-label-color, var(--secondary-text-color, #727272));
    --_label-size: calc(var(--mtp-label-size, 0.75rem) * var(--_s));
    --_header-bg: var(--mtp-header-background, var(--_accent));
    --_header-color: var(--mtp-header-color, var(--_on-accent));
    --_radius: var(--ha-card-border-radius, 12px);
    --_wheel-item: var(--mtp-wheel-item-size, 1.5em);
    --_wheel-item-w: var(--mtp-wheel-item-width, calc(2ch + 0.7em));
    display: block;
    height: 100%;
  }

  /* Never spill into neighboring cards: the fields scale down to fit instead. */
  ha-card {
    height: 100%;
    overflow: hidden;
    box-sizing: border-box;
  }

  ha-card.embedded {
    background: none;
    border: none;
    box-shadow: none;
  }

  /* ---------- Card frame and header placement ---------- */

  .card {
    display: flex;
    flex-direction: column;
    height: 100%;
    box-sizing: border-box;
  }

  .card.compact {
    --_pad: calc(var(--mtp-card-padding, 8px) * var(--_chrome));
    --_gap: calc(var(--mtp-gap, 4px) * var(--_s));
  }

  .card.embedded {
    --_pad: 0px;
  }

  .card.pos-start,
  .card.pos-end {
    flex-direction: row;
  }

  .card.hs-plain {
    padding: var(--_pad);
    gap: calc(var(--mtp-header-gap, 12px) * var(--_chrome));
  }

  .card.hs-plain.pos-start,
  .card.hs-plain.pos-end {
    align-items: center;
    gap: calc(var(--mtp-header-gap, 16px) * var(--_chrome));
  }

  .card.hs-bar .picker {
    padding: var(--_pad);
  }

  .picker {
    flex: 1 1 auto;
    min-width: 0;
    min-height: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  .header {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
    font-size: var(--mtp-header-font-size, 1rem);
    font-weight: 500;
    line-height: 1.3;
    color: var(--mtp-header-text-color, var(--primary-text-color, #212121));
    -webkit-tap-highlight-color: transparent;
  }

  .header[role='button'] {
    cursor: pointer;
  }

  .header:focus-visible {
    outline: 2px solid var(--_accent);
    outline-offset: 2px;
    border-radius: 4px;
  }

  .header.align-start {
    justify-content: flex-start;
    text-align: start;
  }
  .header.align-center {
    justify-content: center;
    text-align: center;
  }
  .header.align-end {
    justify-content: flex-end;
    text-align: end;
  }

  .header.icon-end .header-icon {
    order: 1;
  }

  .header.icon-top {
    flex-direction: column;
    gap: 4px;
  }
  .header.icon-top.align-start {
    align-items: flex-start;
  }
  .header.icon-top.align-center {
    align-items: center;
  }
  .header.icon-top.align-end {
    align-items: flex-end;
  }

  .pos-start > .header,
  .pos-end > .header {
    flex: 0 1 auto;
    max-width: 45%;
  }

  .name {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .header-icon {
    flex: none;
    --mdc-icon-size: var(--mtp-icon-size, 24px);
    color: var(--mtp-icon-color, var(--state-icon-color, var(--paper-item-icon-color, #44739e)));
  }

  .header.style-bar {
    background: var(--_header-bg);
    color: var(--_header-color);
    padding: calc(12px * var(--_chrome)) var(--_pad);
  }
  .header.style-bar .header-icon {
    color: inherit;
  }
  .pos-top > .header.style-bar {
    border-radius: calc(var(--_radius) - 1px) calc(var(--_radius) - 1px) 0 0;
  }
  .pos-bottom > .header.style-bar {
    border-radius: 0 0 calc(var(--_radius) - 1px) calc(var(--_radius) - 1px);
  }
  .pos-start > .header.style-bar {
    border-radius: calc(var(--_radius) - 1px) 0 0 calc(var(--_radius) - 1px);
  }
  .pos-end > .header.style-bar {
    border-radius: 0 calc(var(--_radius) - 1px) calc(var(--_radius) - 1px) 0;
  }
  .embedded > .header.style-bar {
    border-radius: var(--_value-radius);
  }

  /* ---------- Field arrangement ---------- */

  .fields {
    display: flex;
    gap: var(--_gap);
    font-variant-numeric: tabular-nums;
  }

  .fields.arr-row {
    flex-direction: row;
    align-items: stretch;
  }
  .arr-row.align-start {
    justify-content: flex-start;
  }
  .arr-row.align-center {
    justify-content: center;
  }
  .arr-row.align-end {
    justify-content: flex-end;
  }
  .arr-row.align-stretch {
    justify-content: space-between;
  }
  .arr-row.align-stretch > .field:not(.separator) {
    flex: 1 1 0;
  }

  .fields.arr-column {
    flex-direction: column;
  }
  .arr-column.align-start {
    align-items: flex-start;
  }
  .arr-column.align-center {
    align-items: center;
  }
  .arr-column.align-end {
    align-items: flex-end;
  }
  .arr-column.align-stretch {
    align-items: stretch;
  }
  .arr-column.align-stretch > .field {
    justify-content: space-between;
  }

  .fields.arr-grid {
    display: grid;
    grid-template-columns: repeat(var(--mtp-columns, 2), auto);
    justify-content: center;
    justify-items: center;
    align-items: center;
    column-gap: calc(var(--_gap) * 2);
  }
  .arr-grid.align-start {
    justify-content: start;
    justify-items: start;
  }
  .arr-grid.align-end {
    justify-content: end;
    justify-items: end;
  }
  .arr-grid.align-stretch {
    grid-template-columns: repeat(var(--mtp-columns, 2), minmax(0, 1fr));
  }

  /* ---------- One field: label + control ---------- */

  .field {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: calc(4px * var(--_s));
    min-width: 0;
  }

  .labels-below .field > .label {
    order: 1;
  }
  .labels-start .field,
  .labels-end .field {
    flex-direction: row;
    gap: calc(12px * var(--_s));
  }
  .labels-end .field > .label {
    order: 1;
  }

  .label {
    font-size: var(--_label-size);
    line-height: 1.2;
    font-weight: 500;
    letter-spacing: 0.02em;
    color: var(--_label-color);
    white-space: nowrap;
  }
  .arr-column.labels-start .label,
  .arr-column.labels-end .label {
    min-width: var(--mtp-label-width, 5em);
  }

  .separator .label {
    visibility: hidden;
  }
  .labels-start .separator .label,
  .labels-end .separator .label {
    display: none;
  }
  .separator .control {
    flex: 1 1 auto;
    font-size: var(--_font);
    font-weight: 500;
    line-height: 1;
    color: var(--_control-color);
  }

  .control {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 2px;
  }
  .control.vertical {
    flex-direction: column;
  }

  .unavailable .control {
    opacity: 0.45;
  }

  /* ---------- Value field ---------- */

  .value {
    appearance: none;
    -moz-appearance: textfield;
    box-sizing: content-box;
    width: 2ch;
    margin: 0;
    border: 0;
    padding: var(--_value-pad);
    border-radius: var(--_value-radius);
    background: var(--_value-bg);
    color: var(--_value-color);
    caret-color: var(--_accent);
    font: inherit;
    font-size: var(--_font);
    font-weight: 500;
    line-height: 1.2;
    text-align: center;
    font-variant-numeric: tabular-nums;
  }
  .value:focus {
    outline: 2px solid var(--_accent);
    outline-offset: 0;
  }
  .value:disabled {
    cursor: default;
  }

  /* ---------- Step buttons: arrows and +/- ---------- */

  .step {
    appearance: none;
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: var(--_control-size);
    height: var(--_control-size);
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: transparent;
    color: var(--_control-color);
    cursor: pointer;
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
    transition:
      background-color 0.15s,
      color 0.15s;
  }
  .step svg {
    width: 70%;
    height: 70%;
    fill: currentColor;
  }
  .step.buttons {
    background: var(--_button-bg);
  }
  .step.buttons svg {
    width: 55%;
    height: 55%;
  }
  .control.vertical .step.arrows {
    height: calc(var(--_control-size) * 0.8);
    border-radius: 999px;
  }
  .control:not(.vertical) .step.arrows {
    width: calc(var(--_control-size) * 0.8);
    border-radius: 999px;
  }
  .step:hover {
    background: var(--_button-bg);
    color: var(--_accent);
  }
  .step:active {
    background: color-mix(in srgb, var(--_accent) 22%, transparent);
  }
  .step:focus-visible {
    outline: 2px solid var(--_accent);
    outline-offset: 1px;
  }
  .step:disabled {
    cursor: default;
    background: transparent;
    color: var(--_control-color);
  }

  /* ---------- Scroll wheel ---------- */

  .wheel {
    position: relative;
    box-sizing: border-box;
    width: var(--_wheel-item-w);
    height: calc(var(--_wheel-item) * 3);
    overflow: hidden;
    font-size: var(--_font);
    font-weight: 500;
    line-height: 1;
    cursor: grab;
    user-select: none;
    -webkit-user-select: none;
    touch-action: none;
    border-radius: var(--_value-radius);
    -webkit-mask-image: linear-gradient(to bottom, transparent 0%, #000 30%, #000 70%, transparent 100%);
    mask-image: linear-gradient(to bottom, transparent 0%, #000 30%, #000 70%, transparent 100%);
    -webkit-tap-highlight-color: transparent;
  }
  .wheel.dragging {
    cursor: grabbing;
  }
  .wheel::before {
    content: '';
    position: absolute;
    inset: var(--_wheel-item) 0;
    border-radius: var(--_value-radius);
    background: var(--_value-bg);
  }
  .wheel:focus-visible {
    outline: none;
  }
  .wheel:focus-visible::before {
    box-shadow: inset 0 0 0 2px var(--_accent);
  }
  .wheel-track {
    position: relative;
    display: flex;
    flex-direction: column;
    transform: translateY(calc(-1 * var(--_wheel-item) + var(--mtp-wheel-offset, 0px)));
  }
  .wheel:not(.dragging) .wheel-track {
    transition: transform 0.16s ease-out;
  }
  .wheel-item {
    flex: none;
    display: flex;
    align-items: center;
    justify-content: center;
    height: var(--_wheel-item);
    color: var(--_control-color);
    opacity: 0.6;
    transform: scale(0.78);
  }
  .wheel-item.current {
    color: var(--_value-color);
    opacity: 1;
    transform: none;
  }

  .wheel.horizontal {
    width: calc(var(--_wheel-item-w) * 3);
    height: var(--_wheel-item);
    touch-action: pan-y;
    -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 30%, #000 70%, transparent 100%);
    mask-image: linear-gradient(to right, transparent 0%, #000 30%, #000 70%, transparent 100%);
  }
  .wheel.horizontal::before {
    inset: 0 var(--_wheel-item-w);
  }
  .wheel.horizontal .wheel-track {
    flex-direction: row;
    height: 100%;
    transform: translateX(calc(-1 * var(--_wheel-item-w) + var(--mtp-wheel-offset, 0px)));
  }
  .wheel.horizontal .wheel-item {
    width: var(--_wheel-item-w);
    height: 100%;
  }
  .wheel[aria-disabled='true'] {
    cursor: default;
  }

  /* ---------- AM / PM ---------- */

  .period-group {
    display: flex;
    overflow: hidden;
    border-radius: var(--_value-radius);
    background: var(--_button-bg);
  }
  .period-group.stacked {
    flex-direction: column;
  }
  .period-btn {
    appearance: none;
    margin: 0;
    border: 0;
    padding: 0.45em 0.7em;
    background: transparent;
    color: var(--_control-color);
    font: inherit;
    font-size: calc(0.85rem * var(--_s));
    font-weight: 600;
    letter-spacing: 0.04em;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    transition:
      background-color 0.15s,
      color 0.15s;
  }
  .period-btn.active {
    background: var(--_accent);
    color: var(--_on-accent);
  }
  .period-btn.toggle {
    border-radius: var(--_value-radius);
  }
  .period-btn:focus-visible {
    outline: 2px solid var(--_accent);
    outline-offset: -2px;
  }
  .period-btn:disabled {
    cursor: default;
  }

  /* ---------- Warnings ---------- */

  .warning {
    padding: 12px 16px;
    color: var(--error-color, #db4437);
    font-size: 0.9rem;
  }
`;

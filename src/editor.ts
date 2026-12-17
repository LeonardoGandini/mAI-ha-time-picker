import { css, html, LitElement, nothing, TemplateResult } from 'lit';
import { live } from 'lit/directives/live.js';
import { ColorKey, ColorValue, HA_COLORS, toCssColor, toHex } from './colors';
import {
  ALIGNS,
  ARRANGEMENTS,
  CardConfig,
  CONTROL_DIRECTIONS,
  CONTROL_STYLES,
  expandShorthands,
  HEADER_ALIGNS,
  HEADER_POSITIONS,
  HEADER_STYLES,
  ICON_POSITIONS,
  LABEL_POSITIONS,
  PERIOD_STYLES,
  FIT_MODES,
} from './config';
import type { ColorsConfig } from './config';
import type { Hass } from './mai-ha-time-picker';

type Schema = Record<string, unknown>;

const LABELS: Record<string, string> = {
  entity: 'Entity (input_datetime or time)',
  name: 'Name',
  icon: 'Icon',
  hour_mode: 'Clock',
  show_seconds: 'Show seconds',
  link_values: 'Carry over (11:55 + 5 min = 12:00)',
  delay: 'Delay before sending',
  arrangement: 'Arrangement',
  columns: 'Grid columns',
  align: 'Alignment',
  separator: 'Separator (row only)',
  period: 'AM/PM style',
  fit: 'Fit to card size',
  embedded: 'Embedded (no card background)',
  compact: 'Compact spacing',
  style: 'Style',
  direction: 'Direction',
  position: 'Position',
  show_name: 'Show name',
  tap_action: 'Tap action',
  hold_action: 'Hold action',
};

const LABELS_BY_GROUP: Record<string, Record<string, string>> = {
  steps: { hour: 'Hour step', minute: 'Minute step', second: 'Second step' },
  controls: { hour: 'Hours style (override)', minute: 'Minutes style (override)', second: 'Seconds style (override)' },
  labels: { hour: 'Hours label', minute: 'Minutes label', second: 'Seconds label', period: 'AM/PM label' },
  header: { icon: 'Icon position', style: 'Style', align: 'Alignment' },
};

const FALLBACK: Record<string, string> = { hour: 'Hours', minute: 'Minutes', second: 'Seconds' };

const select = (options: readonly string[]): Schema => ({
  select: { mode: 'dropdown', options: options.map((value) => ({ value, label: value })) },
});

const stepSchema = (name: string, max: number): Schema => ({
  name,
  selector: { number: { min: 1, max, step: 1, mode: 'box' } },
});

function supportsEntityNameSelector(hass?: Hass): boolean {
  const [major, minor] = (hass?.config?.version ?? '').split('.').map(Number);
  return major > 2025 || (major === 2025 && minor >= 11);
}

const schema = (hass?: Hass): Schema[] => [
  { name: 'entity', required: true, selector: { entity: { domain: ['input_datetime', 'time'] } } },
  supportsEntityNameSelector(hass)
    ? { name: 'name', selector: { entity_name: {} }, context: { entity: 'entity' } }
    : { name: 'name', selector: { text: {} } },
  { name: 'icon', selector: { icon: {} }, context: { icon_entity: 'entity' } },
  {
    type: 'grid',
    name: '',
    schema: [
      {
        name: 'hour_mode',
        selector: {
          select: {
            mode: 'dropdown',
            options: [
              { value: '24', label: '24-hour' },
              { value: '12', label: '12-hour (AM/PM)' },
            ],
          },
        },
      },
      { name: 'delay', selector: { number: { min: 0, max: 5000, step: 50, mode: 'box', unit_of_measurement: 'ms' } } },
      { name: 'show_seconds', selector: { boolean: {} } },
      { name: 'link_values', selector: { boolean: {} } },
    ],
  },
  {
    type: 'expandable',
    name: 'layout',
    title: 'Layout',
    icon: 'mdi:view-grid-outline',
    schema: [
      {
        type: 'grid',
        name: '',
        schema: [
          { name: 'arrangement', selector: select(ARRANGEMENTS) },
          { name: 'columns', selector: { number: { min: 1, max: 4, step: 1, mode: 'box' } } },
          { name: 'align', selector: select(ALIGNS) },
          { name: 'period', selector: select(PERIOD_STYLES) },
          { name: 'fit', selector: select(FIT_MODES) },
          {
            name: 'separator',
            selector: {
              select: {
                mode: 'dropdown',
                custom_value: true,
                options: [':', '.', 'h', 'none'].map((value) => ({ value, label: value })),
              },
            },
          },
        ],
      },
      { name: 'compact', selector: { boolean: {} } },
      { name: 'embedded', selector: { boolean: {} } },
    ],
  },
  {
    type: 'expandable',
    name: 'controls',
    title: 'Controls',
    icon: 'mdi:gesture-tap-button',
    schema: [
      {
        type: 'grid',
        name: '',
        schema: [
          { name: 'style', selector: select(CONTROL_STYLES) },
          { name: 'direction', selector: select(CONTROL_DIRECTIONS) },
          { name: 'hour', selector: select(CONTROL_STYLES) },
          { name: 'minute', selector: select(CONTROL_STYLES) },
          { name: 'second', selector: select(CONTROL_STYLES) },
        ],
      },
    ],
  },
  {
    type: 'expandable',
    name: 'labels',
    title: 'Field labels',
    icon: 'mdi:label-outline',
    schema: [
      { name: 'position', selector: select(LABEL_POSITIONS) },
      {
        type: 'grid',
        name: '',
        schema: [
          { name: 'hour', selector: { text: {} } },
          { name: 'minute', selector: { text: {} } },
          { name: 'second', selector: { text: {} } },
          { name: 'period', selector: { text: {} } },
        ],
      },
    ],
  },
  {
    type: 'expandable',
    name: 'header',
    title: 'Header (name and icon)',
    icon: 'mdi:page-layout-header',
    schema: [
      {
        type: 'grid',
        name: '',
        schema: [
          { name: 'position', selector: select(HEADER_POSITIONS) },
          { name: 'style', selector: select(HEADER_STYLES) },
          { name: 'align', selector: select(HEADER_ALIGNS) },
          { name: 'icon', selector: select(ICON_POSITIONS) },
        ],
      },
      { name: 'show_name', selector: { boolean: {} } },
    ],
  },
  {
    type: 'expandable',
    name: 'steps',
    title: 'Steps',
    icon: 'mdi:debug-step-over',
    schema: [{ type: 'grid', name: '', schema: [stepSchema('hour', 23), stepSchema('minute', 59), stepSchema('second', 59)] }],
  },
  {
    type: 'expandable',
    title: 'Interactions',
    icon: 'mdi:gesture-tap',
    schema: [
      { name: 'tap_action', selector: { ui_action: { default_action: 'more-info' } } },
      { name: 'hold_action', selector: { ui_action: { default_action: 'none' } } },
    ],
  },
];

/** Removes empty values so the YAML stays short. */
function clean<T>(value: T): T {
  if (Array.isArray(value) || typeof value !== 'object' || value === null) return value;
  const out: Record<string, unknown> = {};
  for (const [key, v] of Object.entries(value)) {
    if (v === undefined || v === null || v === '') continue;
    const cleaned = clean(v);
    if (typeof cleaned === 'object' && cleaned !== null && !Array.isArray(cleaned) && Object.keys(cleaned).length === 0) continue;
    out[key] = cleaned;
  }
  return out as T;
}

const COLOR_ROWS: { key: Exclude<ColorKey, 'accent'>; label: string; hint: string }[] = [
  { key: 'text', label: 'Digits', hint: 'The numbers' },
  { key: 'controls', label: 'Controls', hint: 'Arrows, +/- and wheel neighbors' },
  { key: 'header', label: 'Header', hint: 'Bar background, or name color when plain' },
  { key: 'icon', label: 'Icon', hint: 'Header icon' },
  { key: 'background', label: 'Card background', hint: 'Text colors adjust to stay readable' },
];

export class MaiHaTimePickerEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _invalid: { state: true },
  };

  declare hass?: Hass;
  declare private _config?: CardConfig;
  declare private _invalid: Partial<Record<ColorKey, boolean>>;

  constructor() {
    super();
    this._invalid = {};
  }

  setConfig(config: CardConfig): void {
    const next = expandShorthands(config);
    // One place for the main color: `color`. Older or hand-written forms are folded in.
    if (typeof next.colors === 'string') {
      next.color = next.color ?? next.colors;
      delete next.colors;
    } else if (next.colors && next.colors.accent !== undefined) {
      const { accent, ...rest } = next.colors;
      next.color = next.color ?? accent;
      next.colors = rest;
    }
    this._config = next;
  }

  private computeLabel = (item: { name: string }, _data: unknown, options?: { path?: string[] }): string => {
    // Nested expandables pass their names as `path`. Older HA versions pass nothing,
    // so fall back to the plain labels.
    const path = options?.path ?? [];
    const group = path[path.length - 1];
    return (group && LABELS_BY_GROUP[group]?.[item.name]) ?? LABELS[item.name] ?? FALLBACK[item.name] ?? item.name;
  };

  private dispatch(next: CardConfig): void {
    const config = clean(next);
    this._config = config;
    this.dispatchEvent(new CustomEvent('config-changed', { detail: { config }, bubbles: true, composed: true }));
  }

  private valueChanged(ev: CustomEvent): void {
    ev.stopPropagation();
    const value = { ...this._config, ...ev.detail.value } as CardConfig;
    if (value.hour_mode !== undefined) value.hour_mode = Number(value.hour_mode) as 12 | 24;
    this.dispatch(value);
  }

  // ---------- Colors ----------

  private getColor(key: ColorKey): ColorValue | undefined {
    if (key === 'accent') return this._config?.color;
    const group = this._config?.colors;
    return typeof group === 'object' ? group[key] : undefined;
  }

  private setColor(key: ColorKey, value: ColorValue | undefined): void {
    if (!this._config) return;
    this._invalid = { ...this._invalid, [key]: false };
    const next: CardConfig = { ...this._config };
    if (key === 'accent') {
      next.color = value;
    } else {
      const group: ColorsConfig = typeof next.colors === 'object' ? { ...next.colors } : {};
      group[key] = value;
      next.colors = group;
    }
    this.dispatch(next);
  }

  /** Typed values: hex with or without #, a palette name, rgb(), or any CSS color. */
  private onColorText(key: ColorKey, ev: Event): void {
    const input = ev.target as HTMLInputElement;
    const text = input.value.trim();
    if (!text) {
      this.setColor(key, undefined);
      return;
    }
    let cssValue: string | undefined;
    try {
      cssValue = toCssColor(text);
    } catch {
      cssValue = undefined;
    }
    const valid = !!cssValue && (typeof CSS === 'undefined' || CSS.supports('color', cssValue));
    if (!valid) {
      this._invalid = { ...this._invalid, [key]: true };
      return;
    }
    const isHex = /^#?[0-9a-f]{3,8}$/i.test(text);
    this.setColor(key, isHex ? (text.startsWith('#') ? text : `#${text}`).toLowerCase() : text);
  }

  private renderColorField(key: ColorKey, label: string, hint: string, presets: boolean): TemplateResult {
    const raw = this.getColor(key);
    const text = Array.isArray(raw) ? toHex(raw) ?? '' : (raw ?? '');
    let swatch: string | undefined;
    try {
      swatch = toCssColor(raw);
    } catch {
      swatch = undefined;
    }
    const selectedName = typeof raw === 'string' ? raw.toLowerCase() : '';

    return html`<div class="color-field">
      <div class="color-head">
        <span class="color-label">${label}</span>
        <span class="color-hint">${hint}</span>
      </div>
      <div class="color-inputs">
        <label class="swatch ${swatch ? '' : 'empty'}" style=${swatch ? `--swatch: ${swatch}` : ''} title="Open color picker">
          <input
            type="color"
            aria-label="${label} color picker"
            .value=${live(toHex(raw) ?? '#888888')}
            @input=${(ev: Event) => this.setColor(key, (ev.target as HTMLInputElement).value)}
          />
        </label>
        <input
          class=${this._invalid[key] ? 'hex invalid' : 'hex'}
          type="text"
          spellcheck="false"
          autocomplete="off"
          aria-label="${label} color value"
          placeholder="Theme default"
          .value=${live(String(text))}
          @change=${(ev: Event) => this.onColorText(key, ev)}
          @keydown=${(ev: KeyboardEvent) => ev.key === 'Enter' && (ev.target as HTMLInputElement).blur()}
        />
        ${raw !== undefined
          ? html`<button class="reset" type="button" title="Back to theme default" aria-label="Reset ${label} color" @click=${() => this.setColor(key, undefined)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"></path></svg>
            </button>`
          : nothing}
      </div>
      ${presets
        ? html`<div class="presets" role="group" aria-label="Home Assistant colors">
            ${Object.entries(HA_COLORS).map(
              ([name, fallback]) =>
                html`<button
                  type="button"
                  class=${selectedName === name ? 'chip selected' : 'chip'}
                  style="--chip: var(${name === 'primary' ? '--primary-color' : name === 'accent' ? '--accent-color' : `--${name}-color`}, ${fallback})"
                  title=${name}
                  aria-label=${name}
                  aria-pressed=${selectedName === name}
                  @click=${() => this.setColor(key, name)}
                ></button>`,
            )}
          </div>`
        : nothing}
    </div>`;
  }

  private renderColors(): TemplateResult {
    const more = COLOR_ROWS.map((row) => this.renderColorField(row.key, row.label, row.hint, false));
    const setCount = COLOR_ROWS.filter((row) => this.getColor(row.key) !== undefined).length;
    const moreHeader = setCount ? `More colors (${setCount} set)` : 'More colors';
    return html`<div class="colors">
      ${this.renderColorField('accent', 'Color', 'Highlights, AM/PM, wheel band, header bar', true)}
      ${customElements.get('ha-expansion-panel')
        ? html`<ha-expansion-panel outlined .header=${moreHeader}><div class="more">${more}</div></ha-expansion-panel>`
        : html`<details class="fallback-panel"><summary>${moreHeader}</summary><div class="more">${more}</div></details>`}
    </div>`;
  }

  render(): TemplateResult | typeof nothing {
    if (!this._config) return nothing;
    const data = {
      ...this._config,
      hour_mode: this._config.hour_mode !== undefined ? String(this._config.hour_mode) : undefined,
    };
    const all = schema(this.hass);
    const form = (part: Schema[]) => html`<ha-form
      .hass=${this.hass}
      .data=${data}
      .schema=${part}
      .computeLabel=${this.computeLabel}
      @value-changed=${this.valueChanged}
    ></ha-form>`;
    // Basics, then colors, then the layout groups.
    return html`${form(all.slice(0, 4))}${this.renderColors()}${form(all.slice(4))}`;
  }

  static styles = css`
    :host {
      display: block;
    }
    .colors {
      display: flex;
      flex-direction: column;
      gap: 12px;
      margin: 24px 0;
    }
    .color-field {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .more {
      display: flex;
      flex-direction: column;
      gap: 16px;
      padding: 8px 0 4px;
    }
    .color-head {
      display: flex;
      align-items: baseline;
      gap: 8px;
      flex-wrap: wrap;
    }
    .color-label {
      font-weight: 500;
      color: var(--primary-text-color);
    }
    .color-hint {
      font-size: 0.85em;
      color: var(--secondary-text-color);
    }
    .color-inputs {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .swatch {
      position: relative;
      flex: none;
      width: 40px;
      height: 40px;
      border-radius: 10px;
      background: var(--swatch);
      box-shadow: inset 0 0 0 1px rgba(127, 127, 127, 0.35);
      cursor: pointer;
      overflow: hidden;
    }
    .swatch.empty {
      background:
        linear-gradient(135deg, transparent 46%, var(--error-color, #db4437) 46%, var(--error-color, #db4437) 54%, transparent 54%),
        var(--card-background-color, #fff);
    }
    .swatch input {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      opacity: 0;
      cursor: pointer;
      border: 0;
      padding: 0;
    }
    .swatch:focus-within {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }
    .hex {
      flex: 1 1 auto;
      min-width: 0;
      height: 40px;
      box-sizing: border-box;
      padding: 0 12px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.4));
      border-radius: 10px;
      background: var(--card-background-color, transparent);
      color: var(--primary-text-color);
      font: inherit;
      font-family: ui-monospace, Menlo, Consolas, monospace;
      font-size: 0.95em;
    }
    .hex:focus {
      outline: none;
      border-color: var(--primary-color);
      box-shadow: 0 0 0 1px var(--primary-color);
    }
    .hex.invalid {
      border-color: var(--error-color, #db4437);
      box-shadow: 0 0 0 1px var(--error-color, #db4437);
    }
    .reset {
      flex: none;
      width: 36px;
      height: 36px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: 0;
      border-radius: 50%;
      background: transparent;
      color: var(--secondary-text-color);
      cursor: pointer;
    }
    .reset:hover {
      background: rgba(127, 127, 127, 0.15);
      color: var(--primary-text-color);
    }
    .reset svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }
    .presets {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .chip {
      width: 24px;
      height: 24px;
      padding: 0;
      border: 0;
      border-radius: 50%;
      background: var(--chip);
      box-shadow: inset 0 0 0 1px rgba(127, 127, 127, 0.35);
      cursor: pointer;
      transition: transform 0.12s;
    }
    .chip:hover {
      transform: scale(1.12);
    }
    .chip.selected {
      box-shadow:
        0 0 0 2px var(--card-background-color, #fff),
        0 0 0 4px var(--primary-text-color);
    }
    .chip:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }
    .fallback-panel {
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.4));
      border-radius: 12px;
      padding: 12px 16px;
    }
    .fallback-panel summary {
      cursor: pointer;
      font-weight: 500;
    }
  `;
}

if (!customElements.get('mai-ha-time-picker-editor')) {
  customElements.define('mai-ha-time-picker-editor', MaiHaTimePickerEditor);
}

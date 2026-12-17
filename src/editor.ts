import { html, LitElement, nothing, TemplateResult } from 'lit';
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
} from './config';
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

export class MaiHaTimePickerEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
  };

  declare hass?: Hass;
  declare private _config?: CardConfig;

  setConfig(config: CardConfig): void {
    this._config = expandShorthands(config);
  }

  private computeLabel = (item: { name: string }, _data: unknown, options?: { path?: string[] }): string => {
    // Nested expandables pass their names as `path`. Older HA versions pass nothing,
    // so fall back to the plain labels.
    const path = options?.path ?? [];
    const group = path[path.length - 1];
    return (group && LABELS_BY_GROUP[group]?.[item.name]) ?? LABELS[item.name] ?? FALLBACK[item.name] ?? item.name;
  };

  private valueChanged(ev: CustomEvent): void {
    ev.stopPropagation();
    const value = { ...ev.detail.value } as CardConfig;
    if (value.hour_mode !== undefined) value.hour_mode = Number(value.hour_mode) as 12 | 24;
    const config = clean(value);
    this._config = config;
    this.dispatchEvent(new CustomEvent('config-changed', { detail: { config }, bubbles: true, composed: true }));
  }

  render(): TemplateResult | typeof nothing {
    if (!this._config) return nothing;
    const data = {
      ...this._config,
      hour_mode: this._config.hour_mode !== undefined ? String(this._config.hour_mode) : undefined,
    };
    return html`<ha-form
      .hass=${this.hass}
      .data=${data}
      .schema=${schema(this.hass)}
      .computeLabel=${this.computeLabel}
      @value-changed=${this.valueChanged}
    ></ha-form>`;
  }
}

if (!customElements.get('mai-ha-time-picker-editor')) {
  customElements.define('mai-ha-time-picker-editor', MaiHaTimePickerEditor);
}

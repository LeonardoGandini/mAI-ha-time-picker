import { ColorKey, COLOR_KEYS, ColorValue, toCssColor } from './colors';

/**
 * Card configuration: the YAML shape users write, the fully resolved shape the
 * card renders from, and the function that turns one into the other.
 */

export type Unit = 'hour' | 'minute' | 'second';
export const UNITS: Unit[] = ['hour', 'minute', 'second'];

export type ControlStyle = 'arrows' | 'buttons' | 'wheel' | 'input';
export type ControlDirection = 'vertical' | 'horizontal';
export type ControlDirectionOption = ControlDirection | 'auto';
export type Arrangement = 'row' | 'column' | 'grid';
export type Align = 'start' | 'center' | 'end' | 'stretch';
export type LabelPosition = 'hidden' | 'above' | 'below' | 'start' | 'end';
export type HeaderPosition = 'top' | 'bottom' | 'start' | 'end' | 'hidden';
export type HeaderStyle = 'plain' | 'bar';
export type HeaderAlign = 'start' | 'center' | 'end';
export type IconPosition = 'start' | 'end' | 'top' | 'hidden';
export type PeriodStyle = 'auto' | 'stacked' | 'inline' | 'toggle';
export type FitMode = 'shrink' | 'fill' | 'none';
export type HourMode = 12 | 24;

export const CONTROL_STYLES: ControlStyle[] = ['arrows', 'buttons', 'wheel', 'input'];
export const CONTROL_DIRECTIONS: ControlDirectionOption[] = ['auto', 'vertical', 'horizontal'];
export const ARRANGEMENTS: Arrangement[] = ['row', 'column', 'grid'];
export const ALIGNS: Align[] = ['start', 'center', 'end', 'stretch'];
export const LABEL_POSITIONS: LabelPosition[] = ['hidden', 'above', 'below', 'start', 'end'];
export const HEADER_POSITIONS: HeaderPosition[] = ['top', 'bottom', 'start', 'end', 'hidden'];
export const HEADER_STYLES: HeaderStyle[] = ['plain', 'bar'];
export const HEADER_ALIGNS: HeaderAlign[] = ['start', 'center', 'end'];
export const ICON_POSITIONS: IconPosition[] = ['start', 'end', 'top', 'hidden'];
export const PERIOD_STYLES: PeriodStyle[] = ['auto', 'stacked', 'inline', 'toggle'];
export const FIT_MODES: FitMode[] = ['shrink', 'fill', 'none'];

export interface ActionConfig {
  action: string;
  [key: string]: unknown;
}

/** A structured name (HA 2026.4+), or a plain string. */
export type EntityName = string | Record<string, unknown> | Record<string, unknown>[];

export interface ControlsConfig {
  style?: ControlStyle;
  direction?: ControlDirectionOption;
  hour?: ControlStyle;
  minute?: ControlStyle;
  second?: ControlStyle;
}

export interface LabelsConfig {
  position?: LabelPosition;
  hour?: string;
  minute?: string;
  second?: string;
  period?: string;
}

export interface HeaderConfig {
  position?: HeaderPosition;
  style?: HeaderStyle;
  align?: HeaderAlign;
  icon?: IconPosition;
  show_name?: boolean;
}

export interface LayoutConfig {
  arrangement?: Arrangement;
  columns?: number;
  align?: Align;
  separator?: string;
  period?: PeriodStyle;
  /** shrink: scale down to fit the card. fill: also scale up to fill it. none: never scale. */
  fit?: FitMode;
  embedded?: boolean;
  compact?: boolean;
}

export type ColorsConfig = Partial<Record<ColorKey, ColorValue>>;

/** What users write in YAML. Group options also accept a string shorthand. */
export interface CardConfig {
  type: string;
  entity: string;
  /** Main color. Same as colors.accent. */
  color?: ColorValue;
  colors?: ColorsConfig | string;
  name?: EntityName;
  icon?: string;
  hour_mode?: HourMode | '12' | '24';
  show_seconds?: boolean;
  link_values?: boolean;
  delay?: number;
  steps?: Partial<Record<Unit, number>>;
  layout?: LayoutConfig;
  controls?: ControlsConfig | ControlStyle;
  labels?: LabelsConfig | LabelPosition;
  header?: HeaderConfig | HeaderPosition;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
}

/** What the card renders from: every option filled in and validated. */
export interface ResolvedConfig {
  entity: string;
  name?: EntityName;
  icon?: string;
  hourMode: HourMode;
  showSeconds: boolean;
  linkValues: boolean;
  delay: number;
  steps: Record<Unit, number>;
  layout: Required<Omit<LayoutConfig, 'separator'>> & { separator: string };
  controls: { direction: ControlDirection; style: Record<Unit, ControlStyle> };
  labels: { position: LabelPosition; text: Record<Unit | 'period', string> };
  header: Required<HeaderConfig>;
  tapAction: ActionConfig;
  holdAction: ActionConfig;
  /** Raw color options (for contrast checks) and their CSS values. */
  colors: { raw: Partial<Record<ColorKey, ColorValue>>; css: Partial<Record<ColorKey, string>> };
}

export const DEFAULTS = {
  hourMode: 24 as HourMode,
  delay: 0,
  steps: { hour: 1, minute: 5, second: 5 },
  layout: {
    arrangement: 'row' as Arrangement,
    columns: 2,
    align: 'center' as Align,
    separator: ':',
    period: 'auto' as PeriodStyle,
    fit: 'shrink' as FitMode,
    embedded: false,
    compact: false,
  },
  controls: { style: 'arrows' as ControlStyle, direction: 'auto' as ControlDirectionOption },
  labels: {
    position: 'hidden' as LabelPosition,
    text: { hour: 'Hours', minute: 'Minutes', second: 'Seconds', period: '' },
  },
  header: {
    position: 'top' as HeaderPosition,
    style: 'plain' as HeaderStyle,
    align: 'start' as HeaderAlign,
    icon: 'start' as IconPosition,
    show_name: true,
  },
};

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

function pick<T extends string>(value: unknown, allowed: readonly T[], fallback: T, key: string): T {
  if (value === undefined || value === null || value === '') return fallback;
  if (allowed.includes(value as T)) return value as T;
  throw new Error(`Invalid ${key}: "${String(value)}". Use one of: ${allowed.join(', ')}`);
}

function positiveInt(value: unknown, fallback: number, key: string, max = Infinity): number {
  if (value === undefined || value === null || value === '') return fallback;
  const n = Number(value);
  if (!Number.isInteger(n) || n < 1 || n > max) {
    throw new Error(`Invalid ${key}: "${String(value)}". Use a whole number from 1 to ${max}`);
  }
  return n;
}

/** `auto` puts controls beside the value in a column (compact rows), above and below it otherwise. */
function resolveDirection(value: unknown, arrangement: Arrangement): ControlDirection {
  const option = pick(value, CONTROL_DIRECTIONS, DEFAULTS.controls.direction, 'controls.direction');
  if (option !== 'auto') return option;
  return arrangement === 'column' ? 'horizontal' : 'vertical';
}

/** Expands string shorthands (`controls: wheel`, `header: hidden`, `labels: below`). */
export function expandShorthands(config: CardConfig): CardConfig {
  const out: CardConfig = { ...config };
  if (typeof out.controls === 'string') out.controls = { style: out.controls };
  if (typeof out.labels === 'string') out.labels = { position: out.labels };
  if (typeof out.header === 'string') out.header = { position: out.header };
  return out;
}

export function resolveConfig(raw: CardConfig): ResolvedConfig {
  if (!isObject(raw)) throw new Error('Invalid configuration');
  if (!raw.entity || typeof raw.entity !== 'string') throw new Error('You must set an entity');

  const config = expandShorthands(raw);
  const layout: LayoutConfig = isObject(config.layout) ? config.layout : {};
  const controls = isObject(config.controls) ? (config.controls as ControlsConfig) : {};
  const labels = isObject(config.labels) ? (config.labels as LabelsConfig) : {};
  const header = isObject(config.header) ? (config.header as HeaderConfig) : {};
  const steps: Partial<Record<Unit, number>> = isObject(config.steps) ? config.steps : {};

  const colorsRaw: Partial<Record<ColorKey, ColorValue>> = {};
  const colorsCss: Partial<Record<ColorKey, string>> = {};
  const colorGroup: ColorsConfig = typeof config.colors === 'string' ? { accent: config.colors } : isObject(config.colors) ? config.colors : {};
  for (const key of COLOR_KEYS) {
    const raw = key === 'accent' ? (config.color ?? colorGroup.accent) : colorGroup[key];
    let css: string | undefined;
    try {
      css = toCssColor(raw);
    } catch {
      throw new Error(`Invalid ${key === 'accent' ? 'color' : `colors.${key}`}: use a name like orange, a hex like #ff9800, or [r, g, b]`);
    }
    if (css && raw !== undefined) {
      colorsRaw[key] = raw;
      colorsCss[key] = css;
    }
  }

  const arrangement = pick(layout.arrangement, ARRANGEMENTS, DEFAULTS.layout.arrangement, 'layout.arrangement');

  const hourMode = Number(config.hour_mode ?? DEFAULTS.hourMode);
  if (hourMode !== 12 && hourMode !== 24) throw new Error('Invalid hour_mode: use 12 or 24');

  const delay = Number(config.delay ?? DEFAULTS.delay);
  if (!Number.isFinite(delay) || delay < 0) throw new Error('Invalid delay: use 0 or more (ms)');

  const defaultStyle = pick(controls.style, CONTROL_STYLES, DEFAULTS.controls.style, 'controls.style');
  const style = {} as Record<Unit, ControlStyle>;
  for (const unit of UNITS) {
    style[unit] = pick(controls[unit], CONTROL_STYLES, defaultStyle, `controls.${unit}`);
  }

  // `separator: none` (or an empty string) hides the separator.
  let separator: string = String(layout.separator ?? DEFAULTS.layout.separator);
  if (separator === 'none') separator = '';

  const text = { ...DEFAULTS.labels.text };
  for (const key of [...UNITS, 'period'] as const) {
    if (typeof labels[key] === 'string') text[key] = labels[key] as string;
  }

  return {
    entity: config.entity,
    name: config.name === '' ? undefined : config.name,
    icon: config.icon || undefined,
    hourMode,
    showSeconds: config.show_seconds === true,
    linkValues: config.link_values === true,
    delay,
    steps: {
      hour: positiveInt(steps.hour, DEFAULTS.steps.hour, 'steps.hour', 23),
      minute: positiveInt(steps.minute, DEFAULTS.steps.minute, 'steps.minute', 59),
      second: positiveInt(steps.second, DEFAULTS.steps.second, 'steps.second', 59),
    },
    layout: {
      arrangement,
      columns: positiveInt(layout.columns, DEFAULTS.layout.columns, 'layout.columns', 4),
      align: pick(layout.align, ALIGNS, DEFAULTS.layout.align, 'layout.align'),
      separator,
      period: pick(layout.period, PERIOD_STYLES, DEFAULTS.layout.period, 'layout.period'),
      fit: pick(layout.fit, FIT_MODES, DEFAULTS.layout.fit, 'layout.fit'),
      embedded: layout.embedded === true,
      compact: layout.compact === true,
    },
    controls: { direction: resolveDirection(controls.direction, arrangement), style },
    labels: {
      position: pick(labels.position, LABEL_POSITIONS, DEFAULTS.labels.position, 'labels.position'),
      text,
    },
    header: {
      position: pick(header.position, HEADER_POSITIONS, DEFAULTS.header.position, 'header.position'),
      style: pick(header.style, HEADER_STYLES, DEFAULTS.header.style, 'header.style'),
      align: pick(header.align, HEADER_ALIGNS, DEFAULTS.header.align, 'header.align'),
      icon: pick(header.icon, ICON_POSITIONS, DEFAULTS.header.icon, 'header.icon'),
      show_name: header.show_name !== false,
    },
    tapAction: config.tap_action ?? { action: 'more-info' },
    holdAction: config.hold_action ?? { action: 'none' },
    colors: { raw: colorsRaw, css: colorsCss },
  };
}

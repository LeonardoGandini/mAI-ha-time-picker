/**
 * Color options: Home Assistant palette names ("orange", "primary"), hex ("#ff9800"
 * or "ff9800"), [r, g, b] arrays, or any CSS color.
 */

/** Home Assistant's named UI colors, with their default values as fallbacks. */
export const HA_COLORS: Record<string, string> = {
  primary: '#03a9f4',
  accent: '#ff9800',
  red: '#f44336',
  pink: '#e91e63',
  purple: '#926bc7',
  'deep-purple': '#6e41ab',
  indigo: '#3f51b5',
  blue: '#2196f3',
  'light-blue': '#03a9f4',
  cyan: '#00bcd4',
  teal: '#009688',
  green: '#4caf50',
  'light-green': '#8bc34a',
  lime: '#cddc39',
  yellow: '#ffeb3b',
  amber: '#ffc107',
  orange: '#ff9800',
  'deep-orange': '#ff6f22',
  brown: '#795548',
  grey: '#9e9e9e',
  'blue-grey': '#607d8b',
  black: '#000000',
  white: '#ffffff',
};

export type ColorKey = 'accent' | 'text' | 'header' | 'icon' | 'controls' | 'background';
export const COLOR_KEYS: ColorKey[] = ['accent', 'text', 'header', 'icon', 'controls', 'background'];

export type ColorValue = string | number[];

const HEX = /^#?([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;

const isRgbArray = (value: unknown): value is number[] =>
  Array.isArray(value) && value.length === 3 && value.every((n) => typeof n === 'number' && n >= 0 && n <= 255);

/** Turns a color option into a CSS value. Returns undefined for "no color set". */
export function toCssColor(value: unknown): string | undefined {
  if (value === undefined || value === null) return undefined;
  if (isRgbArray(value)) return `rgb(${value.map(Math.round).join(', ')})`;
  if (typeof value !== 'string') throw new Error(`Invalid color: ${JSON.stringify(value)}`);

  const v = value.trim();
  if (!v || v === 'none' || v === 'default') return undefined;
  const name = v.toLowerCase();
  if (name in HA_COLORS) {
    const cssVar = name === 'primary' ? '--primary-color' : name === 'accent' ? '--accent-color' : `--${name}-color`;
    return `var(${cssVar}, ${HA_COLORS[name]})`;
  }
  if (HEX.test(v)) return v.startsWith('#') ? v : `#${v}`;
  return v;
}

/** Best-effort #rrggbb for a color option, for the native picker and contrast checks. */
export function toHex(value: unknown): string | undefined {
  if (isRgbArray(value)) return `#${value.map((n) => Math.round(n).toString(16).padStart(2, '0')).join('')}`;
  if (typeof value !== 'string') return undefined;
  const v = value.trim().toLowerCase();
  if (v in HA_COLORS) return HA_COLORS[v];
  const hex = HEX.exec(v)?.[1];
  if (hex) {
    const full = hex.length <= 4 ? [...hex.slice(0, 3)].map((c) => c + c).join('') : hex.slice(0, 6);
    return `#${full}`;
  }
  const rgb = /^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/.exec(v);
  if (rgb) return toHex(rgb.slice(1, 4).map(Number));
  return undefined;
}

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Dark or white text, whichever reads better on the given color. Undefined if unknown. */
export function contrastText(value: unknown): string | undefined {
  const hex = toHex(value);
  if (!hex) return undefined;
  // White unless its contrast drops below 2.5:1. Slightly favors white, like Home
  // Assistant does on its own light blue, while yellow, amber or lime get dark text.
  return 1.05 / (luminance(hex) + 0.05) >= 2.5 ? '#ffffff' : '#1c1c1c';
}

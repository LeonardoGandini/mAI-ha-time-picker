import { describe, expect, it } from 'vitest';
import { contrastText, toCssColor, toHex } from '../src/colors';
import { resolveConfig } from '../src/config';

describe('toCssColor', () => {
  it('maps Home Assistant names to theme variables with fallbacks', () => {
    expect(toCssColor('orange')).toBe('var(--orange-color, #ff9800)');
    expect(toCssColor('primary')).toBe('var(--primary-color, #03a9f4)');
  });
  it('accepts hex with or without #, rgb arrays and CSS colors', () => {
    expect(toCssColor('ff9800')).toBe('#ff9800');
    expect(toCssColor('#abc')).toBe('#abc');
    expect(toCssColor([255, 0, 128])).toBe('rgb(255, 0, 128)');
    expect(toCssColor('rgb(1, 2, 3)')).toBe('rgb(1, 2, 3)');
    expect(toCssColor('')).toBeUndefined();
    expect(toCssColor('none')).toBeUndefined();
  });
});

describe('toHex and contrast', () => {
  it('normalizes to #rrggbb', () => {
    expect(toHex('#abc')).toBe('#aabbcc');
    expect(toHex('teal')).toBe('#009688');
    expect(toHex([0, 255, 16])).toBe('#00ff10');
    expect(toHex('rgb(255, 0, 0)')).toBe('#ff0000');
    expect(toHex('var(--x)')).toBeUndefined();
  });
  it('picks readable text', () => {
    expect(contrastText('#000000')).toBe('#ffffff');
    expect(contrastText('yellow')).toBe('#1c1c1c');
    expect(contrastText('primary')).toBe('#ffffff');
    expect(contrastText('var(--x)')).toBeUndefined();
  });
});

describe('color config', () => {
  const base = { type: 'custom:mai-ha-time-picker', entity: 'time.x' };
  it('reads color, colors and the string shorthand', () => {
    expect(resolveConfig({ ...base, color: 'red' }).colors.css.accent).toBe('var(--red-color, #f44336)');
    expect(resolveConfig({ ...base, colors: 'red' }).colors.css.accent).toBe('var(--red-color, #f44336)');
    const c = resolveConfig({ ...base, color: '#123456', colors: { background: [10, 20, 30], text: 'white' } });
    expect(c.colors.css).toEqual({ accent: '#123456', background: 'rgb(10, 20, 30)', text: 'var(--white-color, #ffffff)' });
  });
  it('rejects non-color values', () => {
    expect(() => resolveConfig({ ...base, color: 42 as never })).toThrow(/color/);
  });
});

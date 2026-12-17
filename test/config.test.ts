import { describe, expect, it } from 'vitest';
import { resolveConfig } from '../src/config';

const base = { type: 'custom:mai-ha-time-picker', entity: 'input_datetime.alarm' };

describe('resolveConfig', () => {
  it('fills defaults', () => {
    const c = resolveConfig(base);
    expect(c.hourMode).toBe(24);
    expect(c.steps).toEqual({ hour: 1, minute: 5, second: 5 });
    expect(c.controls.style).toEqual({ hour: 'arrows', minute: 'arrows', second: 'arrows' });
    expect(c.controls.direction).toBe('vertical');
    expect(c.header.position).toBe('top');
  });
  it('expands shorthands and per-field overrides', () => {
    const c = resolveConfig({ ...base, controls: 'wheel', header: 'hidden', labels: 'below' });
    expect(c.controls.style.minute).toBe('wheel');
    expect(c.header.position).toBe('hidden');
    expect(c.labels.position).toBe('below');
    const d = resolveConfig({ ...base, controls: { style: 'buttons', hour: 'wheel' } });
    expect(d.controls.style).toEqual({ hour: 'wheel', minute: 'buttons', second: 'buttons' });
  });
  it('picks horizontal controls for columns by default', () => {
    expect(resolveConfig({ ...base, layout: { arrangement: 'column' } }).controls.direction).toBe('horizontal');
    expect(resolveConfig({ ...base, layout: { arrangement: 'column' }, controls: { direction: 'vertical' } }).controls.direction).toBe('vertical');
  });
  it('accepts string hour modes and hides the separator with none', () => {
    const c = resolveConfig({ ...base, hour_mode: '12', layout: { separator: 'none' } });
    expect(c.hourMode).toBe(12);
    expect(c.layout.separator).toBe('');
  });
  it('rejects bad values with a clear message', () => {
    expect(() => resolveConfig({ ...base, controls: { style: 'dial' as never } })).toThrow(/controls.style/);
    expect(() => resolveConfig({ ...base, hour_mode: 13 as never })).toThrow(/hour_mode/);
    expect(() => resolveConfig({ ...base, steps: { minute: 0 } })).toThrow(/steps.minute/);
    expect(() => resolveConfig({ type: 'x' } as never)).toThrow(/entity/);
  });
});

describe('fit', () => {
  it('defaults to shrink and validates', () => {
    const base = { type: 'custom:mai-ha-time-picker', entity: 'time.x' };
    expect(resolveConfig(base).layout.fit).toBe('shrink');
    expect(resolveConfig({ ...base, layout: { fit: 'fill' } }).layout.fit).toBe('fill');
    expect(() => resolveConfig({ ...base, layout: { fit: 'stretch' as never } })).toThrow(/layout.fit/);
  });
});

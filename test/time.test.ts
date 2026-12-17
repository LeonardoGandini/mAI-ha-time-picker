import { describe, expect, it } from 'vitest';
import { displayUnit, formatTime, parseEntityTime, setPeriod, setUnit, stepTime } from '../src/time';

const t = (h: number, m: number, s = 0) => ({ h, m, s });

describe('stepTime', () => {
  it('wraps hours', () => {
    expect(stepTime(t(23, 0), 'hour', 1, 1, false)).toEqual(t(0, 0));
    expect(stepTime(t(0, 0), 'hour', -1, 1, false)).toEqual(t(23, 0));
  });
  it('wraps minutes without touching the hour when not linked', () => {
    expect(stepTime(t(10, 55), 'minute', 1, 5, false)).toEqual(t(10, 0));
    expect(stepTime(t(10, 0), 'minute', -1, 5, false)).toEqual(t(10, 55));
  });
  it('carries minutes into hours when linked', () => {
    expect(stepTime(t(10, 55), 'minute', 1, 5, true)).toEqual(t(11, 0));
    expect(stepTime(t(0, 0), 'minute', -1, 5, true)).toEqual(t(23, 55));
  });
  it('carries seconds all the way up when linked', () => {
    expect(stepTime(t(23, 59, 58), 'second', 1, 5, true)).toEqual(t(0, 0, 3));
    expect(stepTime(t(23, 59, 58), 'second', 1, 5, false)).toEqual(t(23, 59, 3));
  });
});

describe('displayUnit', () => {
  it('pads and handles 12-hour mode', () => {
    expect(displayUnit(t(7, 5), 'minute', 24)).toBe('05');
    expect(displayUnit(t(0, 0), 'hour', 12)).toBe('12');
    expect(displayUnit(t(12, 0), 'hour', 12)).toBe('12');
    expect(displayUnit(t(15, 0), 'hour', 12)).toBe('03');
    expect(displayUnit(t(15, 0), 'hour', 24)).toBe('15');
  });
});

describe('setUnit', () => {
  it('rejects invalid input', () => {
    expect(setUnit(t(1, 1), 'minute', '60', 24)).toBeNull();
    expect(setUnit(t(1, 1), 'hour', '0', 12)).toBeNull();
    expect(setUnit(t(1, 1), 'hour', 'ab', 24)).toBeNull();
  });
  it('keeps AM/PM in 12-hour mode', () => {
    expect(setUnit(t(15, 0), 'hour', '7', 12)).toEqual(t(19, 0));
    expect(setUnit(t(15, 0), 'hour', '12', 12)).toEqual(t(12, 0));
    expect(setUnit(t(3, 0), 'hour', '12', 12)).toEqual(t(0, 0));
  });
});

describe('period', () => {
  it('switches halves of the day', () => {
    expect(setPeriod(t(9, 30), true)).toEqual(t(21, 30));
    expect(setPeriod(t(21, 30), false)).toEqual(t(9, 30));
    expect(setPeriod(t(12, 0), false)).toEqual(t(0, 0));
  });
});

describe('parseEntityTime', () => {
  it('reads time-only and date-time states', () => {
    expect(parseEntityTime({ state: '07:30:00', attributes: {} })).toEqual(t(7, 30));
    expect(parseEntityTime({ state: '2026-12-17 22:05:09', attributes: {} })).toEqual(t(22, 5, 9));
  });
  it('falls back to attributes', () => {
    expect(parseEntityTime({ state: 'weird', attributes: { hour: 6, minute: 15, second: 0 } })).toEqual(t(6, 15));
    expect(parseEntityTime({ state: 'unknown', attributes: {} })).toBeNull();
  });
  it('formats for services', () => {
    expect(formatTime(t(7, 5, 3))).toBe('07:05:03');
  });
});

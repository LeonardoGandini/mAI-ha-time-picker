/**
 * Pure time helpers. Everything works on a plain { h, m, s } value so it can be
 * unit tested without a browser or Home Assistant.
 */
import type { HourMode, Unit } from './config';

export interface HMS {
  h: number;
  m: number;
  s: number;
}

export type Step = 1 | -1;

export const mod = (n: number, m: number): number => ((n % m) + m) % m;

const pad = (n: number): string => String(n).padStart(2, '0');

export const sameTime = (a?: HMS, b?: HMS): boolean =>
  !!a && !!b && a.h === b.h && a.m === b.m && a.s === b.s;

/**
 * Moves one unit up or down by `size`, wrapping around. With `link`, overflow
 * carries into the next unit up: 10:55 + 5 min becomes 11:00, not 10:00.
 */
export function stepTime(t: HMS, unit: Unit, dir: Step, size: number, link: boolean): HMS {
  let { h, m, s } = t;
  if (unit === 'hour') {
    h = mod(h + dir * size, 24);
  } else if (unit === 'minute') {
    const total = m + dir * size;
    if (link) h = mod(h + Math.floor(total / 60), 24);
    m = mod(total, 60);
  } else {
    const total = s + dir * size;
    if (link) {
      const minutes = m + Math.floor(total / 60);
      h = mod(h + Math.floor(minutes / 60), 24);
      m = mod(minutes, 60);
    }
    s = mod(total, 60);
  }
  return { h, m, s };
}

/** The value shown for a unit, zero padded. 12-hour mode shows 12 for midnight and noon. */
export function displayUnit(t: HMS, unit: Unit, hourMode: HourMode): string {
  if (unit === 'hour') return pad(hourMode === 12 ? mod(t.h, 12) || 12 : t.h);
  return pad(unit === 'minute' ? t.m : t.s);
}

export function unitRange(unit: Unit, hourMode: HourMode): [number, number] {
  if (unit === 'hour') return hourMode === 12 ? [1, 12] : [0, 23];
  return [0, 59];
}

/**
 * Applies a typed value. Returns null when it is not a valid number for the unit.
 * In 12-hour mode the AM/PM half is kept: typing 7 at 15:00 gives 19:00.
 */
export function setUnit(t: HMS, unit: Unit, input: string, hourMode: HourMode): HMS | null {
  const trimmed = input.trim();
  if (!/^\d{1,2}$/.test(trimmed)) return null;
  const value = Number(trimmed);
  const [min, max] = unitRange(unit, hourMode);
  if (value < min || value > max) return null;

  if (unit === 'hour') {
    const h = hourMode === 12 ? (value % 12) + (t.h >= 12 ? 12 : 0) : value;
    return { ...t, h };
  }
  return unit === 'minute' ? { ...t, m: value } : { ...t, s: value };
}

export const isPM = (t: HMS): boolean => t.h >= 12;

export function setPeriod(t: HMS, pm: boolean): HMS {
  return { ...t, h: mod(t.h, 12) + (pm ? 12 : 0) };
}

/** HH:MM:SS, the format both input_datetime and time services accept. */
export const formatTime = (t: HMS): string => `${pad(t.h)}:${pad(t.m)}:${pad(t.s)}`;

interface EntityLike {
  state: string;
  attributes: Record<string, unknown>;
}

/**
 * Reads the time from an input_datetime or time entity. Both report
 * "HH:MM:SS" (time only) or "YYYY-MM-DD HH:MM:SS" (date and time) as state.
 */
export function parseEntityTime(entity: EntityLike): HMS | null {
  const match = /(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(entity.state ?? '');
  if (match) {
    const [h, m, s] = [Number(match[1]), Number(match[2]), Number(match[3] ?? 0)];
    if (h < 24 && m < 60 && s < 60) return { h, m, s };
  }
  const { hour, minute, second } = entity.attributes ?? {};
  if (typeof hour === 'number' && typeof minute === 'number') {
    return { h: hour, m: minute, s: typeof second === 'number' ? second : 0 };
  }
  return null;
}

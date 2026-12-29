import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { highest, newer, nextNumber, notesOf, number } from '../release.mjs';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');

test('numbers go up, the last part first', () => {
  expect(newer('0.3.10', '0.3.9')).toBe(true);
  expect(newer('0.3.2', '0.3.2')).toBe(false);
  expect(newer('0.3.9', '0.10.0')).toBe(false);
  expect(highest([])).toBe(null);
  expect(highest(['0.3.9', '0.10.0', '0.3.10'])).toBe('0.10.0');
  expect(nextNumber('0.3.2', [])).toBe('0.3.2');
  expect(nextNumber('0.3.2', ['0.3.2'])).toBe('0.3.3');
  expect(nextNumber('0.4.0', ['0.3.2', '0.3.3'])).toBe('0.4.0');
});

test('"Next" becomes the number and the date, and the notes of the release', () => {
  const top = "# What's new\n\nHello.\n\n", old = '## 0.3.2, December 29, 2026\n\n- Old.\n';
  const log = number(`${top}## Next\n\n- **Wheel:** one.\n- Two.\n\n${old}`, '0.3.3', 'January 2, 2027');
  expect(log).toBe(`${top}## 0.3.3, January 2, 2027\n\n- **Wheel:** one.\n- Two.\n\n${old}`);
  expect(notesOf(log, '0.3.3')).toBe('- **Wheel:** one.\n- Two.');
  expect(notesOf(log, '0.3')).toBe('');
  expect(number(`${top}${old}`, '0.3.3', 'today', ['Fix the wheel', 'Fix the wheel'])).toBe(`${top}## 0.3.3, today\n\n- Fix the wheel\n\n${old}`);
  expect(number(top, '0.3.3', 'today')).toMatch(/\n- Small repairs\n$/);
});

test('the number is the same everywhere, and the changelog knows it', () => {
  const { version } = JSON.parse(read('../package.json')), lock = JSON.parse(read('../package-lock.json')), log = read('../CHANGELOG.md');
  expect(lock.version).toBe(version);
  expect(read('../src/version.ts')).toContain(`'${version}'`);
  expect(Boolean(notesOf(log, version)) || /^## Next\n\n- /m.test(log)).toBe(true);
});

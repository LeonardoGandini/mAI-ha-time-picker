// Gives main its next number: node release.mjs
// GitHub runs this after the tests, for every push to main. The number is the one in package.json when that one is new, otherwise the last one
// goes up at the end: 0.3.2, 0.3.3, 0.3.4. The card is built with it, and the release that comes out shows up in the Marketplace (HACS).
// What stands under "Next" in CHANGELOG.md becomes its notes.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const FILE = 'mai-ha-time-picker.js';

/* ---- Numbers ---- */
export function newer(a, b) {
  const [x, y] = [a, b].map((v) => v.split('.').map(Number));
  const i = x.findIndex((n, k) => n !== y[k]);
  return i >= 0 && x[i] > y[i];
}
export const highest = (list) => list.reduce((a, b) => (a === null || newer(b, a) ? b : a), null);
/* taken: the numbers that are out already */
export function nextNumber(version, taken) {
  const last = highest(taken);
  if (last === null || newer(version, last)) return version;
  const [a, b, c] = last.split('.').map(Number);
  return `${a}.${b}.${c + 1}`;
}

/* ---- What's new ---- */
/* The top of the page, then one piece for each version */
const pieces = (log) => log.split(/^(?=## )/m);
const body = (piece) => piece.replace(/^## .*(\n|$)/, '').trim();
/* "Next" gets its number and the date. When nobody wrote anything there, the titles of the commits have to do. */
export function number(log, version, date, titles = []) {
  const [top, ...rest] = pieces(log);
  const i = rest.findIndex((piece) => /^## next\s*$/im.test(piece.split('\n')[0]));
  const next = i < 0 ? '' : body(rest.splice(i, 1)[0]);
  const notes = next || [...new Set(titles)].map((title) => `- ${title}`).join('\n') || '- Small repairs';
  return `${[top.trimEnd(), `## ${version}, ${date}\n\n${notes}`, ...rest.map((piece) => piece.trimEnd())].join('\n\n')}\n`;
}
export const notesOf = (log, version) => {
  const piece = pieces(log).find((p) => p.startsWith(`## ${version},`));
  return piece ? body(piece) : '';
};

/* ---- On GitHub ---- */
function release() {
  const root = fileURLToPath(new URL('./', import.meta.url));
  const here = (path) => join(root, path);
  const read = (path) => readFileSync(here(path), 'utf8');
  const run = (command, ...args) => execFileSync(command, args, { cwd: root, encoding: 'utf8', maxBuffer: 2 ** 28, stdio: ['ignore', 'pipe', 'inherit'] });
  const git = (...args) => run('git', ...args).trim();
  const taken = () => git('tag', '--list', 'v*').split('\n').filter((tag) => /^v\d+\.\d+\.\d+$/.test(tag)).map((tag) => tag.slice(1));
  const main = () => git('ls-remote', 'origin', 'refs/heads/main').split(/\s/)[0];
  const start = git('rev-parse', 'HEAD');

  /* Somebody pushed again in the meantime? Then the run of that push takes care of everything.
     Somebody published the same number by hand in the meantime? Then this one takes the next. */
  for (let tries = 3; main() === start; ) {
    git('fetch', '--quiet', '--tags', 'origin');
    const last = highest(taken()), version = nextNumber(JSON.parse(read('package.json')).version, taken()), tag = `v${version}`;
    const date = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date());
    const titles = git('log', '--no-merges', '--format=%s', last === null ? 'HEAD' : `v${last}..HEAD`).split('\n').filter((title) => title && !/^Version \d/.test(title));
    run('npm', 'version', version, '--no-git-tag-version', '--allow-same-version');
    writeFileSync(here('src/version.ts'), `export const VERSION = '${version}';\n`);
    writeFileSync(here('CHANGELOG.md'), number(read('CHANGELOG.md'), version, date, titles));
    run('npm', 'run', 'rollup');
    git('add', 'dist', 'package.json', 'package-lock.json', 'src/version.ts', 'CHANGELOG.md');
    git('-c', 'user.name=github-actions[bot]', '-c', 'user.email=41898282+github-actions[bot]@users.noreply.github.com', 'commit', '--message', `Version ${version}`);
    git('tag', tag);
    try {
      git('push', '--atomic', 'origin', 'HEAD:main', tag);
      break;
    } catch (error) {
      git('tag', '--delete', tag);
      git('reset', '--hard', start);
      if (--tries === 0) throw error;
    }
  }

  /* The release of the newest number. It may be missing from an earlier run that got stuck right here, so everything comes from the tag. */
  git('fetch', '--quiet', '--tags', 'origin');
  const version = highest(taken()), tag = `v${version}`;
  try {
    return `${run('gh', 'release', 'view', tag, '--json', 'url', '--jq', '.url').trim()} is out already.`;
  } catch { /* not yet */ }
  const path = join(mkdtempSync(join(tmpdir(), 'card-')), FILE);
  writeFileSync(path, run('git', 'show', `${tag}:dist/${FILE}`));
  return run('gh', 'release', 'create', tag, path, '--verify-tag', '--title', version, '--notes', notesOf(run('git', 'show', `${tag}:CHANGELOG.md`), version) || version).trim();
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) console.log(release());

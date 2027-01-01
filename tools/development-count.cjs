'use strict';
// Build the published snapshot from Git's first-parent history. No runtime
// requests, private issue data, third-party packages or estimated work hours.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { execFileSync } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const marker = /<!-- grace-development-count:start -->[^\r\n]*?<!-- grace-development-count:end -->/g;
const iso = /^\d{4}-\d{2}-\d{2}$/;
const sha = /^[a-f0-9]{40}$/;
const danishDay = value => new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Europe/Copenhagen', year: 'numeric', month: '2-digit', day: '2-digit'
}).format(new Date(value));
function git(cwd, args, extra = {}) {
  return execFileSync('git', args, { cwd, encoding: 'utf8', ...extra }).trim();
}
function history(cwd, ref) {
  assert.equal(git(cwd, ['rev-parse', '--is-shallow-repository']), 'false', 'Full Git history is required');
  const resolved = git(cwd, ['rev-parse', '--verify', '--end-of-options', ref + '^{commit}']);
  assert.match(resolved, sha);
  return git(cwd, ['log', '--first-parent', '--format=%H%x09%cI', resolved, '--']).split('\n').map(line => {
    const [commit, timestamp] = line.split('\t');
    assert.match(commit, sha);
    return { commit, day: danishDay(timestamp) };
  });
}
function snapshot(baseHistory, release) {
  assert.ok(baseHistory.length, 'No published Git history');
  assert.match(release.version, /^\d+\.\d+\.\d+$/);
  assert.match(release.released, iso);
  const days = [...new Set([...baseHistory.map(c => c.day), release.released])].sort();
  assert.equal(days.at(-1), release.released, 'Release date precedes a commit in base history');
  return {
    base: baseHistory[0].commit, version: release.version, released: release.released,
    commits: baseHistory.length + 1, days: days.length, first: days[0], last: days.at(-1)
  };
}
const dateDa = day => day.split('-').reverse().join('.');
function block(s) {
  assert.match(s.base, sha);
  assert.match(s.version, /^\d+\.\d+\.\d+$/);
  for (const day of [s.released, s.first, s.last]) assert.match(day, iso);
  assert.ok(Number.isSafeInteger(s.commits) && s.commits > 1 && Number.isSafeInteger(s.days) && s.days > 0 && s.days <= s.commits);
  assert.ok(s.first <= s.last && s.last === s.released);
  const range = s.first === s.last ? dateDa(s.first) : s.first.slice(0, 7) === s.last.slice(0, 7) ?
    s.first.slice(-2) + '.–' + dateDa(s.last) : dateDa(s.first) + ' – ' + dateDa(s.last);
  const cards = [[s.commits, 'Ændringer på main', 'Commits on main'], [s.days, 'Aktive udviklingsdage', 'Active development dates'], [range, 'Første og seneste ændringsdato', 'First and latest change date']]
    .map(([value, da, en]) => '<div><strong>' + value + '</strong><span data-en="' + en + '">' + da + '</span></div>').join('');
  return '<!-- grace-development-count:start --><h3 data-en="Development in numbers">Udvikling i tal</h3>' +
    '<div class="code-counts" id="development-counts" data-base="' + s.base + '" data-version="' + s.version + '" data-released="' + s.released + '" data-commits="' + s.commits + '" data-days="' + s.days + '" data-first="' + s.first + '" data-last="' + s.last + '">' + cards + '</div>' +
    '<p class="small" data-en="Verified GitHub main history through published version ' + s.version + ' (' + s.released + '). First-parent commits are counted in Danish time. A merged pull request counts once. Not a measure of hours or quality.">Verificeret GitHub-hovedhistorik til og med den udgivne version ' + s.version + ' (' + dateDa(s.released) + '). Kun hovedhistorikken (første forælder) tælles, i dansk tid. Sammenflettede ændringsforslag tæller som én ændring. Ikke et mål for arbejdstimer eller kvalitet.</p><!-- grace-development-count:end -->';
}
function replace(html, s) {
  assert.equal([...html.matchAll(marker)].length, 1, 'Expected exactly one development snapshot');
  return html.replace(marker, () => block(s));
}
function readSnapshot(html, release) {
  assert.equal([...html.matchAll(marker)].length, 1);
  const m = html.match(/id="development-counts" data-base="([^"]+)" data-version="([^"]+)" data-released="([^"]+)" data-commits="(\d+)" data-days="(\d+)" data-first="([^"]+)" data-last="([^"]+)"/);
  assert.ok(m, 'Development statistics metadata missing');
  const [, base, version, released, commits, days, first, last] = m;
  const s = { base, version, released, commits: Number(commits), days: Number(days), first, last };
  assert.equal(version, release.version);
  assert.equal(released, release.released);
  assert.equal(html, replace(html, s), 'Development statistics display is inconsistent');
  return s;
}
function verify(cwd, s, release, ref = 'HEAD') {
  const full = history(cwd, ref);
  const index = full.findIndex(c => c.commit === s.base);
  assert.ok(index > 0, 'Snapshot base must be an ancestor on the first-parent history of this release');
  const expected = snapshot(full.slice(index), release);
  assert.deepEqual(s, expected, 'Snapshot does not match Git main history');
  assert.equal(full[index - 1].day, release.released, 'The release merge date does not match release.json in Danish time');
  return s;
}
function selfTest() {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'grace-history-'));
  try {
    git(cwd, ['init', '-q', '-b', 'main']);
    git(cwd, ['config', 'user.name', 'Grace Test']);
    git(cwd, ['config', 'user.email', 'test@example.invalid']);
    const commit = (message, date, args = ['commit', '--allow-empty', '-qm', message]) => git(cwd, args, {
      env: { ...process.env, GIT_AUTHOR_DATE: date, GIT_COMMITTER_DATE: date }
    });
    commit('First', '2026-12-25T23:30:00Z');
    commit('Main', '2026-12-26T14:00:00Z');
    const base = git(cwd, ['rev-parse', 'HEAD']);
    git(cwd, ['switch', '-qc', 'work']);
    commit('Side one', '2026-12-27T14:00:00Z');
    commit('Side two', '2026-12-28T14:00:00Z');
    git(cwd, ['switch', '-q', 'main']);
    commit('Release', '2026-12-29T14:00:00Z', ['merge', '--no-ff', '-qm', 'Release', 'work']);
    const release = { version: '1.2.3', released: '2026-12-29' };
    const s = snapshot(history(cwd, base), release);
    assert.deepEqual(s, { base, version: '1.2.3', released: '2026-12-29', commits: 3, days: 2, first: '2026-12-26', last: '2026-12-29' });
    const html = replace('<!-- grace-development-count:start -->old<!-- grace-development-count:end -->', s);
    assert.deepEqual(readSnapshot(html, release), s);
    assert.deepEqual(verify(cwd, s, release), s);
    assert.throws(() => verify(cwd, { ...s, commits: 5 }, release), /does not match/);
    commit('Documentation only', '2026-12-30T14:00:00Z');
    assert.deepEqual(verify(cwd, s, release), s);
    assert.throws(() => readSnapshot(html.replace('data-days="2"', 'data-days="3"'), release));
    assert.throws(() => verify(cwd, { ...s, base: 'a'.repeat(40) }, release), /first-parent/);
    console.log('PASS development snapshot: complete first-parent history, Danish date, merged side commits excluded, static consistency, later docs commit and stale value rejection');
  } finally { fs.rmSync(cwd, { recursive: true, force: true }); }
}
if (require.main === module) {
  const [mode, ref] = process.argv.slice(2);
  if (mode === '--test') selfTest();
  else {
    const file = path.join(root, 'index.html');
    const html = fs.readFileSync(file, 'utf8');
    const release = JSON.parse(fs.readFileSync(path.join(root, 'release.json'), 'utf8'));
    if (mode === '--prepare' && ref) {
      const s = snapshot(history(root, ref), release);
      fs.writeFileSync(file, replace(html, s));
      console.log('Prepared development snapshot for one main merge: ' + JSON.stringify(s));
    } else if (mode === '--check' || mode === '--check-snapshot') {
      const s = readSnapshot(html, release);
      if (mode === '--check') verify(root, s, release);
      console.log('PASS ' + (mode === '--check' ? 'verified Git history' : 'static development snapshot consistency') + ': ' + JSON.stringify(s));
    } else throw Error('Use --prepare <published-main-ref>, --check, --check-snapshot or --test');
  }
}
module.exports = { snapshot, block, replace, readSnapshot, verify, selfTest };

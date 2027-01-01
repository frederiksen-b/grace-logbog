'use strict';
// Static, publicly traceable GitHub snapshot. No live requests during app use or tests.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const marker = /<!-- grace-issue-count:start -->[^\r\n]*?<!-- grace-issue-count:end -->/g;
function count(s) {
  assert.equal(s.schema, 2);
  assert.equal(s.repository, 'frederiksen-b/grace-logbog', 'Only the public code repository belongs in the app snapshot');
  assert.match(s.date, /^\d{4}-\d{2}-\d{2}$/);
  assert.match(s.main, /^[a-f0-9]{40}$/);
  assert.match(s.baseVersion, /^\d+\.\d+\.\d+$/);
  assert.ok(Number.isSafeInteger(s.through) && s.through > 0);
  assert.ok(Array.isArray(s.records) && s.records.length > 0);
  const c = { issues: 0, closed: 0, open: 0, pulls: 0, merged: 0, unmerged: 0, pending: 0 };
  const seen = new Set();
  for (const r of s.records) {
    assert.ok(Number.isSafeInteger(r.number) && r.number > 0 && r.number <= s.through);
    assert.ok(!seen.has(r.number), 'Duplicate GitHub record number');
    seen.add(r.number);
    if (r.kind === 'issue') {
      assert.ok(['open', 'closed'].includes(r.state), 'Invalid issue state');
      c.issues++; c[r.state]++;
    } else {
      assert.equal(r.kind, 'pull', 'Unknown GitHub record kind');
      assert.ok(['open', 'closed', 'merged'].includes(r.state), 'Invalid pull request state');
      c.pulls++;
      c[r.state === 'merged' ? 'merged' : r.state === 'closed' ? 'unmerged' : 'pending']++;
    }
  }
  assert.ok(seen.has(s.through), 'Snapshot boundary must be included');
  assert.equal(seen.size, s.through, 'Every record through the snapshot boundary must be accounted for');
  assert.equal(c.issues + c.pulls, s.records.length);
  assert.equal(c.closed + c.open, c.issues);
  assert.equal(c.merged + c.unmerged + c.pending, c.pulls);
  return c;
}
function block(s) {
  const c = count(s);
  const cards = [['issues','Registrerede issues','Registered issues'], ['closed','Lukkede issues','Closed issues'], ['open','Åbne issues','Open issues'], ['merged','Sammenflettede pull requests','Merged pull requests']]
    .map(([key, da, en]) => '<div data-issue-count="' + key + '"><strong>' + c[key] + '</strong><span data-en="' + en + '">' + da + '</span></div>').join('');
  const date = s.date.split('-').reverse().join('.');
  return '<!-- grace-issue-count:start --><h3 data-en="GitHub code history">Kodehistorik på GitHub</h3>' +
    '<p id="issue-snapshot-scope" class="small" data-en="Public code repository: grace-logbog. The current task list is separate. These counts are not the current backlog.">Offentligt koderepository: grace-logbog. Den aktuelle opgaveliste føres særskilt. Tallene viser kodehistorikken, ikke de aktuelle åbne opgaver.</p>' +
    '<div class="code-counts" id="issue-counts" data-repository="' + s.repository + '" data-through="' + s.through + '" data-base-version="' + s.baseVersion + '">' + cards + '</div>' +
    '<p id="issue-snapshot-date" class="small" data-en="Snapshot at version ' + s.baseVersion + ' on ' + s.date + ' through record #' + s.through + ' (not live).">Øjebliksbillede ved version ' + s.baseVersion + ' · ' + date + ' · til og med #' + s.through + ' (ikke live).</p>' +
    '<p id="issue-snapshot-method" class="small" data-en="Pull requests: ' + c.pulls + ' total, ' + c.merged + ' merged, ' + c.unmerged + ' closed unmerged, ' + c.pending + ' open. Closed issues include all closure reasons. Counts do not measure individual user requests or quality.">Pull requests: ' + c.pulls + ' i alt, ' + c.merged + ' sammenflettede, ' + c.unmerged + (c.unmerged === 1 ? ' lukket' : ' lukkede') + ' uden sammenfletning, ' + c.pending + ' åbne. Lukkede issues omfatter alle lukkeårsager. Tallene måler ikke individuelle brugerønsker eller kvalitet.</p><!-- grace-issue-count:end -->';
}
function replace(html, s) {
  assert.equal([...html.matchAll(marker)].length, 1, 'Expected exactly one issue snapshot');
  return html.replace(marker, () => block(s));
}
function selfTest() {
  const s = {schema:2,repository:'frederiksen-b/grace-logbog',date:'2027-01-01',main:'a'.repeat(40),baseVersion:'1.2.3',through:6,records:[
    {number:1,kind:'issue',state:'closed'}, {number:2,kind:'issue',state:'open'},
    {number:3,kind:'pull',state:'merged'}, {number:4,kind:'pull',state:'closed'},
    {number:5,kind:'pull',state:'open'}, {number:6,kind:'issue',state:'closed'}
  ]};
  assert.deepEqual(count(s), {issues:3,closed:2,open:1,pulls:3,merged:1,unmerged:1,pending:1});
  assert.throws(() => count({...s,records:[...s.records,s.records[0]]}), /Duplicate/);
  assert.throws(() => count({...s,records:s.records.map((r,i)=>i===0?{...r,state:'merged'}:r)}), /Invalid issue state/);
  assert.throws(() => count({...s,through:7}), /boundary/);
  assert.throws(() => count({...s,records:s.records.map((r,i)=>i===3?{...r,kind:'unknown'}:r)}), /Unknown/);
  assert.throws(() => count({...s,repository:'other/repository'}), /public code repository/);
  assert.throws(() => count({...s,records:s.records.filter(r=>r.number!==3)}), /Every record/);
  const html = '<!-- grace-issue-count:start -->stale<!-- grace-issue-count:end -->';
  const generated = replace(html,s);
  assert.notEqual(generated,html);
  assert.equal(replace(generated,s),generated);
  assert.match(generated,/data-issue-count="issues"><strong>3<\/strong>/);
  assert.match(generated,/data-issue-count="merged"><strong>1<\/strong>/);
  assert.match(generated,/data-repository="frederiksen-b\/grace-logbog" data-through="6" data-base-version="1.2.3"/);
  assert.match(generated,/ikke de aktuelle åbne opgaver/);
  assert.match(generated,/not the current backlog/);
  // Keep the scope, date and method as short independent paragraphs. The app's
  // shared help formatter splits longer prose into newly created elements.
  const notes=[...generated.matchAll(/<p id="issue-snapshot-(scope|date|method)" class="small" data-en="([^"]+)">([^<]+)<\/p>/g)];
  assert.equal(notes.length,3);
  assert.ok(notes.every(([,id,en,da])=>en.length<230&&da.length<230),'Snapshot notes must remain individually readable by the shared help formatter');
  assert.throws(()=>replace(generated+generated,s),/exactly one/);
}
if (require.main === module) {
  selfTest();
  const file = path.join(root,'index.html');
  const snapshot = JSON.parse(fs.readFileSync(path.join(root,'docs','issue-audit-snapshot.json'),'utf8'));
  const html = fs.readFileSync(file,'utf8');
  const expected = replace(html,snapshot);
  if (process.argv.includes('--prepare')) fs.writeFileSync(file,expected);
  else assert.equal(html,expected,'Displayed issue statistics are stale');
  console.log('PASS distinct GitHub issue and pull request snapshot counts: '+JSON.stringify(count(snapshot)));
}
module.exports = { count, block, replace, selfTest };

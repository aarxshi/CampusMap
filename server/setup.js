// run once: connects the login page and floor screens, then creates your admin user
const fs = require('fs');
const path = require('path');
const readline = require('readline');
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');

function patch(file, edits) {
  const full = path.join(__dirname, '..', file);
  let text = fs.readFileSync(full, 'utf8');
  if (text.includes('/api/')) return console.log(file, 'already updated');
  for (const [find, put] of edits) {
    if (!find.test(text)) return console.log('COULD NOT UPDATE', file, find);
    text = text.replace(find, () => put);
  }
  fs.writeFileSync(full, text);
  console.log(file, 'updated');
}

patch('login.html', [
  [/setTimeout\(function \(\) \{ window\.location\.assign\(MANAGEMENT_URL\); \}, 700\);/,
   `fetch('/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: user.value.trim(), password: pass.value }) })
      .then(function (r) {
        if (r.ok) return window.location.assign('/admin/');
        err.textContent = 'Wrong username or password.';
        btn.disabled = false; btn.textContent = 'Sign in →';
      });`],
  [/Demo login: any username and password will work\./, 'Authorised staff only.'],
]);

patch('admin/floors.js', [
  [/return loadAllHistory\(\)\[historyKey\(roomId\)\] \|\| \[\];/,
   'return currentFloor.rooms.find(x => x.id === roomId)?.history || [];'],
  [/function doReassign\(/, 'async function doReassign('],
  [/if \(deptChanged\) pushHistory\([^\n]*/,
   `const body = { department: newDept };
    fieldIds.forEach(k => {
      const i = el('floorField_' + k);
      body[k] = i ? i.value.trim() : r[k];
    });
    const res = await fetch('/api/rooms/' + [buildingId, currentFloor.floor, roomId].join('/'),
      { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (!res.ok) { showToast('Save failed. Try signing in again.'); return; }
    if (deptChanged) (r.history = r.history || []).unshift({ from: r.department, to: newDept, at: Date.now() });`],
]);

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = q => new Promise(done => rl.question(q, done));

(async () => {
  const username = (await ask('New admin username: ')).trim();
  const password = await ask('New admin password (8+ characters, will be visible): ');
  rl.close();
  if (!username || password.length < 8) throw new Error('Username or password too short. Run again.');
  const db = await mysql.createConnection({
    host: 'localhost', user: 'root', password: process.env.DB_PASSWORD, database: 'dscenav' });
  await db.execute(
    'INSERT INTO users (username, password_hash) VALUES (?,?) ON DUPLICATE KEY UPDATE password_hash=VALUES(password_hash)',
    [username, await bcrypt.hash(password, 12)]);
  console.log('Admin user saved.');
  await db.end();
})().catch(e => { console.error(e.message); process.exit(1); });

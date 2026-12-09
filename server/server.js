const express = require('express');
const mysql = require('mysql2/promise');

const session = require('express-session');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const fs = require('fs');

const app = express();
app.use(express.json());
app.use(session({
  secret: process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex'),
  resave: false, saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax', maxAge: 2 * 60 * 60 * 1000 },
}));
const db = mysql.createPool({
  host: 'localhost', user: 'root',
  password: process.env.DB_PASSWORD, database: 'dscenav',
});

// same shape as BUILDINGS in buildings.js
async function getBuildings() {
  const [buildings] = await db.query('SELECT * FROM buildings');
  const [doors] = await db.query('SELECT * FROM entrances ORDER BY id');

  const result = {};
  for (const { id, ...b } of buildings) {
    const mine = doors.filter(d => d.building_id === id).map(d => [d.lng, d.lat]);
    if (mine.length === 1) b.entrance = mine[0];
    if (mine.length > 1) b.entrances = mine;
    result[id] = b;
  }
  return result;
}

app.get('/api/buildings', async (req, res) => res.json(await getBuildings()));

// swaps the hardcoded BUILDINGS for the database copy when the page loads
app.get('/api/buildings.js', async (req, res) => {
  const data = JSON.stringify(await getBuildings());
  res.type('js').send(
    `for (const k in BUILDINGS) delete BUILDINGS[k]; Object.assign(BUILDINGS, ${data});`);
});

const collection = features => ({ type: 'FeatureCollection', features });

// same shape as build.geojson
app.get('/api/footprints', async (req, res) => {
  const [rows] = await db.query('SELECT * FROM footprints');
  res.json(collection(rows.map(r => ({
    type: 'Feature', id: r.map_id,
    properties: { id: r.feature_id }, geometry: r.geometry,
  }))));
});

// same shape as paths.geojson
app.get('/api/paths', async (req, res) => {
  const [rows] = await db.query('SELECT * FROM paths ORDER BY id');
  res.json(collection(rows.map(r => ({
    type: 'Feature',
    properties: { highway: r.highway, stub: !!r.stub }, geometry: r.geometry,
  }))));
});

// serve only the website files, never the db or server folders
const path = require('path');
const root = path.join(__dirname, '..');
app.use('/images', express.static(path.join(root, 'images')));
for (const f of ['index.html', 'style.css', 'buildings.js', 'map.js', 'router.js',
                 'ui.js', 'login.html', 'login.css', 'georef_small.png'])
  app.get('/' + f, (req, res) => res.sendFile(path.join(root, f)));
app.get('/', (req, res) => res.sendFile(path.join(root, 'index.html')));

/* ---------- login ---------- */
app.post('/api/login', async (req, res) => {
  const { username, password } = req.body || {};
  const [[u]] = await db.execute('SELECT * FROM users WHERE username = ?', [String(username || '')]);
  if (!u || !(await bcrypt.compare(String(password || ''), u.password_hash)))
    return res.status(401).json({ error: 'Wrong username or password.' });
  req.session.regenerate(() => { req.session.userId = u.id; res.json({ ok: true }); });
});
app.get('/api/logout', (req, res) => req.session.destroy(() => res.redirect('/')));

const isAdmin = req => Boolean(req.session.userId);

/* ---------- admin site (signed in only) ---------- */
const adminDir = path.join(root, 'admin');
const admin = express.Router();

async function getFloors() {
  const [info] = await db.query('SELECT * FROM floor_buildings');
  const [floors] = await db.query('SELECT * FROM floors ORDER BY floor');
  const [rooms] = await db.query('SELECT * FROM rooms');
  const [hist] = await db.query('SELECT * FROM room_history ORDER BY id DESC');
  const same = (a, b) => a.building_id === b.building_id && a.floor === b.floor;
  const out = {};
  for (const b of info) out[b.building_id] = {
    alias: b.alias, depts: b.depts, deptColors: b.dept_colors,
    floors: floors.filter(f => f.building_id === b.building_id).map(f => ({
      floor: f.floor, label: f.label, digitized: !!f.digitized,
      backgroundImage: f.background_image,
      rooms: rooms.filter(r => same(r, f)).map(r => ({
        id: r.room_id, roomNumber: r.room_number, newRoomNumber: r.new_room_number,
        name: r.name, type: r.type, assignable: !!r.assignable, department: r.department,
        usedFor: r.used_for, remarks: r.remarks, points: r.points,
        history: hist.filter(h => same(h, f) && h.room_id === r.room_id)
          .map(h => ({ from: h.from_dept, to: h.to_dept, at: h.changed_at.getTime() })),
      })),
    })),
  };
  return out;
}

admin.get('/build.geojson', (req, res) => res.redirect('/api/footprints'));
admin.get('/paths.geojson', (req, res) => res.redirect('/api/paths'));
admin.get('/floors-data.js', async (req, res) =>
  res.type('js').send(`const FLOOR_DATA = ${JSON.stringify(await getFloors())};`));
admin.get('/buildings.js', async (req, res) => {
  const file = fs.readFileSync(path.join(root, 'buildings.js'), 'utf8');
  res.type('js').send(file + `\nfor (const k in BUILDINGS) delete BUILDINGS[k];
Object.assign(BUILDINGS, ${JSON.stringify(await getBuildings())});`);
});
// shared with the public map, so there is only one copy
admin.use('/images', express.static(path.join(root, 'images')));
admin.get('/georef_small.png', (req, res) => res.sendFile(path.join(root, 'georef_small.png')));
admin.use(express.static(adminDir));

app.use('/admin', (req, res, next) => {
  if (!isAdmin(req)) return res.redirect('/login.html');
  if (req.originalUrl === '/admin') return res.redirect('/admin/');
  next();
}, admin);

/* ---------- save a room ---------- */
app.put('/api/rooms/:building/:floor/:room', async (req, res) => {
  if (!isAdmin(req)) return res.status(401).json({ error: 'Sign in first.' });
  const key = [req.params.building, req.params.floor, req.params.room];
  const where = 'WHERE building_id=? AND floor=? AND room_id=?';
  const clean = (v, n) => v ? String(v).replace(/[<>"]/g, '').slice(0, n) : null;
  const b = req.body || {};
  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();
    const [[old]] = await conn.execute(`SELECT department FROM rooms ${where} FOR UPDATE`, key);
    if (!old) { await conn.rollback(); return res.status(404).json({ error: 'No such room.' }); }
    const dept = clean(b.department, 100);
    await conn.execute(
      `UPDATE rooms SET department=?, room_number=?, new_room_number=?, used_for=?, remarks=? ${where}`,
      [dept, clean(b.roomNumber, 60), clean(b.newRoomNumber, 60),
       clean(b.usedFor, 255), clean(b.remarks, 255), ...key]);
    if (old.department !== dept)
      await conn.execute(
        'INSERT INTO room_history (building_id,floor,room_id,from_dept,to_dept,changed_by) VALUES (?,?,?,?,?,?)',
        [...key, old.department, dept, req.session.userId]);
    await conn.commit();
    res.json({ ok: true });
  } catch (e) {
    await conn.rollback();
    console.error(e.message);
    res.status(500).json({ error: 'Save failed.' });
  } finally { conn.release(); }
});

app.listen(3000, () => console.log('API running on http://localhost:3000'));

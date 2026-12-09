const express = require('express');
const mysql = require('mysql2/promise');

const app = express();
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

app.listen(3000, () => console.log('API running on http://localhost:3000'));

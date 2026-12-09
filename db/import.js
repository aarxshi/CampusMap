const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');

const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');

async function main() {
  const BUILDINGS = new Function(read('buildings.js') + '; return BUILDINGS;')();
  const footprints = JSON.parse(read('build.geojson')).features;
  const paths = JSON.parse(read('paths.geojson')).features;

  const db = await mysql.createConnection({
    host: 'localhost', user: 'root',
    password: process.env.DB_PASSWORD, database: 'dscenav',
  });
  await db.beginTransaction();

  // clear first, so it is safe to run again
  for (const t of ['entrances', 'buildings', 'footprints', 'paths'])
    await db.query(`DELETE FROM ${t}`);

  for (const [id, b] of Object.entries(BUILDINGS)) {
    await db.execute('INSERT INTO buildings VALUES (?,?,?,?,?)',
      [id, b.name, b.type, JSON.stringify(b.depts || []), b.img || null]);
    for (const [lng, lat] of b.entrances || (b.entrance ? [b.entrance] : []))
      await db.execute('INSERT INTO entrances (building_id,lng,lat) VALUES (?,?,?)', [id, lng, lat]);
  }
  for (const f of footprints)
    await db.execute('INSERT INTO footprints VALUES (?,?,?)',
      [String(f.properties.id), JSON.stringify(f.geometry), f.id]);
  for (const f of paths)
    await db.execute('INSERT INTO paths (highway,stub,geometry) VALUES (?,?,?)',
      [f.properties.highway ?? null, !!f.properties.stub, JSON.stringify(f.geometry)]);

  await db.commit();
  for (const t of ['buildings', 'entrances', 'footprints', 'paths']) {
    const [[r]] = await db.query(`SELECT COUNT(*) AS n FROM ${t}`);
    console.log(t, r.n);
  }
  await db.end();
}

main().catch(e => { console.error(e.message); process.exit(1); });

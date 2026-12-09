const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');

async function main() {
  const code = fs.readFileSync(path.join(__dirname, '..', 'floors-data.js'), 'utf8');
  const DATA = new Function(code + '; return FLOOR_DATA;')();
  const db = await mysql.createConnection({
    host: 'localhost', user: 'root',
    password: process.env.DB_PASSWORD, database: 'dscenav',
  });

  // never overwrite rooms that may have been edited
  const [[{ n }]] = await db.query('SELECT COUNT(*) AS n FROM rooms');
  if (n > 0) { console.log('Rooms already imported, nothing changed.'); return db.end(); }

  await db.beginTransaction();
  await db.query('DELETE FROM floors');
  await db.query('DELETE FROM floor_buildings');
  let floors = 0, rooms = 0;
  for (const [id, b] of Object.entries(DATA)) {
    await db.execute('INSERT INTO floor_buildings VALUES (?,?,?,?)',
      [id, b.alias || null, JSON.stringify(b.depts || []), JSON.stringify(b.deptColors || {})]);
    for (const f of b.floors) {
      await db.execute('INSERT INTO floors VALUES (?,?,?,?,?)',
        [id, f.floor, f.label, !!f.digitized, f.backgroundImage || null]);
      floors++;
      for (const r of f.rooms || []) {
        await db.execute('INSERT INTO rooms VALUES (?,?,?,?,?,?,?,?,?,?,?,?)',
          [id, f.floor, r.id, r.roomNumber || null, r.newRoomNumber || null, r.name || null,
           r.type || null, !!r.assignable, r.department || null, r.usedFor || null,
           r.remarks || null, JSON.stringify(r.points)]);
        rooms++;
      }
    }
  }
  await db.commit();
  console.log('buildings', Object.keys(DATA).length, 'floors', floors, 'rooms', rooms);
  await db.end();
}

main().catch(e => { console.error(e.message); process.exit(1); });

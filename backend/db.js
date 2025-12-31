const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("YourDestination.db");

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      firstname TEXT,
      lastname TEXT,
      mobile TEXT,
      altmobile TEXT,
      emergency TEXT,
      email TEXT UNIQUE,
      password TEXT,
      tripCount INTEGER DEFAULT 0
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS trips (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER,
      tripType TEXT,
      countries TEXT,
      places TEXT,
      completed INTEGER DEFAULT 0
    )
  `);
});

module.exports = db;

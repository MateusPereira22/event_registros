const Database = require('better-sqlite3');
const path = require('path');


const dbPath = path.join(__dirname, 'event.db');
const db = new Database(dbPath);


db.pragma('foreign_keys = ON');


db.exec(`
    CREATE TABLE IF NOT EXISTS registrations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE COLLATE NOCASE,
        registration_date DATETIME DEFAULT CURRENT_TIMESTAMP
    );
`);


db.exec(`
    CREATE TABLE IF NOT EXISTS organisers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT NOT NULL UNIQUE COLLATE NOCASE,
        password_hash TEXT NOT NULL
    );
`);


console.log('Database connected successfully!');

module.exports = db;

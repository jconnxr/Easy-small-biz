import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const dbPath = process.env.DB_PATH || path.join(__dirname, "data", "app.db");
const db = new Database(dbPath);

// ---- SCHEMA BOOTSTRAP (V1.2) ----

db.exec(`
  CREATE TABLE IF NOT EXISTS business (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    type TEXT NOT NULL,
    contact_method TEXT,
    desired_action TEXT,
    phone TEXT,
    hours TEXT,
    location TEXT,
    value_statement TEXT,
    services TEXT,
    logo_url TEXT,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS website (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    business_id INTEGER NOT NULL,
    status TEXT NOT NULL,
    content TEXT NOT NULL,
    created_at TEXT NOT NULL,
    FOREIGN KEY (business_id) REFERENCES business(id)
  );

  CREATE TABLE IF NOT EXISTS lead (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    business_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    contact_info TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TEXT NOT NULL,
    FOREIGN KEY (business_id) REFERENCES business(id)
  );

  CREATE TABLE IF NOT EXISTS crm_record (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    business_id INTEGER NOT NULL UNIQUE,
    priority TEXT NOT NULL,
    last_activity TEXT NOT NULL,
    FOREIGN KEY (business_id) REFERENCES business(id)
  );
`);
// ---- END SCHEMA BOOTSTRAP ----

export default db;

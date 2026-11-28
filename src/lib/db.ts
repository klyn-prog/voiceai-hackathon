import "server-only";
import { mkdirSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

// The whole database is one file on this computer: data/chitchamp.db
// (Git ignores the data folder, so it is never uploaded to GitHub.)
// To move online later, replace this file and src/lib/store.ts only.

const DB_PATH = process.env.DATABASE_PATH ?? path.join(process.cwd(), "data", "chitchamp.db");
const MIGRATIONS_DIR = path.join(process.cwd(), "db", "migrations");

export function openDatabase(file: string = DB_PATH): DatabaseSync {
  if (file !== ":memory:") mkdirSync(path.dirname(file), { recursive: true });
  const db = new DatabaseSync(file);
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;      -- makes "delete" cascade to linked rows
    PRAGMA secure_delete = ON;     -- overwrites deleted data in the file
    PRAGMA busy_timeout = 5000;
  `);
  migrate(db);
  return db;
}

function migrate(db: DatabaseSync) {
  db.exec("create table if not exists _migrations (name text primary key, applied_at integer not null)");
  const done = new Set(
    (db.prepare("select name from _migrations").all() as { name: string }[]).map((r) => r.name),
  );
  const files = readdirSync(MIGRATIONS_DIR)
    .filter((f) => f.endsWith(".sql"))
    .sort();
  for (const file of files) {
    if (done.has(file)) continue;
    const sql = readFileSync(path.join(MIGRATIONS_DIR, file), "utf8");
    db.exec("begin");
    try {
      db.exec(sql);
      db.prepare("insert into _migrations (name, applied_at) values (?, ?)").run(file, Date.now());
      db.exec("commit");
    } catch (err) {
      db.exec("rollback");
      throw new Error(`Database update ${file} failed: ${(err as Error).message}`);
    }
  }
}

// One shared connection per server process (survives hot reloads in development).
const globalForDb = globalThis as unknown as { chitchampDb?: DatabaseSync };

export function db(): DatabaseSync {
  globalForDb.chitchampDb ??= openDatabase();
  return globalForDb.chitchampDb;
}

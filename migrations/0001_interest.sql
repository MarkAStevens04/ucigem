-- Interest list: one row per email.
CREATE TABLE IF NOT EXISTS interest (
	id INTEGER PRIMARY KEY AUTOINCREMENT,
	email TEXT NOT NULL UNIQUE,
	name TEXT NOT NULL,
	year TEXT,
	major TEXT,
	divisions TEXT,
	wants_lead INTEGER NOT NULL DEFAULT 0,
	created_at TEXT NOT NULL DEFAULT (datetime('now')),
	updated_at TEXT
);

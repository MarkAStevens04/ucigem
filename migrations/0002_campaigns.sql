-- Campaign tracking: short links, raw clicks, page visits, and who signed up from where.
-- Raw tables (clicks, visits) are append-only: nothing in the app deletes from them.

-- One row per campaign (a QR code / short link). Created in /admin/campaigns.
CREATE TABLE campaigns (
  code         TEXT PRIMARY KEY,          -- short code in ucigem.com/c/<code>, also sent as utm_id
  name         TEXT NOT NULL,             -- human label, e.g. "CBE110 presentation"
  presenter    TEXT,                      -- who presented / ran it, e.g. "John"
  source       TEXT NOT NULL,             -- utm_source, e.g. "cbe110"
  medium       TEXT NOT NULL,             -- utm_medium, from a fixed list (class-presentation, flyer, ...)
  campaign     TEXT NOT NULL,             -- utm_campaign, the umbrella push, e.g. "winter-2027-recruiting"
  content      TEXT NOT NULL,             -- utm_content, e.g. "john-2027-01-08"
  landing_path TEXT NOT NULL DEFAULT '/', -- where the short link sends people
  starts_at    TEXT,                      -- ISO UTC; when the presentation/tabling started ("likely" window)
  notes        TEXT,
  created_by   TEXT,
  created_at   TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  archived_at  TEXT
);

-- Every hit on /c/<code>, including bots and link scanners (flagged, never dropped).
CREATE TABLE clicks (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  code        TEXT NOT NULL,              -- kept even if the campaign is later deleted
  visitor_id  TEXT,
  ts          TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  is_bot      INTEGER NOT NULL DEFAULT 0,
  method      TEXT,
  user_agent  TEXT,
  referrer    TEXT,
  country     TEXT
);
CREATE INDEX clicks_code ON clicks (code, ts);

-- Every page view the site's JavaScript reports (bots that don't run JS never show up here).
CREATE TABLE visits (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  visitor_id   TEXT NOT NULL,
  ts           TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  path         TEXT NOT NULL,
  landing      INTEGER NOT NULL DEFAULT 0, -- 1 = first page of a page load (arrived from outside)
  referrer     TEXT,
  utm_source   TEXT,
  utm_medium   TEXT,
  utm_campaign TEXT,
  utm_content  TEXT,
  utm_term     TEXT,
  utm_id       TEXT,                       -- = campaigns.code when they came through a campaign link
  user_agent   TEXT,
  country      TEXT
);
CREATE INDEX visits_visitor ON visits (visitor_id, ts);
CREATE INDEX visits_utm_id ON visits (utm_id, ts);
CREATE INDEX visits_ts ON visits (ts);

-- Link interest sign-ups to the browser they came from.
ALTER TABLE interest ADD COLUMN visitor_id TEXT;
CREATE INDEX interest_visitor ON interest (visitor_id);

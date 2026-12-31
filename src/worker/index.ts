import { Hono } from "hono";
import { admin } from "./admin";
import type { AuthEnv } from "./auth";
import { handleShortLink, handleVisit, visitor } from "./tracking";

type Bindings = AuthEnv & {
	DB: D1Database;
	/** The built site (dist/client); see "assets" in wrangler.json. */
	ASSETS: Fetcher;
	/** Secret for the CSV export. Set with: npx wrangler secret put ADMIN_TOKEN */
	ADMIN_TOKEN?: string;
	/** "true" to only accept @uci.edu addresses (see wrangler.json vars). */
	REQUIRE_UCI_EMAIL?: string;
};

const app = new Hono<{ Bindings: Bindings }>();

/** The site's one real address. Every other hostname below permanently redirects here. */
const CANONICAL_HOST = "igematuci.com";
/** Old and alternate hostnames: ucigem.com (the domain before the move) and the www forms. */
const REDIRECT_HOSTS = new Set(["ucigem.com", "www.ucigem.com", "www.igematuci.com"]);

// Send old-domain visits (including printed QR codes at ucigem.com/c/<code>) to the same path and query on
// igematuci.com. 308 keeps the method and body, so a stray POST to the old domain still works.
app.use("*", async (c, next) => {
	const url = new URL(c.req.url);
	if (!REDIRECT_HOSTS.has(url.hostname.toLowerCase())) return next();
	url.protocol = "https:";
	url.hostname = CANONICAL_HOST;
	url.port = "";
	return c.redirect(url.toString(), c.req.method === "GET" || c.req.method === "HEAD" ? 301 : 308);
});

const DIVISIONS = new Set(["wet-lab", "dry-lab", "human-practices", "venture", "marketing", "web-development", "unsure"]);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** Add (or update) someone on the interest list. */
app.post("/api/interest", async (c) => {
	let body: Record<string, unknown>;
	try {
		body = await c.req.json();
	} catch {
		return c.json({ error: "Send the form as JSON." }, 400);
	}

	// Honeypot: real people never fill this hidden field.
	if (clean(body.company, 200)) return c.json({ ok: true });

	const name = clean(body.name, 100);
	const email = clean(body.email, 200).toLowerCase();
	const year = clean(body.year, 40);
	const major = clean(body.major, 120);
	const divisions = Array.isArray(body.divisions)
		? body.divisions.filter((d): d is string => typeof d === "string" && DIVISIONS.has(d))
		: [];
	const lead = body.lead === true ? 1 : 0;
	const referredBy = clean(body.referredBy, 80) || null;

	// "updates" = the short "stay up to date" form in the site footer: name and email only, any address.
	const updatesOnly = body.list === "updates";

	if (!name) return c.json({ error: "Add your name." }, 400);
	if (!EMAIL.test(email)) return c.json({ error: "That email address doesn't look right." }, 400);
	if (!updatesOnly) {
		if (c.env.REQUIRE_UCI_EMAIL === "true" && !email.endsWith("@uci.edu"))
			return c.json({ error: "Use your @uci.edu email so we can count you as a UCI student." }, 400);
		if (!year) return c.json({ error: "Choose your year." }, 400);
		if (!major) return c.json({ error: "Add your major (any major is welcome)." }, 400);
	}

	// Ties the sign-up to the campaign links this browser came through (see tracking.ts).
	const v = visitor(c.req.raw);

	const existing = await c.env.DB.prepare("SELECT 1 FROM interest WHERE email = ?").bind(email).first();
	if (updatesOnly) {
		// Never wipe details someone gave earlier on the longer form.
		await c.env.DB.prepare(
			`INSERT INTO interest (email, name, visitor_id, referred_by) VALUES (?1, ?2, ?3, ?4)
			 ON CONFLICT(email) DO UPDATE SET
			   name = excluded.name,
			   visitor_id = COALESCE(interest.visitor_id, excluded.visitor_id),
			   referred_by = COALESCE(excluded.referred_by, interest.referred_by),
			   updated_at = datetime('now')`,
		)
			.bind(email, name, v.id, referredBy)
			.run();
		if (v.setCookie) c.header("Set-Cookie", v.setCookie);
		return c.json({ ok: true, updated: !!existing });
	}
	await c.env.DB.prepare(
		`INSERT INTO interest (email, name, year, major, divisions, wants_lead, visitor_id, referred_by)
		 VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8)
		 ON CONFLICT(email) DO UPDATE SET
		   name = excluded.name, year = excluded.year, major = excluded.major,
		   divisions = excluded.divisions, wants_lead = excluded.wants_lead,
		   visitor_id = COALESCE(interest.visitor_id, excluded.visitor_id),
		   referred_by = COALESCE(excluded.referred_by, interest.referred_by),
		   updated_at = datetime('now')`,
	)
		.bind(email, name, year, major, divisions.join(","), lead, v.id, referredBy)
		.run();

	if (v.setCookie) c.header("Set-Cookie", v.setCookie);
	return c.json({ ok: true, updated: !!existing });
});

/** Public count, used for the "N UCI students have signed up" line. Counts @uci.edu addresses only. */
app.get("/api/interest/count", async (c) => {
	const row = await c.env.DB.prepare("SELECT COUNT(*) AS n FROM interest WHERE email LIKE '%@uci.edu'").first<{ n: number }>();
	c.header("Cache-Control", "public, max-age=120");
	return c.json({ count: row?.n ?? 0 });
});

/** Page-view beacon and campaign short links (see tracking.ts). */
app.post("/api/visit", handleVisit);
app.on(["GET", "HEAD"], "/c/:code", handleShortLink);

/** Director dashboard API, behind Cloudflare Access (see admin.ts and auth.ts). */
app.route("/api/admin", admin);

app.all("/api/*", (c) => c.json({ error: "Not found" }, 404));
// A bare /c or a malformed short link: send people to the homepage.
app.all("/c/*", (c) => c.redirect("/", 302));

// Everything else is the static site (with the single-page-app fallback from wrangler.json).
app.all("*", (c) => c.env.ASSETS.fetch(c.req.raw));

export default app;

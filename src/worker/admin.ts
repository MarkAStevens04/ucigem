import { Hono } from "hono";
import { ATTRIBUTION, isMedium, referralMatches, slugify } from "../shared/campaigns";
import { directorFromRequest, type AuthEnv } from "./auth";

/**
 * Director API, mounted at /api/admin. Every route requires a Cloudflare Access sign-in
 * (or, for the CSV export only, the legacy ADMIN_TOKEN).
 */

type Bindings = AuthEnv & { DB: D1Database; ADMIN_TOKEN?: string };
type Vars = { email: string };

export const admin = new Hono<{ Bindings: Bindings; Variables: Vars }>();

admin.use("*", async (c, next) => {
	// Legacy token access for the CSV export (scripts, spreadsheets).
	if (c.req.path.endsWith("/interest.csv")) {
		const token = c.req.query("token") ?? c.req.header("Authorization")?.replace(/^Bearer\s+/i, "");
		if (token && c.env.ADMIN_TOKEN && token === c.env.ADMIN_TOKEN) {
			c.set("email", "token");
			return next();
		}
	}
	const auth = await directorFromRequest(c.req.raw, c.env);
	if (!auth.ok) return c.json({ error: auth.error }, auth.status);
	c.set("email", auth.email);
	c.header("Cache-Control", "no-store");
	return next();
});

admin.get("/me", (c) => c.json({ email: c.get("email") }));

/* ---------------- Helpers ---------------- */

type Campaign = {
	code: string;
	name: string;
	presenter: string | null;
	source: string;
	medium: string;
	campaign: string;
	content: string;
	landing_path: string;
	starts_at: string | null;
	notes: string | null;
	created_by: string | null;
	created_at: string;
	archived_at: string | null;
};

/** D1 timestamps come as "YYYY-MM-DD HH:MM:SS" (UTC) or ISO; both become epoch ms. */
const ms = (s: string | null | undefined) => {
	if (!s) return NaN;
	return Date.parse(s.includes("T") ? s : `${s.replace(" ", "T")}Z`);
};
const DAY = 86_400_000;
const WINDOW = ATTRIBUTION.windowDays * DAY;
const LIKELY = ATTRIBUTION.likelyMinutes * 60_000;

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const CODE_ALPHABET = "abcdefghjkmnpqrstuvwxyz23456789"; // no 0/o, 1/l/i

function randomCode(len: number) {
	const bytes = crypto.getRandomValues(new Uint8Array(len));
	return Array.from(bytes, (b) => CODE_ALPHABET[b % CODE_ALPHABET.length]).join("");
}

function validLanding(p: string) {
	return p.startsWith("/") && !p.startsWith("//") && !p.startsWith("/admin") && !p.startsWith("/api") && !p.startsWith("/c/");
}

/** First visit per (campaign code, visitor) through a campaign link. */
async function taggedFirstVisits(db: D1Database, code?: string) {
	const q = code
		? db.prepare("SELECT utm_id, visitor_id, MIN(ts) AS first_ts FROM visits WHERE utm_id = ? GROUP BY utm_id, visitor_id").bind(code)
		: db.prepare("SELECT utm_id, visitor_id, MIN(ts) AS first_ts FROM visits WHERE utm_id IS NOT NULL GROUP BY utm_id, visitor_id");
	return (await q.all<{ utm_id: string; visitor_id: string; first_ts: string }>()).results;
}

async function signupsByVisitor(db: D1Database) {
	const { results } = await db
		.prepare("SELECT visitor_id, name, email, created_at FROM interest WHERE visitor_id IS NOT NULL")
		.all<{ visitor_id: string; name: string; email: string; created_at: string }>();
	return new Map(results.map((r) => [r.visitor_id, r]));
}

/** Sign-ups that answered "Did someone on the team tell you about us?" */
async function referrals(db: D1Database) {
	const { results } = await db
		.prepare("SELECT name, email, created_at, referred_by FROM interest WHERE referred_by IS NOT NULL AND referred_by != ''")
		.all<{ name: string; email: string; created_at: string; referred_by: string }>();
	return results;
}

/** Untagged arrivals inside a campaign's "likely" window (first visit per visitor). */
async function likelyFirstVisits(db: D1Database, startsAt: string) {
	const start = ms(startsAt);
	const { results } = await db
		.prepare(
			`SELECT visitor_id, MIN(ts) AS first_ts FROM visits
			 WHERE landing = 1 AND utm_id IS NULL AND utm_source IS NULL AND ts >= ? AND ts <= ?
			 GROUP BY visitor_id`,
		)
		.bind(new Date(start).toISOString(), new Date(start + LIKELY).toISOString())
		.all<{ visitor_id: string; first_ts: string }>();
	return results;
}

/** Counts sign-ups within the attribution window of each visitor's first visit. */
function attributedSignups(
	firsts: { visitor_id: string; first_ts: string }[],
	signups: Map<string, { name: string; email: string; created_at: string }>,
) {
	const out: { name: string; email: string; signed_up_at: string; first_visit_at: string; days_later: number }[] = [];
	for (const f of firsts) {
		const s = signups.get(f.visitor_id);
		if (!s) continue;
		const gap = ms(s.created_at) - ms(f.first_ts);
		// Small negative tolerance: the sign-up row and the visit can be written in either order.
		if (gap >= -60_000 && gap <= WINDOW) {
			out.push({
				name: s.name,
				email: s.email,
				signed_up_at: s.created_at,
				first_visit_at: f.first_ts,
				days_later: Math.max(0, Math.floor(gap / DAY)),
			});
		}
	}
	return out;
}

/* ---------------- Campaigns ---------------- */

admin.get("/campaigns", async (c) => {
	const db = c.env.DB;
	const [{ results: campaigns }, firsts, signups, { results: clicks }, refs] = await Promise.all([
		db.prepare("SELECT * FROM campaigns ORDER BY COALESCE(starts_at, created_at) DESC").all<Campaign>(),
		taggedFirstVisits(db),
		signupsByVisitor(db),
		db
			.prepare("SELECT code, COUNT(*) AS total, SUM(is_bot) AS bots FROM clicks GROUP BY code")
			.all<{ code: string; total: number; bots: number }>(),
		referrals(db),
	]);

	const byCode = new Map<string, { visitor_id: string; first_ts: string }[]>();
	for (const f of firsts) {
		const list = byCode.get(f.utm_id) ?? [];
		list.push(f);
		byCode.set(f.utm_id, list);
	}
	const clickMap = new Map(clicks.map((k) => [k.code, k]));

	return c.json({
		campaigns: campaigns.map((cp) => {
			const visitors = byCode.get(cp.code) ?? [];
			const referred = refs.filter((r) => referralMatches(r.referred_by, cp));
			// One person who scanned the link and also named the referrer counts once.
			const emails = new Set([...attributedSignups(visitors, signups).map((s) => s.email), ...referred.map((r) => r.email)]);
			return {
				...cp,
				visitors: visitors.length,
				signups: emails.size,
				referred: referred.length,
				clicks: clickMap.get(cp.code)?.total ?? 0,
				bot_clicks: clickMap.get(cp.code)?.bots ?? 0,
			};
		}),
	});
});

admin.get("/campaigns/:code", async (c) => {
	const db = c.env.DB;
	const code = c.req.param("code");
	const cp = await db.prepare("SELECT * FROM campaigns WHERE code = ?").bind(code).first<Campaign>();
	if (!cp) return c.json({ error: "No campaign with that code." }, 404);

	const [firsts, signups, clickStats, { results: recentClicks }, refs] = await Promise.all([
		taggedFirstVisits(db, code),
		signupsByVisitor(db),
		db
			.prepare(
				"SELECT COUNT(*) AS total, COALESCE(SUM(is_bot), 0) AS bots, COUNT(DISTINCT CASE WHEN is_bot = 0 THEN visitor_id END) AS unique_humans FROM clicks WHERE code = ?",
			)
			.bind(code)
			.first<{ total: number; bots: number; unique_humans: number }>(),
		db
			.prepare("SELECT ts, is_bot, method, user_agent, referrer, country FROM clicks WHERE code = ? ORDER BY ts DESC LIMIT 100")
			.bind(code)
			.all(),
		referrals(db),
	]);

	const confirmedIds = new Set(firsts.map((f) => f.visitor_id));
	const confirmedSignups = attributedSignups(firsts, signups);

	let likely = null;
	if (cp.starts_at) {
		const likelyFirsts = (await likelyFirstVisits(db, cp.starts_at)).filter((f) => !confirmedIds.has(f.visitor_id));
		const start = ms(cp.starts_at);
		const { results: others } = await db
			.prepare("SELECT code, name, starts_at FROM campaigns WHERE code != ? AND starts_at IS NOT NULL")
			.bind(code)
			.all<{ code: string; name: string; starts_at: string }>();
		likely = {
			window_minutes: ATTRIBUTION.likelyMinutes,
			visitors: likelyFirsts.length,
			signups: attributedSignups(likelyFirsts, signups),
			overlapping: others.filter((o) => Math.abs(ms(o.starts_at) - start) < LIKELY),
		};
	}

	return c.json({
		campaign: cp,
		window_days: ATTRIBUTION.windowDays,
		confirmed: { visitors: firsts.length, signups: confirmedSignups },
		likely,
		referred: refs
			.filter((r) => referralMatches(r.referred_by, cp))
			.map((r) => ({ name: r.name, email: r.email, signed_up_at: r.created_at, referred_by: r.referred_by })),
		clicks: { ...clickStats, recent: recentClicks },
	});
});

admin.post("/campaigns", async (c) => {
	let b: Record<string, unknown>;
	try {
		b = await c.req.json();
	} catch {
		return c.json({ error: "Send JSON." }, 400);
	}
	const name = str(b.name, 120);
	const presenter = str(b.presenter, 80) || null;
	const source = slugify(str(b.source, 60));
	const medium = str(b.medium, 40);
	const campaign = slugify(str(b.campaign, 60));
	const landing = str(b.landing_path, 200) || "/";
	const notes = str(b.notes, 2000) || null;
	const startsRaw = str(b.starts_at, 40);
	const starts = startsRaw ? new Date(startsRaw) : null;

	if (!name) return c.json({ error: "Give the campaign a name." }, 400);
	if (!source) return c.json({ error: "Add a source, like cbe110 or instagram." }, 400);
	if (!isMedium(medium)) return c.json({ error: "Choose a channel from the list." }, 400);
	if (!campaign) return c.json({ error: "Add the umbrella campaign, like winter-2027-recruiting." }, 400);
	if (!validLanding(landing)) return c.json({ error: "The landing page must be a path on this site, like / or /join." }, 400);
	if (starts && Number.isNaN(starts.getTime())) return c.json({ error: "That start time isn't a valid date." }, 400);

	const date = starts ? starts.toISOString().slice(0, 10) : "";
	const content = slugify(str(b.content, 80)) || [slugify(presenter ?? ""), date].filter(Boolean).join("-") || slugify(name);

	for (let attempt = 0; attempt < 8; attempt++) {
		const code = randomCode(attempt < 5 ? 4 : 6);
		try {
			await c.env.DB.prepare(
				`INSERT INTO campaigns (code, name, presenter, source, medium, campaign, content, landing_path, starts_at, notes, created_by)
				 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
			)
				.bind(code, name, presenter, source, medium, campaign, content, landing, starts?.toISOString() ?? null, notes, c.get("email"))
				.run();
			const row = await c.env.DB.prepare("SELECT * FROM campaigns WHERE code = ?").bind(code).first<Campaign>();
			return c.json({ campaign: row }, 201);
		} catch (e) {
			if (!String(e).includes("UNIQUE")) throw e;
		}
	}
	return c.json({ error: "Couldn't generate a unique code. Try again." }, 500);
});

admin.patch("/campaigns/:code", async (c) => {
	const code = c.req.param("code");
	let b: Record<string, unknown>;
	try {
		b = await c.req.json();
	} catch {
		return c.json({ error: "Send JSON." }, 400);
	}
	const sets: string[] = [];
	const vals: (string | null)[] = [];
	const set = (col: string, v: string | null) => {
		sets.push(`${col} = ?`);
		vals.push(v);
	};

	if ("archived" in b) set("archived_at", b.archived ? new Date().toISOString() : null);
	if ("name" in b) {
		const v = str(b.name, 120);
		if (!v) return c.json({ error: "Give the campaign a name." }, 400);
		set("name", v);
	}
	if ("presenter" in b) set("presenter", str(b.presenter, 80) || null);
	if ("notes" in b) set("notes", str(b.notes, 2000) || null);
	if ("starts_at" in b) {
		const raw = str(b.starts_at, 40);
		const d = raw ? new Date(raw) : null;
		if (d && Number.isNaN(d.getTime())) return c.json({ error: "That start time isn't a valid date." }, 400);
		set("starts_at", d?.toISOString() ?? null);
	}
	if ("landing_path" in b) {
		const v = str(b.landing_path, 200) || "/";
		if (!validLanding(v)) return c.json({ error: "The landing page must be a path on this site, like / or /join." }, 400);
		set("landing_path", v);
	}
	if (!sets.length) return c.json({ error: "Nothing to change." }, 400);

	const res = await c.env.DB.prepare(`UPDATE campaigns SET ${sets.join(", ")} WHERE code = ?`)
		.bind(...vals, code)
		.run();
	if (!res.meta.changes) return c.json({ error: "No campaign with that code." }, 404);
	const row = await c.env.DB.prepare("SELECT * FROM campaigns WHERE code = ?").bind(code).first<Campaign>();
	return c.json({ campaign: row });
});

/** Removes the campaign from the dashboard. Its raw clicks and visits are kept. */
admin.delete("/campaigns/:code", async (c) => {
	const res = await c.env.DB.prepare("DELETE FROM campaigns WHERE code = ?").bind(c.req.param("code")).run();
	if (!res.meta.changes) return c.json({ error: "No campaign with that code." }, 404);
	return c.json({ ok: true });
});

/* ---------------- Interest list ---------------- */

type InterestRow = {
	email: string;
	name: string;
	year: string;
	major: string;
	divisions: string;
	wants_lead: number;
	created_at: string;
	updated_at: string;
	visitor_id: string | null;
	referred_by: string | null;
};

async function interestWithAttribution(db: D1Database) {
	const [{ results: rows }, { results: campaigns }, { results: visits }] = await Promise.all([
		db.prepare("SELECT * FROM interest ORDER BY created_at DESC").all<InterestRow>(),
		db
			.prepare("SELECT code, name, starts_at, source, presenter, medium FROM campaigns")
			.all<{ code: string; name: string; starts_at: string | null; source: string; presenter: string | null; medium: string }>(),
		db
			.prepare(
				`SELECT visitor_id, ts, landing, utm_id, utm_source, utm_medium FROM visits
				 WHERE visitor_id IN (SELECT visitor_id FROM interest WHERE visitor_id IS NOT NULL)
				 ORDER BY ts`,
			)
			.all<{ visitor_id: string; ts: string; landing: number; utm_id: string | null; utm_source: string | null; utm_medium: string | null }>(),
	]);

	const names = new Map(campaigns.map((cp) => [cp.code, cp.name]));
	const timed = campaigns.filter((cp) => cp.starts_at).map((cp) => ({ ...cp, start: ms(cp.starts_at) }));
	const byVisitor = new Map<string, typeof visits>();
	for (const v of visits) {
		const list = byVisitor.get(v.visitor_id) ?? [];
		list.push(v);
		byVisitor.set(v.visitor_id, list);
	}

	return rows.map((r) => {
		const signed = ms(r.created_at);
		const before = (r.visitor_id ? byVisitor.get(r.visitor_id) ?? [] : []).filter(
			(v) => ms(v.ts) <= signed + 60_000 && signed - ms(v.ts) <= WINDOW,
		);
		const touches: string[] = [];
		for (const v of before) {
			const label = v.utm_id
				? names.get(v.utm_id) ?? `Deleted campaign (${v.utm_id})`
				: v.utm_source
					? `${v.utm_source}${v.utm_medium ? ` / ${v.utm_medium}` : ""}`
					: null;
			if (label && !touches.includes(label)) touches.push(label);
		}
		const likely: string[] = [];
		for (const v of before) {
			if (!v.landing || v.utm_id || v.utm_source) continue;
			const t = ms(v.ts);
			for (const cp of timed) if (t >= cp.start && t <= cp.start + LIKELY && !likely.includes(cp.name)) likely.push(cp.name);
		}
		return {
			...r,
			referral_match: r.referred_by ? (campaigns.find((cp) => referralMatches(r.referred_by, cp))?.name ?? null) : null,
			first_touch: touches[0] ?? null,
			touches,
			likely,
			visits: before.length,
		};
	});
}

admin.get("/interest", async (c) => c.json({ interest: await interestWithAttribution(c.env.DB) }));

/** CSV download (also reachable with ?token=ADMIN_TOKEN). */
admin.get("/interest.csv", async (c) => {
	const rows = await interestWithAttribution(c.env.DB);
	const cols = [
		"created_at",
		"name",
		"email",
		"year",
		"major",
		"divisions",
		"wants_lead",
		"first_touch",
		"touches",
		"likely",
		"referred_by",
		"referral_match",
		"visitor_id",
	] as const;
	const esc = (v: unknown) => `"${String(Array.isArray(v) ? v.join("; ") : (v ?? "")).replace(/"/g, '""')}"`;
	const csv = [cols.join(","), ...rows.map((r) => cols.map((k) => esc(r[k])).join(","))].join("\n");
	return c.body(csv, 200, {
		"Content-Type": "text/csv; charset=utf-8",
		"Content-Disposition": `attachment; filename="igematuci-interest-${new Date().toISOString().slice(0, 10)}.csv"`,
		"Cache-Control": "no-store",
	});
});

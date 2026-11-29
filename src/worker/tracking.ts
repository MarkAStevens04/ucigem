import type { Context } from "hono";
import { campaignUrl, UTM_KEYS } from "../shared/campaigns";
import { readCookie } from "./auth";

/**
 * Campaign tracking.
 *  - GET /c/<code>   short link: logs the click (bots included, flagged), then redirects to the UTM link.
 *  - POST /api/visit page-view beacon from the site's JavaScript.
 *
 * Both set a first-party "ucv" cookie holding a random visitor ID, so a later
 * interest-form sign-up can be tied back to the campaign that first brought them in.
 */

export const VISITOR_COOKIE = "ucv";
const MAX_AGE = 60 * 60 * 24 * 400; // 400 days, the most browsers allow

const BOT_UA =
	/bot|crawl|spider|slurp|preview|fetch|scan|monitor|facebookexternalhit|whatsapp|telegram|slack|discord|skype|embedly|vkshare|quora|pinterest|proofpoint|mimecast|barracuda|safelinks|urldefense|headless|phantom|python|curl|wget|httpclient|java\/|okhttp|go-http|axios|node-fetch|lighthouse/i;

export const isBot = (ua: string | null, method: string) => method !== "GET" || !ua || BOT_UA.test(ua);

/** Returns the visitor ID from the cookie, or a new one plus the Set-Cookie header to store it. */
export function visitor(req: Request) {
	const existing = readCookie(req, VISITOR_COOKIE);
	if (existing && /^[a-f0-9-]{36}$/.test(existing)) return { id: existing, setCookie: null as string | null };
	const id = crypto.randomUUID();
	const secure = new URL(req.url).protocol === "https:" ? "; Secure" : "";
	return { id, setCookie: `${VISITOR_COOKIE}=${id}; Path=/; Max-Age=${MAX_AGE}; HttpOnly; SameSite=Lax${secure}` };
}

const clip = (v: unknown, max: number) => (typeof v === "string" && v.trim() ? v.trim().slice(0, max) : null);
const country = (req: Request) => ((req as Request & { cf?: { country?: string } }).cf?.country ?? null) as string | null;

type Env = { Bindings: { DB: D1Database } };

/** Short link: /c/<code> */
export async function handleShortLink(c: Context<Env>) {
	const code = (c.req.param("code") ?? "").toLowerCase().slice(0, 40);
	const req = c.req.raw;
	const ua = req.headers.get("user-agent");
	const bot = isBot(ua, req.method);
	// Bots don't get a cookie, so they never pollute visitor counts.
	const v = bot ? { id: null, setCookie: null } : visitor(req);

	const campaign = await c.env.DB.prepare(
		"SELECT code, source, medium, campaign, content, landing_path FROM campaigns WHERE code = ?",
	)
		.bind(code)
		.first<{ code: string; source: string; medium: string; campaign: string; content: string; landing_path: string }>();

	// Log every hit, even unknown codes and deleted campaigns, so no data is lost.
	const log = c.env.DB.prepare(
		"INSERT INTO clicks (code, visitor_id, is_bot, method, user_agent, referrer, country) VALUES (?, ?, ?, ?, ?, ?, ?)",
	)
		.bind(code, v.id, bot ? 1 : 0, req.method, clip(ua, 400), clip(req.headers.get("referer"), 400), country(req))
		.run();
	try {
		c.executionCtx.waitUntil(log);
	} catch {
		await log;
	}

	const origin = new URL(req.url).origin;
	const target = campaign ? campaignUrl(origin, campaign) : new URL("/", origin).toString();
	const headers: Record<string, string> = { Location: target, "Cache-Control": "no-store" };
	if (v.setCookie) headers["Set-Cookie"] = v.setCookie;
	return new Response(null, { status: 302, headers });
}

/** Page-view beacon: POST /api/visit */
export async function handleVisit(c: Context<Env>) {
	let body: Record<string, unknown>;
	try {
		body = await c.req.json();
	} catch {
		return c.json({ error: "Send JSON." }, 400);
	}
	const path = clip(body.path, 300);
	if (!path || path.startsWith("/admin")) return c.json({ ok: true });

	const req = c.req.raw;
	const v = visitor(req);
	const utm = (body.utm ?? {}) as Record<string, unknown>;
	const vals = UTM_KEYS.map((k) => {
		const s = clip(utm[k], 120);
		return k === "utm_id" && s ? s.toLowerCase() : s;
	});

	await c.env.DB.prepare(
		`INSERT INTO visits (visitor_id, path, landing, referrer, utm_source, utm_medium, utm_campaign, utm_content, utm_term, utm_id, user_agent, country)
		 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
	)
		.bind(
			v.id,
			path,
			body.landing === true ? 1 : 0,
			clip(body.referrer, 400),
			...vals,
			clip(req.headers.get("user-agent"), 400),
			country(req),
		)
		.run();

	if (v.setCookie) c.header("Set-Cookie", v.setCookie);
	c.header("Cache-Control", "no-store");
	return c.json({ ok: true, visitorId: v.id });
}

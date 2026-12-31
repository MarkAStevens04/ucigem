import { UTM_KEYS } from "../../shared/campaigns";
import { analytics } from "../config/analytics";
import { fs, loadFullstory } from "./fullstory";

/**
 * The site's one analytics entry point. Pages call these three functions;
 * the tools behind them (our D1 visit log, Fullstory) are switched in config/analytics.ts.
 */

const isLocal = () => ["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname);
const isAdmin = (path: string) => path === "/admin" || path.startsWith("/admin/");

let fullstoryState: "off" | "running" | "paused" = "off";
let firstView = true;
let lastTracked = "";

function readUtm() {
	const q = new URLSearchParams(window.location.search);
	const utm: Record<string, string> = {};
	for (const k of UTM_KEYS) {
		const v = q.get(k);
		if (v) utm[k] = v;
	}
	return utm;
}

// Remember the last campaign tags for 30 days, so an Apply click days later still says where the person came from.
const UTM_STORE = "igem_utm";
const UTM_DAYS = 30;

function rememberUtm(utm: Record<string, string>) {
	try {
		localStorage.setItem(UTM_STORE, JSON.stringify({ utm, at: Date.now() }));
	} catch {
		/* storage blocked: fine */
	}
}

function recalledUtm(): Record<string, string> {
	const now = readUtm();
	if (Object.keys(now).length) return now;
	try {
		const saved = JSON.parse(localStorage.getItem(UTM_STORE) ?? "null") as { utm: Record<string, string>; at: number } | null;
		if (saved && Date.now() - saved.at < UTM_DAYS * 864e5) return saved.utm;
	} catch {
		/* ignore */
	}
	return {};
}

/** The application link with the visitor's campaign tags added (Tally fills hidden fields from these). */
export function applicationHref(url: string) {
	const utm = recalledUtm();
	if (!Object.keys(utm).length) return url;
	const u = new URL(url);
	for (const [k, v] of Object.entries(utm)) u.searchParams.set(k, v);
	return u.toString();
}

/** Call when someone clicks through to the application. Logged as a visit to "/apply" so it shows in our data. */
export function trackApplyClick(from: string) {
	fs("trackEvent", { name: "Apply Click", properties: { from } });
	if (!analytics.visitLogging.enabled) return;
	fetch("/api/visit", {
		method: "POST",
		headers: { "content-type": "application/json" },
		credentials: "same-origin",
		keepalive: true,
		body: JSON.stringify({ path: "/apply", landing: false, referrer: from, utm: recalledUtm() }),
	}).catch(() => {});
}

function syncFullstory(path: string) {
	const cfg = analytics.fullstory;
	if (!cfg.enabled || (isLocal() && !cfg.recordOnLocalhost)) return;
	if (isAdmin(path)) {
		// Never record the director dashboard: it shows people's details.
		if (fullstoryState === "running") {
			fs("shutdown");
			fullstoryState = "paused";
		}
		return;
	}
	if (fullstoryState === "off") {
		loadFullstory(cfg.orgId);
		fullstoryState = "running";
	} else if (fullstoryState === "paused") {
		fs("restart");
		fullstoryState = "running";
	}
}

/** Call on every route change. */
export function trackPageView(path: string) {
	// React's development mode runs effects twice; don't log the same view twice in a row.
	const key = path + window.location.search;
	if (key === lastTracked) return;
	lastTracked = key;
	syncFullstory(path);
	if (isAdmin(path)) return;

	const landing = firstView;
	firstView = false;
	const utm = readUtm();

	if (Object.keys(utm).length) rememberUtm(utm);
	if (landing && Object.keys(utm).length) fs("setProperties", { type: "user", properties: utm });

	if (!analytics.visitLogging.enabled) return;
	fetch("/api/visit", {
		method: "POST",
		headers: { "content-type": "application/json" },
		credentials: "same-origin",
		keepalive: true,
		body: JSON.stringify({
			path,
			landing,
			referrer: landing ? document.referrer || null : null,
			utm,
		}),
	})
		.then((r) => (r.ok ? r.json() : null))
		.then((d: { visitorId?: string } | null) => {
			if (d?.visitorId) fs("setProperties", { type: "user", properties: { visitorId: d.visitorId } });
		})
		.catch(() => {});
}

/** Call when someone signs up for updates. */
export function trackSignup(person: { email: string; name: string }) {
	if (analytics.fullstory.identifyOnSignup) {
		fs("setIdentity", { uid: person.email, properties: { displayName: person.name, email: person.email } });
	}
	fs("trackEvent", { name: "Interest Signup", properties: { form: "updates" } });
}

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

/** Call when someone joins the interest list. */
export function trackSignup(person: { email: string; name: string; year: string; divisions: string[]; lead: boolean }) {
	if (analytics.fullstory.identifyOnSignup) {
		fs("setIdentity", { uid: person.email, properties: { displayName: person.name, email: person.email } });
	}
	fs("trackEvent", {
		name: "Interest Signup",
		properties: { year: person.year, divisions: person.divisions, wantsLead: person.lead },
	});
}

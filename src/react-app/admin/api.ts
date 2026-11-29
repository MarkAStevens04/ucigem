import { site } from "../config/site";

export class ApiError extends Error {
	status: number;
	constructor(message: string, status: number) {
		super(message);
		this.status = status;
	}
}

export async function api<T>(path: string, init?: RequestInit & { json?: unknown }): Promise<T> {
	const res = await fetch(`/api/admin${path}`, {
		...init,
		credentials: "same-origin",
		headers: init?.json !== undefined ? { "content-type": "application/json" } : undefined,
		body: init?.json !== undefined ? JSON.stringify(init.json) : init?.body,
	});
	const data = (await res.json().catch(() => ({}))) as T & { error?: string };
	if (!res.ok) throw new ApiError(data.error ?? `Request failed (${res.status}).`, res.status);
	return data;
}

/** Links and QR codes always use the public domain, except when testing locally. */
export const publicOrigin = () =>
	["localhost", "127.0.0.1"].includes(window.location.hostname) ? window.location.origin : site.url;

/** D1 timestamps are "YYYY-MM-DD HH:MM:SS" (UTC) or ISO. */
export const toDate = (s: string | null | undefined) => (s ? new Date(s.includes("T") ? s : `${s.replace(" ", "T")}Z`) : null);

export const fmtDateTime = (s: string | null | undefined) =>
	toDate(s)?.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" }) ?? "";
export const fmtDate = (s: string | null | undefined) => toDate(s)?.toLocaleDateString(undefined, { dateStyle: "medium" }) ?? "";

/** ISO -> value for <input type="datetime-local"> in the viewer's time zone. */
export function toLocalInput(iso: string | null) {
	const d = toDate(iso);
	if (!d) return "";
	const off = d.getTimezoneOffset() * 60_000;
	return new Date(d.getTime() - off).toISOString().slice(0, 16);
}

export type Campaign = {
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

export type CampaignSummary = Campaign & { visitors: number; signups: number; referred: number; clicks: number; bot_clicks: number };

export type Signup = { name: string; email: string; signed_up_at: string; first_visit_at: string; days_later: number };

export type CampaignDetail = {
	campaign: Campaign;
	window_days: number;
	confirmed: { visitors: number; signups: Signup[] };
	likely: null | {
		window_minutes: number;
		visitors: number;
		signups: Signup[];
		overlapping: { code: string; name: string; starts_at: string }[];
	};
	referred: { name: string; email: string; signed_up_at: string; referred_by: string }[];
	clicks: {
		total: number;
		bots: number;
		unique_humans: number;
		recent: { ts: string; is_bot: number; method: string; user_agent: string | null; referrer: string | null; country: string | null }[];
	};
};

export type InterestRow = {
	email: string;
	name: string;
	year: string;
	major: string;
	divisions: string;
	wants_lead: number;
	created_at: string;
	referred_by: string | null;
	referral_match: string | null;
	first_touch: string | null;
	touches: string[];
	likely: string[];
	visits: number;
};

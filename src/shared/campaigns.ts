/**
 * Shared by the Worker and the admin pages. Edit the channel list here.
 *
 * Industry-standard UTM parameters:
 *   utm_source   where it came from      e.g. "cbe110", "instagram", "anteater-club"
 *   utm_medium   the kind of channel     one of MEDIUMS below (kept fixed so data stays comparable)
 *   utm_campaign the umbrella push       e.g. "winter-2027-recruiting"
 *   utm_content  which version           e.g. "john-2027-01-08" (presenter + date)
 *   utm_id       our campaign code       the short code in igematuci.com/c/<code>
 */

export const MEDIUMS = [
	{ id: "one-on-one", label: "One-on-one" },
	{ id: "class-presentation", label: "Class presentation" },
	{ id: "instagram-bio", label: "Instagram bio link" },
	{ id: "instagram-story", label: "Instagram story" },
	{ id: "flyer", label: "Flyer" },
	{ id: "tabling", label: "Tabling" },
	{ id: "club-email", label: "Club email" },
	{ id: "newsletter", label: "Newsletter" },
	{ id: "other", label: "Other" },
] as const;

export type MediumId = (typeof MEDIUMS)[number]["id"];
export const isMedium = (v: unknown): v is MediumId => MEDIUMS.some((m) => m.id === v);
export const mediumLabel = (id: string) => MEDIUMS.find((m) => m.id === id)?.label ?? id;

/** Attribution rules. */
export const ATTRIBUTION = {
	/** A sign-up counts for a campaign if it happens within this many days of the person's first visit from it. */
	windowDays: 30,
	/** Untagged visits this many minutes after a campaign's start time count as "likely" from it. */
	likelyMinutes: 60,
} as const;

export const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "utm_id"] as const;

/** "John Smith" -> "john-smith" */
export const slugify = (s: string) =>
	s
		.toLowerCase()
		.normalize("NFKD")
		.replace(/[̀-ͯ]/g, "")
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-+|-+$/g, "")
		.slice(0, 60);

export type CampaignFields = {
	code: string;
	source: string;
	medium: string;
	campaign: string;
	content: string;
	landing_path: string;
};

/** The full UTM link a short link redirects to. */
export function campaignUrl(origin: string, c: CampaignFields) {
	const url = new URL(c.landing_path || "/", origin);
	url.searchParams.set("utm_source", c.source);
	url.searchParams.set("utm_medium", c.medium);
	url.searchParams.set("utm_campaign", c.campaign);
	url.searchParams.set("utm_content", c.content);
	url.searchParams.set("utm_id", c.code);
	return url.toString();
}

/**
 * Does a typed referral ("Mark", "mark stevens") point at this campaign's person?
 * Matches the campaign's source or presenter, by full name or first name.
 * Only one-on-one campaigns get referral credit (see REFERRAL_MEDIUM).
 */
export const REFERRAL_MEDIUM = "one-on-one";
export function referralMatches(referredBy: string | null | undefined, c: { source: string; presenter: string | null; medium: string }) {
	if (c.medium !== REFERRAL_MEDIUM) return false;
	const r = slugify(referredBy ?? "");
	if (!r) return false;
	const first = r.split("-")[0];
	return [c.source, slugify(c.presenter ?? "")].some((k) => k && (k === r || k.split("-")[0] === first));
}

export const shortUrl = (origin: string, code: string) => `${origin.replace(/\/$/, "")}/c/${code}`;

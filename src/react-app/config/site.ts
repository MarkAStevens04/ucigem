/**
 * SITE CONFIG — the one file to edit for contact details, dates, links and brand.
 *
 * Everything here is plain data. Change a value, save, and redeploy (`npm run deploy`).
 * Set a link to `null` and the site shows a tasteful "coming soon" instead of a broken link.
 */

export const site = {
	name: "iGEM at UCI",
	shortName: "iGEM at UCI",
	season: 2027,
	/** Public address. Campaign short links and QR codes use this. */
	url: "https://igematuci.com",
	/** One sentence used in page descriptions and link previews. */
	description:
		"UC Irvine's first iGEM team: undergraduates using synthetic biology and machine learning to design yeast sensors to order, competing at the 2027 Grand Jamboree in Paris.",

	/**
	 * Contact addresses. Point each audience at a different inbox later if you like;
	 * for now they all go to the directors' inbox.
	 */
	contacts: {
		general: "directors@igematuci.com",
		students: "directors@igematuci.com",
		faculty: "directors@igematuci.com",
		sponsors: "directors@igematuci.com",
	},

	/** Social profiles. `url: null` renders as "coming soon". */
	socials: [
		{ label: "Instagram", url: null as string | null },
		{ label: "LinkedIn", url: null as string | null },
	],

	/**
	 * Recruitment. `applicationUrl: null` means the form isn't live yet:
	 * Apply buttons then point people to the "stay up to date" form instead.
	 * Apply links carry the visitor's campaign tags (utm_source etc.), so add
	 * hidden fields with those names in Tally to see where applicants came from.
	 */
	recruitment: {
		applicationUrl: "https://tally.so/r/yXJRR8" as string | null,
		/** Shown as written, so phrase it how you'd say it. */
		applicationsOpen: "now",
		applicationDeadline: "January 15, 2027",
		/** Exact cutoff, shown on the Join page next to the date. */
		applicationDeadlineTime: "11:59 p.m. PST",
		/** Info session; `null` hides it. */
		infoSession: null as null | { when: string; where: string },
		/**
		 * The public "N students have signed up" line only appears once the
		 * mailing list has this many @uci.edu sign-ups.
		 */
		showInterestCountAt: 25,
		/** Must match REQUIRE_UCI_EMAIL in wrangler.json. */
		requireUciEmail: true,
	},

	/** Sponsor packet PDF (put the file in /public and set e.g. "/sponsor-packet.pdf"). */
	sponsorPacketUrl: null as string | null,

	/**
	 * Brand. When Marketing ships a logo, drop it in /public and set `logoSrc`
	 * (e.g. "/logo.svg"). Colors live in src/react-app/styles/tokens.css.
	 */
	brand: {
		logoSrc: null as string | null,
		logoAlt: "iGEM at UCI",
	},
} as const;

export const mailto = (address: string, subject?: string) =>
	`mailto:${address}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;

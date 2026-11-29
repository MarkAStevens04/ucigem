/**
 * ANALYTICS CONFIG — turn tools on and off here.
 *
 * - Visit logging goes to our own database (D1) and powers /admin/campaigns.
 * - Fullstory records sessions so we can watch how people use the site.
 *   Sign-ups are tied to their email in Fullstory (`identifyOnSignup`).
 *
 * Neither runs on /admin pages.
 */
export const analytics = {
	visitLogging: {
		enabled: true,
	},
	fullstory: {
		enabled: true,
		orgId: "o-25HQCS-na1",
		/** Record sessions on localhost too (normally off so testing doesn't use the session quota). */
		recordOnLocalhost: false,
		/** After someone joins the interest list, label their Fullstory sessions with their email and name. */
		identifyOnSignup: true,
	},
} as const;

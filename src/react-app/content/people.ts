/**
 * PEOPLE — founders, leadership seats and faculty advisors.
 *
 * Adding a co-founder: copy the example block below into `founders`, fill it in,
 * and drop a square photo (at least 600×600) in /public/people/. The layout
 * adjusts automatically for 1, 2 or 3 founders. No photo? Initials are shown.
 *
 * Filling a leadership seat after interviews: set `person` on the seat.
 */

export type Person = {
	name: string;
	role: string;
	/** e.g. "M.S. Biomedical Engineering, UC Irvine" */
	affiliation: string;
	bio: string;
	/** Path under /public, e.g. "/people/mark-stevens.jpg". `null` shows initials. */
	photo: string | null;
	email?: string;
	linkedin?: string;
};

export const founders: Person[] = [
	{
		name: "Mark Stevens",
		role: "Founder",
		// TODO: add program, e.g. "M.S. ____, UC Irvine"
		affiliation: "Master's student, UC Irvine",
		bio: "Mark started UC Irvine iGEM so that undergraduates here get the same chance as students at Berkeley, Davis and Santa Cruz: a full year of real, student-led synthetic biology research. He leads project direction, faculty and sponsor relationships, and recruiting, and will train the team's first undergraduate Co-Presidents.",
		photo: null,
		email: "directors@ucigem.com",
	},
	// {
	// 	name: "Full Name",
	// 	role: "Co-Founder",
	// 	affiliation: "M.S. ____, UC Irvine",
	// 	bio: "Two or three sentences: background, what they own on the team, why they're doing this.",
	// 	photo: "/people/full-name.jpg",
	// 	linkedin: "https://www.linkedin.com/in/...",
	// },
];

export type Seat = {
	title: string;
	owns: string;
	person: Person | null;
};

export const leadershipSeats: Seat[] = [
	{
		title: "Co-President",
		owns: "Weekly operations, the season timeline and coordination between divisions",
		person: null,
	},
	{
		title: "Co-President",
		owns: "Day-to-day contact with iGEM HQ and the Executive Board agenda",
		person: null,
	},
];

/** Division Lead seats are generated from the divisions list; fill them here by slug. */
export const divisionLeads: Record<string, Person | null> = {
	"wet-lab": null,
	"dry-lab": null,
	"human-practices": null,
	venture: null,
	marketing: null,
	"web-development": null,
};

export type Advisor = {
	name: string;
	title: string;
	/** "Primary PI", "Secondary PI", "Advisor", "Instructor" */
	role: string;
	expertise: string;
	url?: string;
};

/** Faculty and grad advisors. Empty list shows the "we're looking for mentors" invitation. */
export const advisors: Advisor[] = [];

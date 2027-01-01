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
		bio: "Mark started iGEM at UCI so that undergraduates here get the same chance as students at Berkeley, Davis and Santa Cruz: a full year of real, student-led synthetic biology research. He leads project direction, faculty and sponsor relationships, and recruiting, and will train the team's first undergraduate Co-Presidents.",
		photo: "/people/mark-stevens.jpg",
		email: "directors@igematuci.com",
		linkedin: "https://www.linkedin.com/in/mark-stevens-697209256/",
	},
	{
		name: "Brian Li",
		role: "Co-Founder",
		affiliation: "Master's student, UC Irvine",
		bio: "Brian brings six years of pharmaceutical industry experience to iGEM at UCI, most recently at Kindeva Drug Delivery, where he ran stability studies and HPLC testing for early-stage drugs and analyzed the data in Python. He holds a BS in Biochemistry from UCLA and will mentor undergraduates as they plan, run and learn from their own experiments.",
		photo: "/people/brian-li.jpg",
		linkedin: "https://www.linkedin.com/in/brian-li-b18a36158/",
	},
	{
		name: "Nicholas Chen",
		role: "Co-Founder",
		affiliation: "Master's student, UC Irvine",
		bio: "Nicholas knows firsthand what student-led projects at UCI can do: as an undergraduate here, he led a UCI HackerFab team of materials, chemical and electrical engineers building a tube furnace to oxidize silicon. He holds a BS in Chemical Engineering from UCI, has analyzed data for colloid research, and will mentor undergraduates as they turn ideas into working projects.",
		photo: null,
		linkedin: "https://www.linkedin.com/in/nicholas-chen-b75137186/",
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

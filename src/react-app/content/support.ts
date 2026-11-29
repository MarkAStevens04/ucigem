/**
 * SPONSORS & FACULTY — budget, tiers, in-kind needs, sponsor list and faculty asks.
 * All dollar figures are planning estimates; update them as real quotes come in.
 */

export type BudgetLine = { item: string; amount: number; note: string };

export const budget: BudgetLine[] = [
	{
		item: "iGEM team fees",
		amount: 10000,
		note: "Registration and finalization, about €7,700–8,700 at 2026 rates. Missing the second payment withdraws the team.",
	},
	{
		item: "Grand Jamboree in Paris",
		amount: 20000,
		note: "Attendee tickets, flights and lodging for about 10 students.",
	},
	{
		item: "Lab reagents and consumables",
		amount: 8000,
		note: "Enzymes, kits, media, plastics, sequencing.",
	},
	{
		item: "DNA synthesis",
		amount: 2000,
		note: "Beyond the free gene fragments offered to iGEM teams.",
	},
	{
		item: "Outreach and education",
		amount: 1500,
		note: "Workshops, school visits, printing.",
	},
	{
		item: "Software and computing",
		amount: 500,
		note: "Most tools are free for iGEM teams; this covers the rest.",
	},
];

export const budgetTotal = budget.reduce((n, b) => n + b.amount, 0);

export type Tier = { name: string; amount: number; benefits: string[] };

/** Benefits are cumulative: each tier includes everything in the tiers before it. */
export const tiers: Tier[] = [
	{
		name: "Supporter",
		amount: 500,
		benefits: ["Your name on our website's sponsor page", "A thank-you on our social channels"],
	},
	{
		name: "Bronze",
		amount: 1500,
		benefits: ["Your logo on our website and competition wiki", "Your logo on our Jamboree poster"],
	},
	{
		name: "Silver",
		amount: 3000,
		benefits: ["Your logo on team shirts worn in Paris", "Quarterly progress updates from the team"],
	},
	{
		name: "Gold",
		amount: 6000,
		benefits: [
			"Top logo placement on our homepage and wiki",
			"Recognition in our Jamboree presentation",
			"A session to present your company or recruit from the team",
		],
	},
];

export const inKind = [
	{ item: "DNA synthesis", detail: "Gene fragments and oligos" },
	{ item: "Reagents and enzymes", detail: "Polymerases, assembly kits, assay reagents" },
	{ item: "Lab equipment", detail: "Loaned or donated plate readers, incubators, small equipment" },
	{ item: "Software and compute", detail: "Design tools, cloud GPU credits for protein models" },
	{ item: "Expertise", detail: "An hour with your scientists, regulatory or business people" },
];

export type Sponsor = { name: string; tier: string; logo: string | null; url?: string };

/** Add sponsors as they sign. Empty list shows the "become our first sponsor" slot. */
export const sponsors: Sponsor[] = [];

export const facultyAsks = [
	{
		role: "Primary PI",
		count: "1 needed",
		what: "iGEM requires one faculty member to register the team and authorize fee payments, sign off on the roster and the iGEM Safety Form, and host or help arrange bench space for summer 2027.",
		time: "We estimate about an hour a week, plus safety reviews at set checkpoints. Students run the operations, budget and fundraising.",
	},
	{
		role: "Secondary PI or faculty advisor",
		count: "1 to 3",
		what: "Mentoring in one area: enzyme engineering, protein machine learning, bioethics or entrepreneurship. Review our designs before we build them.",
		time: "About one to two hours a month.",
	},
	{
		role: "Graduate and postdoc mentors",
		count: "Several",
		what: "Teach protocols, supervise bench work, review code and models, or advise Human Practices on interviews.",
		time: "Flexible; usually an hour or two a week in spring and summer.",
	},
];

export const whatFacultyGet = [
	{
		title: "A trained pipeline into your lab",
		body: "Undergraduates who have already run a full research cycle in your area, and who often stay on as researchers.",
	},
	{
		title: "Broader impacts you can point to",
		body: "Undergraduate training, public outreach and education events are documented all year: useful for grant reports and NSF broader impacts.",
	},
	{
		title: "A team that funds itself",
		body: "Venture raises the budget from sponsors and grants, so the team doesn't draw on your research funds.",
	},
	{
		title: "UC Irvine on the international stage",
		body: "iGEM's Grand Jamboree in Paris brings together hundreds of teams from more than 40 countries. Other UC campuses have competed for years.",
	},
];

export const safetyPlan = [
	"A dedicated Safety Officer inside Wet Lab keeps training records and lab rules",
	"Work restricted to organisms and parts on iGEM's White List at Biosafety Level 1",
	"UCI Environmental Health & Safety biosafety training before anyone touches the bench",
	"The iGEM Safety Form drafted by students and reviewed by the PI before submission",
	"Human Practices interviews and surveys follow iGEM's human-subjects policy and UCI's rules",
];

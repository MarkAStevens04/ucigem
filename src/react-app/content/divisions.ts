/**
 * DIVISIONS — one record per division, lifted from "Docs/UCiGEM org structure.md".
 * The plasmid map, the divisions list, each division page and the interest form
 * all read from here, so edit copy in this file only.
 *
 * `seats` sizes each gene on the plasmid map, so keep it roughly accurate.
 */

export type GroupId = "research" | "society" | "information";

export const groups: Record<GroupId, { name: string; blurb: string }> = {
	research: { name: "Research", blurb: "Designs, builds and tests the science." },
	society: { name: "Society", blurb: "Makes sure it's needed, responsible and funded." },
	information: { name: "Information", blurb: "Tells the story to everyone else." },
};

export type Division = {
	slug: string;
	name: string;
	/** Short label for the plasmid map. */
	mapLabel: string;
	group: GroupId;
	/** Gene color on the plasmid map. */
	color: string;
	seats: number;
	tagline: string;
	mission: string;
	whatItDoes: string[];
	yearOneFocus: string;
	supports: string[];
	prizes: string[];
	roles: string;
	mustHave: string[];
	niceToHave: string[];
	notRequired: string;
	forLead: string;
	commitment: string;
	/** Compact version for lists. */
	hours: string;
	needsBiology: boolean;
	applicationQuestion: string;
	/** Word limit shown next to the question, e.g. "150 words". */
	applicationLimit?: string;
};

export const divisions: Division[] = [
	{
		slug: "wet-lab",
		name: "Wet Lab",
		mapLabel: "Wet Lab",
		group: "research",
		color: "#2E7D4F",
		seats: 6,
		tagline: "Build the DNA, grow the cells, measure whether it works.",
		mission:
			"Wet Lab builds the project at the bench: it turns designs into DNA, gets cells to express them, and measures whether they work. Without its data there is no Silver medal, because Silver needs at least one documented Design, Build, Test, Learn cycle.",
		whatItDoes: [
			"Designs and assembles genetic constructs: PCR, Gibson or Golden Gate assembly, transformation, sequence verification",
			"Builds sensor strains in yeast, then measures how each one responds across concentrations and conditions such as glucose, temperature and pH",
			"Writes and troubleshoots protocols, and keeps every experiment in a shared electronic notebook such as Benchling",
			"Documents new or improved parts in the iGEM Registry so they count toward medals and prizes",
			"Through the Safety Officer: runs biosafety training, drafts the iGEM Safety Form and keeps the lab's rules",
		],
		yearOneFocus:
			"Secure bench space with our faculty PI, run a training bootcamp in spring, then use the summer for one or two full test cycles on Dry Lab's top designs. A small, well-documented result beats a large, half-finished one.",
		supports: [
			"Gives Dry Lab measured data to fit and improve its models, and tells it which designs failed and why",
			"Gives Human Practices and Venture realistic numbers (cost, timelines, sensor performance) for interviews and the business case",
			"Gives Web Development and Marketing figures, photos and plain-language results",
		],
		prizes: ["Measurement", "New Basic, Composite or Improved Part", "Part Collection", "Safety and Security"],
		roles: "Wet Lab Lead, Safety Officer and about 4 more members (around 6 total)",
		mustHave: [
			"Reliability and follow-through",
			"Patience when experiments fail",
			"Careful record-keeping",
			"Availability for substantial lab time in summer 2027",
		],
		niceToHave: [
			"Lab courses or research experience with cloning, PCR, gels or cell culture",
			"Experience with Benchling or SnapGene",
		],
		notRequired: "Prior research. We train motivated first- and second-years.",
		forLead: "Real research-lab experience, comfort teaching others, and organized planning across several experiments.",
		commitment: "4 to 6 hours a week during the school year, rising to near full-time lab blocks in summer.",
		hours: "4–6 hrs/week, full-time blocks in summer",
		needsBiology: true,
		applicationQuestion:
			"You run a PCR and the gel shows no band where you expected one. What would you check, and in what order? No lab experience yet? Tell us how you'd figure it out.",
		applicationLimit: "150 words",
	},
	{
		// Drafted from the founder's direction (models that pick promoters for a target sensor response).
		// Finalize scope with the Dry Lab Lead and faculty PI.
		slug: "dry-lab",
		name: "Dry Lab",
		mapLabel: "Dry Lab",
		group: "research",
		color: "#7FAE45",
		seats: 3,
		tagline: "Teach a model to pick the genetic parts for any sensor we ask for.",
		mission:
			"Dry Lab designs on the computer before Wet Lab builds at the bench. For our project, that means modeling how promoter choices across the MAPK cascade shape a sensor's response, choosing which combinations are worth testing, and training a model that predicts the best promoters for sensitivities we've never built, so the lab spends its summer on the experiments that teach us the most.",
		whatItDoes: [
			"Builds mechanistic models of the receptor and the MAPK signaling cascade (differential equations)",
			"Uses machine learning to predict a sensor's response from its promoter combination and growth conditions",
			"Chooses which promoter combinations to test so each build teaches the model as much as possible",
			"Fits models to Wet Lab's measured data and uses them to pick the next round of designs",
			"Writes clean, documented code that can become a reusable software tool for future teams",
		],
		yearOneFocus:
			"Agree on one well-defined design question with Wet Lab in spring, have a prediction pipeline running by early summer, and close at least one loop where measured data changes the next round of designs.",
		supports: [
			"Gives Wet Lab ranked designs and predictions before each build cycle",
			"Gives Venture and Human Practices model-based estimates of cost, scale and performance",
			"Gives Web Development interactive figures that explain the models to judges",
		],
		prizes: ["Model", "Software Tool", "New Improved Part (with Wet Lab)"],
		roles: "Dry Lab Lead plus about 2 members (around 3 total)",
		mustHave: [
			"Python programming (or willingness to learn)",
			"Comfort learning unfamiliar math and reading papers",
			"Willingness to explain your models to biologists",
		],
		niceToHave: [
			"Machine learning coursework or projects (PyTorch, scikit-learn)",
			"Bioinformatics, systems biology or biochemistry",
			"Differential equations or cell signaling",
			"Git",
		],
		notRequired: "Wet-lab experience. A CS, math, physics or data science student who wants to learn biology is a great fit.",
		forLead: "Has built a real computational project, can explain models to non-experts, and plans compute work around lab timelines.",
		commitment: "3 to 5 hours a week, heaviest during spring design and between summer test cycles.",
		hours: "3–5 hrs/week",
		needsBiology: false,
		applicationQuestion:
			"There are 500 possible promoter combinations for our sensor, and we can afford to test 20 in the lab. How would you choose which 20? (Optional: link a computational project.)",
		applicationLimit: "150 words",
	},
	{
		slug: "human-practices",
		name: "Human Practices",
		mapLabel: "Human Practices",
		group: "society",
		color: "#C4557A",
		seats: 3,
		tagline: "Find out what people actually need, and change the design to match.",
		mission:
			"Human Practices makes sure we are building something people actually need, and building it responsibly. iGEM requires it for Silver, and for Gold wants proof it changed the project's purpose, design or execution.",
		whatItDoes: [
			"Interviews stakeholders: researchers, industry users, regulators, community members and critics, not just supporters",
			"Researches the ethical, legal, safety and environmental questions the project raises",
			"Closes the loop: turns what it learns into concrete design changes, and documents each one",
			"Runs education and outreach events with Marketing: workshops, school visits, public talks",
			"Makes sure interviews and surveys follow iGEM's human-subjects policy and UCI's rules",
		],
		yearOneFocus:
			"Start interviews early, before the design is locked, so feedback can still shape it. Keep a simple log of every conversation: who, when, what we learned, what we changed.",
		supports: [
			"Tells Wet Lab and Dry Lab which needs and constraints matter most to real users",
			"Shares one contact list with Venture, so customer-discovery interviews double as stakeholder input",
			"Gives Marketing and Web Development the human story behind the science",
		],
		prizes: ["Integrated Human Practices", "Education", "Inclusivity", "Sustainable Development Impact", "Safety and Security"],
		roles: "Human Practices Lead plus 1 to 2 members (2 to 3 total)",
		mustHave: [
			"Strong writing and speaking",
			"Curiosity about how science meets society",
			"Willingness to cold-email and interview strangers",
		],
		niceToHave: [
			"Public health, policy, ethics, philosophy, social science or science communication",
			"Survey or interview experience",
		],
		notRequired: "Lab experience. We want people who weigh many perspectives and step outside their comfort zone.",
		forLead: "Confident with professionals, organized at tracking outreach, and able to argue for design changes with the scientists.",
		commitment: "3 to 5 hours a week, heavier in spring when most interviews happen.",
		hours: "3–5 hrs/week",
		needsBiology: false,
		applicationQuestion:
			"Pick a technology in the news. Who might it help or harm, who would you interview first, and what would you ask them?",
		applicationLimit: "150 words",
	},
	{
		slug: "venture",
		name: "Venture",
		mapLabel: "Venture",
		group: "society",
		color: "#DDA12A",
		seats: 3,
		tagline: "Fund the season, and figure out where the project could go next.",
		mission:
			"Venture keeps the team funded this year and lays the groundwork to turn the project into something commercial later. In year one most of its time goes to sponsorships and grants, while keeping an eye on industry partners who could use or co-develop what we build.",
		whatItDoes: [
			"Fundraising: builds the sponsorship packet, pitches companies for cash and in-kind support (DNA, reagents, software), and finds campus funds and student-research grants",
			"Finance: the Treasurer sits here, owning the budget, purchasing, reimbursements and a monthly report to the Executive Board",
			"Grant writing: drafts applications and tracks deadlines in one shared calendar",
			"Commercialization: sizes the market, interviews potential customers and builds the pitch",
			"Industry links: finds collaborators, and talks to UCI Beall Applied Innovation early about IP and spin-out questions",
		],
		yearOneFocus:
			"Fund the iGEM team fees, lab supplies and Jamboree travel. Sign up for every free DNA and software offer. If the project is ready, enter the iGEM Startups BioHackathon in March.",
		supports: [
			"Pays for everything: no division works without a budget line",
			"Runs customer interviews together with Human Practices",
			"Gives Wet Lab and Dry Lab the cost and scale targets that make the project commercially credible",
		],
		prizes: ["Entrepreneurship", "Sustainable Development Impact (contributes)", "Best Presentation (contributes)"],
		roles: "Venture Lead, Treasurer and 1 member focused on sponsorships and grants (2 to 3 total)",
		mustHave: [
			"Persistence (most sponsor emails go unanswered)",
			"Comfort with numbers and spreadsheets",
			"Clear professional writing",
		],
		niceToHave: [
			"Business, economics or entrepreneurship coursework",
			"Pitch competitions, sales or startup experience",
			"Grant writing",
		],
		notRequired: "A science major. Business-minded students who are curious about biotech are welcome.",
		forLead: "Takes ownership of money, can stand in front of a company and ask for support, and thinks about where the project could go after iGEM.",
		commitment: "3 to 5 hours a week, with peaks around sponsor deadlines and fee payments.",
		hours: "3–5 hrs/week",
		needsBiology: false,
		applicationQuestion:
			"Our project isn't chosen yet. Write the subject line and first three sentences of an email asking a biotech company to sponsor us.",
		applicationLimit: "100 words",
	},
	{
		slug: "marketing",
		name: "Marketing",
		mapLabel: "Marketing",
		group: "information",
		color: "#7457C2",
		seats: 3,
		tagline: "Build the iGEM at UCI brand from nothing.",
		mission:
			"Marketing builds the iGEM at UCI brand from scratch, which makes it one of the most important divisions in year one. Nobody on campus knows the team exists yet. Students, faculty and sponsors will judge us first by how we look and sound, and Marketing makes that consistent everywhere.",
		whatItDoes: [
			"Brand identity: logo, colors, type, photo style and a short voice guide",
			"Recruitment campaigns: flyers, info-session promotion, tabling at campus events",
			"Social media and content: photos and short videos of the team at work, plus a supporter newsletter",
			"Unified voice: reviews all public copy so the website, sponsor packet and emails read as one organization",
			"Competition media: the promotion video, Jamboree visuals and presentation design",
		],
		yearOneFocus:
			"Ship brand v1 before recruitment, run the recruiting campaign, and hand Web Development a finished brand guide so every page looks like one family.",
		supports: [
			"Owns how the brand looks and sounds; Web Development turns it into a working site",
			"Designs Venture's sponsorship packet and pitch decks",
			"Turns lab progress into posts that non-scientists understand",
		],
		prizes: ["Best Promotion Video", "Best Presentation (supports)", "Education (supports)"],
		roles: "Marketing Lead plus 1 to 2 members (2 to 3 total), ideally a designer and a writer",
		mustHave: ["Consistency and attention to detail"],
		niceToHave: [
			"Examples of design, writing, video or social media work",
			"Figma, Adobe tools or Canva",
			"Photography or video editing",
			"Experience running a club or brand account",
		],
		notRequired: "A science background, though curiosity about it helps when translating results.",
		forLead: "Strong visual taste, can say no to off-brand work, and organized enough to keep a posting calendar going.",
		commitment: "3 to 5 hours a week, heaviest during recruitment and the two months before the Jamboree.",
		hours: "3–5 hrs/week",
		needsBiology: false,
		applicationQuestion:
			"Share 1 to 3 examples of your work. It can be anything you've designed: Instagram posts, flyers, course presentations, even outreach messages. Don't have anything? Try making a logo for the iGEM team (Canva and Figma are free). Then pitch our first Instagram post announcing the team.",
		applicationLimit: "Pitch: 75 words",
	},
	{
		slug: "web-development",
		name: "Web Development",
		mapLabel: "Web Dev",
		group: "information",
		color: "#2A93A8",
		seats: 2,
		tagline: "Build the site you're reading, then the wiki the judges read.",
		mission:
			"Web Development builds the team's home online: first this recruitment website, then the competition wiki, which is the main thing iGEM judges read. It uses modern front-end tools to make complex science clear, interactive and pleasant to explore.",
		whatItDoes: [
			"Recruitment website: keeps this site current through the year using Marketing's brand guide",
			"iGEM wiki: builds the official wiki on iGEM's own hosting, starting the skeleton by early summer",
			"Interactive science: charts, diagrams and small demos that explain results better than static text",
			"Quality: accessible, fast, mobile-friendly pages, with code in version control for next year's team",
		],
		yearOneFocus:
			"Grow this site into the permanent team site, and start the wiki skeleton by early summer instead of the last month.",
		supports: [
			"Gives every division a place to publish its work, with a content template and deadlines",
			"Turns Wet Lab and Dry Lab data into clear interactive figures for judges",
			"Builds sponsor recognition pages for Venture",
		],
		prizes: ["Best Wiki", "Software Tool (supports)", "Best Presentation (supports)"],
		roles: "Web Development Lead plus 1 member (about 2), growing to 3 for the wiki push",
		mustHave: [
			"HTML, CSS and JavaScript (or willingness to learn)",
			"Git (or willingness to learn)",
		],
		niceToHave: [
			"A project you can show: personal site, class project, hackathon",
			"A framework such as React, Next.js, Astro or Svelte",
			"UX or visual design sense",
			"Data visualization",
		],
		notRequired: "Biology knowledge. We explain the science; you make it clear.",
		forLead: "Has shipped a real site, plans content deadlines with other divisions, and writes code others can maintain.",
		commitment: "3 to 5 hours a week, heavy in the 6 to 8 weeks before the wiki freeze.",
		hours: "3–5 hrs/week",
		needsBiology: false,
		applicationQuestion:
			"Link a site or repo you built (or describe something you'd like to build). What was the hardest part, and how did you get past it?",
		applicationLimit: "100 words",
	},
];

export const totalSeats = divisions.reduce((n, d) => n + d.seats, 0);
export const divisionBySlug = (slug: string) => divisions.find((d) => d.slug === slug);

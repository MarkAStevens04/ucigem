/**
 * SEASON — timeline, application steps and FAQ.
 * Dates marked "(2026 dates)" come from iGEM's 2026 calendar; update when iGEM
 * publishes 2027.
 */
import { site } from "../config/site";

const r = site.recruitment;

export type Phase = { when: string; title: string; body: string; gate?: string };

export const timeline: Phase[] = [
	{
		when: `Now to ${r.applicationDeadline}`,
		title: "Applications open",
		body: `Apply by ${r.applicationDeadline}. It takes about 15 to 20 minutes.`,
	},
	{
		when: "Late January 2027",
		title: "Interviews and offers",
		body: "15 to 20 minute interviews with two people from different divisions. Offers go out within a week.",
	},
	{
		when: "February 2027",
		title: "Team formed, iGEM registration",
		body: "Leadership confirmed, Executive Board starts meeting weekly, and our faculty PI registers the team.",
		gate: "Requires a faculty Primary PI. Early registration closed Feb 12 in 2026.",
	},
	{
		when: "Spring quarter 2027",
		title: "Training and project design",
		body: "Lab and coding bootcamps, choosing the promoters and test conditions, first stakeholder interviews, and sponsor outreach.",
	},
	{
		when: "Summer 2027",
		title: "Design, Build, Test, Learn",
		body: "The core research: one or two full cycles in the lab, models updated with real data, and the wiki skeleton started.",
		gate: "Second iGEM fee due late July (2026 dates).",
	},
	{
		when: "Fall 2027",
		title: "Wiki, video and the Grand Jamboree",
		body: "Document the year on our wiki, record the presentation, and present to judges in Paris.",
	},
];

export const applySteps = [
	{ title: "Apply", body: `By ${r.applicationDeadline} at ${r.applicationDeadlineTime}. See the questions below.` },
	{ title: "Interview", body: "15 to 20 minutes, late January." },
	{ title: "Offer", body: "Within a week of interviews." },
];

/** From Docs/UCiGEM application.md. Division questions live in divisions.ts. */
export const coreQuestions = [
	{
		title: "Week one",
		limit: "150 words",
		prompt:
			"It's week one of iGEM at UCI. There's no lab protocol, no logo, no sponsors and no playbook yet. What's one thing you'd make happen, and how?",
	},
	{
		title: "No instructions",
		limit: "150 words",
		prompt:
			"Tell us about a time you had to figure something out without clear instructions or anyone to ask. What did you do? Any part of life counts.",
	},
];

export const lookingFor = [
	"Acting when instructions aren't clear",
	"Bringing solutions, not just problems",
	"Thinking outside the box",
	"Enthusiasm",
	"Fit with your division",
	"A schedule that holds together",
];

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
	{
		q: "Do I need lab or research experience?",
		a: "No. Wet Lab runs a training bootcamp in spring, and most other divisions don't touch a pipette at all. We care more about follow-through and curiosity than about your résumé.",
	},
	{
		q: "I'm not a biology major. Is there a place for me?",
		a: "Yes. Five of the six divisions don't need biology: Dry Lab wants programmers and ML people, Human Practices wants writers and policy thinkers, Venture wants business minds, Marketing wants designers, and Web Development wants developers.",
	},
	{
		q: "Can first-years apply?",
		a: "Yes, please. You need to be able to stay with the team through the Grand Jamboree in fall 2027. First- and second-years who stay on become next year's leaders.",
	},
	{
		q: "How much time does it take?",
		a: "Most divisions plan for 3 to 5 hours a week during the school year. Wet Lab is 4 to 6 hours a week and much more in summer, when the main experiments happen. Every division has a busy stretch; each division page says when.",
	},
	{
		q: "Do I need to be in Irvine over the summer?",
		a: "Wet Lab does, for bench work. Other divisions have more flexibility. We'll go over summer plans with you at the interview.",
	},
	{
		q: "Can I apply to more than one division?",
		a: "Pick a first choice and, if you like, a second. You answer one question for your first choice.",
	},
	{
		q: "How do I become a Co-President or Division Lead?",
		a: "Say so on the application. We'll add about 10 minutes on leadership to your interview. Every leadership role on the founding team is decided there.",
	},
	{
		q: "Does it cost anything?",
		a: "Membership is free. Venture raises money for iGEM's fees, lab supplies and travel to Paris, and our goal is that nobody is kept off the team by cost.",
	},
	{
		q: "I'm not sure yet. Can I just stay in the loop?",
		a: "Yes. Sign up for updates at the bottom of any page and we'll email you about info sessions and deadlines. Every UCI name on the list also helps show faculty and sponsors that students want this team.",
	},
	{
		q: "I'm a grad student or postdoc. Can I join?",
		a: "Yes, please! You'd join as a mentor: guiding the undergraduates, sharing what you know, and keeping meetings on track. Grad students and postdocs play a crucial role on the team. Fill out the same application, and choose \"Overgrad\" when it asks for your year.",
	},
];

import { InterestCount } from "../components/InterestForm";
import { Timeline } from "../components/Timeline";
import { Note, PageHead } from "../components/ui";
import { mailto, site } from "../config/site";
import { divisions, totalSeats } from "../content/divisions";
import { facultyAsks, safetyPlan, whatFacultyGet } from "../content/support";
import { Link, usePageMeta } from "../router";

export default function Faculty() {
	usePageMeta(
		`For faculty | ${site.name}`,
		"What UC Irvine iGEM asks of a faculty PI or mentor, and how the team is organized and kept safe.",
	);
	const contact = mailto(site.contacts.faculty, "Mentoring UC Irvine iGEM");

	return (
		<>
			<PageHead kicker="For faculty, postdocs and graduate students" title="Mentor UC Irvine's first iGEM team">
				<p>
					We're a student-run team with a written structure, a recruiting pipeline and a fundraising plan. What we
					can't do without is faculty: iGEM requires a Primary PI to register the team, and every good team has
					mentors who push its science further.
				</p>
				<p>
					<a className="btn btn--primary" href={contact}>
						Email the founder
					</a>
				</p>
			</PageHead>

			<section className="section wrap">
				<div className="section__head">
					<h2>What we'd ask of you</h2>
				</div>
				<div className="asks">
					{facultyAsks.map((a) => (
						<article key={a.role} className="ask">
							<header>
								<h3>{a.role}</h3>
								<span className="ask__count">{a.count}</span>
							</header>
							<p>{a.what}</p>
							<p className="ask__time">{a.time}</p>
						</article>
					))}
				</div>
				<Note>Registration needs the PI by early February, so this is our most urgent ask.</Note>
			</section>

			<section className="section wrap">
				<div className="section__head">
					<h2>What mentoring us gives you</h2>
				</div>
				<div className="benefits">
					{whatFacultyGet.map((b) => (
						<div key={b.title}>
							<h3>{b.title}</h3>
							<p>{b.body}</p>
						</div>
					))}
				</div>
			</section>

			<section className="section wrap split split--even">
				<div className="prose">
					<h2>How the team is organized</h2>
					<p>
						About {totalSeats} undergraduates across six divisions, led by two undergraduate Co-Presidents and six
						Division Leads chosen at structured interviews with a written rubric. The Executive Board meets weekly;
						a Treasurer tracks the budget and reports monthly.
					</p>
					<ul>
						{divisions.map((d) => (
							<li key={d.slug}>
								<Link to={`/divisions/${d.slug}`}>{d.name}</Link>: {d.tagline}
							</li>
						))}
					</ul>
					<p>
						<Link to="/team">Leadership and governance</Link>
					</p>
				</div>
				<div className="prose">
					<h2>Our safety approach</h2>
					<ul>
						{safetyPlan.map((s) => (
							<li key={s}>{s}</li>
						))}
					</ul>
					<p>Safety, lab work and anything that affects the PI's lab need the PI's sign-off.</p>
					<h2>Student demand</h2>
					<p>
						We're collecting an interest list from UCI students ahead of applications, due{" "}
						{site.recruitment.applicationDeadline}.
					</p>
					<InterestCount />
				</div>
			</section>

			<section className="section wrap">
				<div className="section__head">
					<h2>Season plan and the gates that matter</h2>
				</div>
				<Timeline showGates />
			</section>

			<section className="section wrap">
				<div className="closing">
					<h2>Let's talk for 20 minutes</h2>
					<p>
						We'd love to walk you through the plan, hear what would make this work for your lab, and answer any
						questions. Graduate students and postdocs who want to mentor are just as welcome.
					</p>
					<a className="btn btn--primary" href={contact}>
						Email {site.contacts.faculty}
					</a>
				</div>
			</section>
		</>
	);
}

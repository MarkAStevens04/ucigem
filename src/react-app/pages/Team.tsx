import { ApplyButton, PageHead, PersonCard, Portrait } from "../components/ui";
import { site } from "../config/site";
import { divisions } from "../content/divisions";
import { advisors, divisionLeads, founders, leadershipSeats, type Person } from "../content/people";
import { Link, usePageMeta } from "../router";

function Seat({ title, owns, person, color }: { title: string; owns: string; person: Person | null; color?: string }) {
	return (
		<li className={`seat${person ? " is-filled" : ""}`} style={color ? ({ "--gene": color } as React.CSSProperties) : undefined}>
			{person ? <Portrait person={person} size="sm" /> : <span className="seat__open" aria-hidden="true" />}
			<div>
				<p className="seat__title">{title}</p>
				<p className="seat__who">{person ? person.name : "Open, chosen at interviews"}</p>
				<p className="seat__owns">{owns}</p>
			</div>
		</li>
	);
}

export default function Team() {
	usePageMeta(`Team | ${site.name}`, "The founders, leadership structure and advisors of iGEM at UCI.");

	return (
		<>
			<PageHead title="The team">
				<p>
					We're in our founding year, so most seats below are still open. Every leadership role is decided at
					interviews in January.
				</p>
			</PageHead>

			<section className="section wrap">
				<div className="section__head">
					<h2>{founders.length > 1 ? "Founders" : "Founder"}</h2>
				</div>
				<div className={`founders founders--${Math.min(founders.length, 3)}`}>
					{founders.map((p) => (
						<PersonCard key={p.name} person={p} />
					))}
				</div>
			</section>

			<section className="section wrap">
				<div className="section__head">
					<h2>Leadership</h2>
					<p>
						Two undergraduate Co-Presidents run the team week to week; six Division Leads run their divisions.
						Together with the founders they form the Executive Board, which meets weekly and decides scope,
						budget and timeline.
					</p>
				</div>
				<ul className="seats">
					{leadershipSeats.map((s, i) => (
						<Seat key={i} {...s} />
					))}
					{divisions.map((d) => (
						<Seat
							key={d.slug}
							title={`${d.name} Lead`}
							owns={d.tagline}
							person={divisionLeads[d.slug] ?? null}
							color={d.color}
						/>
					))}
				</ul>
				<p className="seats__cta">
					Want one of these seats? Say so when you apply. <ApplyButton className="link-strong" from="team" />
				</p>
			</section>

			<section className="section wrap split split--even">
				<div className="prose">
					<h2>How decisions get made</h2>
					<ul>
						<li>
							<strong>Executive Board</strong> (founders, Co-Presidents, Division Leads) meets weekly for 30
							minutes on timeline, budget and handoffs.
						</li>
						<li>
							<strong>Consensus first.</strong> If the board deadlocks, the Co-Presidents decide; for project
							direction in year one, the founder has the final say.
						</li>
						<li>
							<strong>Faculty sign-off</strong> on safety, lab work and anything that affects the PI's lab.
						</li>
						<li>
							<strong>Built to last.</strong> Next year's leaders are chosen before the 2027 Jamboree and shadow
							the current leads through fall.
						</li>
					</ul>
				</div>
				<div className="prose">
					<h2>How we work week to week</h2>
					<ul>
						<li>
							<strong>All-hands</strong>, about an hour: each division gives a two-minute update and blockers get
							an owner.
						</li>
						<li>
							<strong>Division meetings</strong> run by each Lead.
						</li>
						<li>
							<strong>Monthly cross-division review</strong> where Human Practices presents what it learned and
							the team agrees on design changes.
						</li>
						<li>
							<strong>Shared tools:</strong> one chat workspace, shared docs, Benchling for lab records, GitHub
							for code.
						</li>
					</ul>
				</div>
			</section>

			<section className="section wrap">
				<div className="section__head">
					<h2>Faculty and advisors</h2>
				</div>
				{advisors.length ? (
					<ul className="advisors">
						{advisors.map((a) => (
							<li key={a.name}>
								<h3>{a.url ? <a href={a.url}>{a.name}</a> : a.name}</h3>
								<p className="person__role">
									{a.role}, <span>{a.title}</span>
								</p>
								<p>{a.expertise}</p>
							</li>
						))}
					</ul>
				) : (
					<div className="empty">
						<p>
							We're looking for UC Irvine faculty to serve as our Primary PI and mentors, and for graduate students
							and postdocs to advise each division.
						</p>
						<Link className="btn btn--ghost" to="/faculty">
							Interested in mentoring?
						</Link>
					</div>
				)}
			</section>
		</>
	);
}

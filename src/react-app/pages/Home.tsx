import { InterestCount, InterestForm } from "../components/InterestForm";
import { Plasmid } from "../components/Plasmid";
import { DivisionList } from "../components/DivisionList";
import { Timeline } from "../components/Timeline";
import { Note, usd } from "../components/ui";
import { site } from "../config/site";
import { totalSeats } from "../content/divisions";
import { budgetTotal } from "../content/support";
import { Link, usePageMeta } from "../router";

export default function Home() {
	usePageMeta(`${site.name}: founding team ${site.season}`, site.description);
	const r = site.recruitment;

	return (
		<>
			<section className="hero wrap">
				<div className="hero__copy">
					<p className="hero__season">Founding season, {site.season}</p>
					<h1 className="hero__title">UC Irvine's first iGEM team starts here.</h1>
					<p className="hero__lede">
						We're recruiting about {totalSeats} undergraduates to engineer an enzyme with synthetic biology and
						machine learning, and take it to the Grand Jamboree in Paris in fall {site.season}. Applications are
						due <strong>{r.applicationDeadline}</strong>.
					</p>
					<div className="hero__actions">
						<Link className="btn btn--primary" to="/join#interest">
							Join the interest list
						</Link>
						<Link className="btn btn--ghost" to="/divisions">
							See the six divisions
						</Link>
					</div>
					<Note className="hero__note">
						No lab experience needed.
						<br />
						Five of six divisions don't need biology at all.
					</Note>
				</div>
				<div className="hero__map">
					<Plasmid />
				</div>
			</section>

			<section className="section wrap">
				<div className="entry">
					<div className="entry__header" role="list" aria-label="Season at a glance">
						<div role="listitem">
							<span>Project</span>
							<b>Enzyme engineering (likely direction)</b>
						</div>
						<div role="listitem">
							<span>Team</span>
							<b>About {totalSeats} undergrads, 6 divisions</b>
						</div>
						<div role="listitem">
							<span>Applications due</span>
							<b>{r.applicationDeadline}</b>
						</div>
						<div role="listitem">
							<span>Destination</span>
							<b>Grand Jamboree, Paris, fall {site.season}</b>
						</div>
					</div>
					<div className="entry__body">
					<div className="prose">
						<h2>What is iGEM?</h2>
						<p>
							iGEM is the world's largest synthetic biology competition. Student teams spend a year designing,
							building and testing a genetically engineered system that solves a real problem, then defend it to
							judges in Paris. Teams are judged against medal criteria, not each other, so a first-year team
							that does careful, honest work can win gold.
						</p>
						<p>
							It's also more than lab work. Judges score how you talked to the people affected, how you modeled
							the system, how you'd fund and ship it, and how clearly you told the story. That's why we need
							programmers, writers, designers and business students as much as biologists.
						</p>
						<p>
							<Link to="/about">How iGEM works and how teams are judged</Link>
						</p>
					</div>
					<div className="entry__aside">
						<Note>
							Our likely project: machine learning proposes better enzymes, the lab builds and measures them,
							and the data trains the next round.
						</Note>
					</div>
					</div>
				</div>
			</section>

			<section className="section wrap">
				<div className="section__head">
					<h2>Find your division</h2>
					<p>
						Three groups, six divisions.
					</p>
				</div>
				<DivisionList />
			</section>

			<section className="section wrap">
				<div className="section__head">
					<h2>Team timeline</h2>
				</div>
				<Timeline />
			</section>

			<section className="section section--signup" id="signup">
				<div className="wrap signup">
					<div className="signup__why">
						<h2>Sign the interest list. It matters more than you'd think.</h2>
						<p>
							A brand-new team has to prove that students want it. When we ask a professor to be our PI, or a
							company to fund us, the first question is <em>how many students are in?</em> Every name on this
							list is part of the answer.
						</p>
						<p>
							It isn't a commitment. You'll get the application link, info-session dates and nothing else.
						</p>
						<InterestCount />
						<Note>Takes about 30 seconds.</Note>
					</div>
					<InterestForm id="interest-home" />
				</div>
			</section>

			<section className="section wrap">
				<div className="audiences">
					<article>
						<h2>For faculty</h2>
						<p>
							We're looking for a Primary PI and a few mentors in enzyme engineering, protein machine learning,
							bioethics and entrepreneurship. Students run operations and raise the budget; we need your
							guidance, your sign-off on safety, and help finding bench space.
						</p>
						<Link className="btn btn--ghost" to="/faculty">
							What we'd ask of a mentor
						</Link>
					</article>
					<article>
						<h2>For sponsors</h2>
						<p>
							A full iGEM season costs about {usd(budgetTotal)}. Sponsors in our founding year are recognized as
							founding sponsors on everything we publish, and get first access to a team of trained
							synthetic biologists, engineers and designers.
						</p>
						<Link className="btn btn--ghost" to="/sponsors">
							See sponsorship tiers
						</Link>
					</article>
				</div>
			</section>
		</>
	);
}

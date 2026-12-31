import { DivisionList } from "../components/DivisionList";
import { Plasmid } from "../components/Plasmid";
import { ApplyButton, Note, PageHead } from "../components/ui";
import { site } from "../config/site";
import { divisionBySlug, divisions, groups } from "../content/divisions";
import { divisionLeads } from "../content/people";
import { Link, usePageMeta } from "../router";
import NotFound from "./NotFound";

export function DivisionsIndex() {
	usePageMeta(`Divisions | ${site.name}`, "The six divisions of iGEM at UCI and who each one is looking for.");
	return (
		<>
			<PageHead title="Six divisions, one project">
				<p>
					Judges reward a project where human feedback changed the design, data fed the models, and the wiki tells
					it as one story. So every division matters, and they hand work to each other all year.
				</p>
			</PageHead>
			<section className="section wrap split">
				<div>
					<DivisionList />
				</div>
				<div className="split__aside">
					<Plasmid />
					<Note>Wet Lab is the biggest. The other five need about 2 or 3 people each.</Note>
				</div>
			</section>
		</>
	);
}

export function DivisionPage({ slug }: { slug: string }) {
	const d = divisionBySlug(slug);
	usePageMeta(d ? `${d.name} | ${site.name}` : `Not found | ${site.name}`, d?.tagline);
	if (!d) return <NotFound />;
	const idx = divisions.indexOf(d);
	const next = divisions[(idx + 1) % divisions.length];
	const lead = divisionLeads[d.slug];

	return (
		<article className="division" style={{ "--gene": d.color } as React.CSSProperties}>
			<header className="page-head wrap division__head">
				<p className="page-head__kicker">
					<Link to="/divisions">Divisions</Link> / {groups[d.group].name}
				</p>
				<h1>{d.name}</h1>
				<p className="division__tagline">{d.tagline}</p>
				<dl className="division__facts">
					<div>
						<dt>Seats</dt>
						<dd>About {d.seats}</dd>
					</div>
					<div>
						<dt>Time</dt>
						<dd>{d.hours}</dd>
					</div>
					<div>
						<dt>Lead</dt>
						<dd>{lead ? lead.name : "Open, chosen at interviews"}</dd>
					</div>
				</dl>
			</header>

			<div className="wrap division__body">
				<div className="prose">
					<p className="division__mission">{d.mission}</p>

					<h2>What you'd do</h2>
					<ul>
						{d.whatItDoes.map((x) => (
							<li key={x}>{x}</li>
						))}
					</ul>

					<h2>This year's focus</h2>
					<p>{d.yearOneFocus}</p>

					<h2>How it connects to the rest of the team</h2>
					<ul>
						{d.supports.map((x) => (
							<li key={x}>{x}</li>
						))}
					</ul>

					<h2>Who we're looking for</h2>
					<table className="criteria">
						<tbody>
							<tr>
								<th scope="row">Must have</th>
								<td>
									<ul>
										{d.mustHave.map((x) => (
											<li key={x}>{x}</li>
										))}
									</ul>
								</td>
							</tr>
							<tr>
								<th scope="row">Nice to have</th>
								<td>
									<ul>
										{d.niceToHave.map((x) => (
											<li key={x}>{x}</li>
										))}
									</ul>
								</td>
							</tr>
							<tr>
								<th scope="row">Not required</th>
								<td>{d.notRequired}</td>
							</tr>
							<tr>
								<th scope="row">For the Lead</th>
								<td>{d.forLead}</td>
							</tr>
						</tbody>
					</table>

					<h2>Time commitment</h2>
					<p>{d.commitment}</p>
					<p className="muted">Roles: {d.roles}.</p>
				</div>

				<aside className="division__aside">
					<div className="card-note">
						<h2>Your application question</h2>
						<p className="division__question">
							{d.applicationQuestion}
							{d.applicationLimit && <span className="muted"> ({d.applicationLimit})</span>}
						</p>
						<p className="muted">Everyone also answers two short core questions.</p>
						<ApplyButton from="division" />
					</div>
					<div className="card-note">
						<h2>iGEM prizes this division can lead</h2>
						<ul className="plain">
							{d.prizes.map((p) => (
								<li key={p}>{p}</li>
							))}
						</ul>
					</div>
				</aside>
			</div>

			<nav className="wrap division__next" aria-label="Next division">
				<Link to={`/divisions/${next.slug}`} style={{ "--gene": next.color } as React.CSSProperties}>
					<span className="muted">Next division</span>
					<b>{next.name}</b>
				</Link>
			</nav>
		</article>
	);
}

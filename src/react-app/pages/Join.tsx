import { InterestCount, InterestForm } from "../components/InterestForm";
import { Timeline } from "../components/Timeline";
import { PageHead } from "../components/ui";
import { mailto, site } from "../config/site";
import { divisions } from "../content/divisions";
import { applySteps, coreQuestions, faqs, lookingFor } from "../content/season";
import { Link, usePageMeta } from "../router";

export default function Join() {
	usePageMeta(`Join | ${site.name}`, `Apply to iGEM @ UCI by ${site.recruitment.applicationDeadline}.`);
	const r = site.recruitment;

	return (
		<>
			<PageHead title="Join the founding team">
				<p>
					Applications are due <strong>{r.applicationDeadline}</strong>. Start by signing the interest list: it
					takes 30 seconds, gets you the application link, and helps us show faculty and sponsors that UCI
					students want this team.
				</p>
			</PageHead>

			<section className="section section--signup" id="interest-section">
				<div className="wrap signup signup--centered">
					<div className="signup__why">
						<h2>Step one: the interest list</h2>
						<InterestCount />
						{r.infoSession && (
							<p>
								Info session: <strong>{r.infoSession.when}</strong>, {r.infoSession.where}.
							</p>
						)}
					</div>
					<InterestForm id="interest" />
				</div>
			</section>

			<section className="section wrap">
				<div className="section__head">
					<h2>How it works</h2>
				</div>
				<ol className="steps">
					{applySteps.map((s, i) => (
						<li key={s.title}>
							<span className="steps__num" aria-hidden="true">
								{i + 1}
							</span>
							<h3>{s.title}</h3>
							<p>{s.body}</p>
						</li>
					))}
				</ol>
				{r.applicationUrl && (
					<p>
						<a className="btn btn--primary" href={r.applicationUrl} target="_blank" rel="noreferrer">
							Open the application
						</a>
					</p>
				)}
			</section>

			<section className="section wrap" id="questions">
				<div className="section__head">
					<h2>Application questions</h2>
					<p>About 15 to 20 minutes. Include your résumé. No GPA or lab experience needed.</p>
				</div>
				<div className="split split--even">
					<div className="prose">
						<h3>Everyone answers</h3>
						<ol className="core-qs">
							{coreQuestions.map((q) => (
								<li key={q.title}>
									<b>{q.title}</b> <span className="muted">({q.limit})</span>
									<br />
									{q.prompt}
								</li>
							))}
						</ol>
						<p className="muted">
							Plus a few quick multiple-choice questions about your availability in 2027, and whether you're
							interested in leading.
						</p>
						<h3>What we look for</h3>
						<ul>
							{lookingFor.map((x) => (
								<li key={x}>{x}</li>
							))}
						</ul>
					</div>
					<div className="prose">
						<h3>Plus one question for your first-choice division</h3>
						<dl className="qlist">
							{divisions.map((d) => (
								<div key={d.slug} style={{ "--gene": d.color } as React.CSSProperties}>
									<dt>
										<Link to={`/divisions/${d.slug}`}>{d.name}</Link>
									</dt>
									<dd>
										{d.applicationQuestion}
										{d.applicationLimit && <span className="muted"> ({d.applicationLimit})</span>}
									</dd>
								</div>
							))}
						</dl>
					</div>
				</div>
			</section>

			<section className="section wrap">
				<div className="section__head">
					<h2>Team timeline</h2>
				</div>
				<Timeline />
			</section>

			<section className="section wrap" id="faq">
				<div className="section__head">
					<h2>Questions students ask</h2>
				</div>
				<div className="faq">
					{faqs.map((f) => (
						<details key={f.q}>
							<summary>{f.q}</summary>
							<p>{f.a}</p>
						</details>
					))}
				</div>
				<p>
					Something else? Email{" "}
					<a href={mailto(site.contacts.students, "Question about joining iGEM @ UCI")}>{site.contacts.students}</a>.
				</p>
			</section>
		</>
	);
}

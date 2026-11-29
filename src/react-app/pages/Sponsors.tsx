import { Note, PageHead, usd } from "../components/ui";
import { mailto, site } from "../config/site";
import { budget, budgetTotal, inKind, sponsors, tiers } from "../content/support";
import { usePageMeta } from "../router";

export default function Sponsors() {
	usePageMeta(
		`Sponsors | ${site.name}`,
		"Sponsor UC Irvine's first iGEM team: budget, sponsorship tiers and in-kind support.",
	);
	const contact = mailto(site.contacts.sponsors, "Sponsoring UC Irvine iGEM");
	const max = Math.max(...budget.map((b) => b.amount));

	return (
		<>
			<PageHead kicker="For sponsors and partners" title="Fund UC Irvine's first iGEM team">
				<p>
					Your support pays for a year of hands-on research by UC Irvine undergraduates, and puts your name in front
					of the next generation of synthetic biologists, engineers and founders.
				</p>
				<p className="page-head__actions">
					<a className="btn btn--primary" href={contact}>
						Talk to us about sponsoring
					</a>
					{site.sponsorPacketUrl && (
						<a className="btn btn--ghost" href={site.sponsorPacketUrl} download>
							Download the sponsor packet (PDF)
						</a>
					)}
				</p>
			</PageHead>

			<section className="section wrap split">
				<div>
					<div className="section__head">
						<h2>Where the money goes</h2>
						<p>Planning estimate for the {site.season} season: {usd(budgetTotal)}.</p>
					</div>
					<ul className="budget">
						{budget.map((b) => (
							<li key={b.item}>
								<div className="budget__row">
									<span className="budget__item">{b.item}</span>
									<span className="budget__amt">{usd(b.amount)}</span>
								</div>
								<div className="budget__bar" aria-hidden="true">
									<span style={{ width: `${(b.amount / max) * 100}%` }} />
								</div>
								<p className="budget__note">{b.note}</p>
							</li>
						))}
					</ul>
				</div>
				<div className="split__aside prose">
					<h2>Why sponsor iGEM</h2>
					<ul>
						<li>
							<strong>Recruit early.</strong> Meet trained undergraduates in synthetic biology, machine learning,
							business and design before anyone else does.
						</li>
						<li>
							<strong>Be seen internationally.</strong> The Grand Jamboree in Paris gathers hundreds of teams and
							thousands of participants every fall.
						</li>
						<li>
							<strong>Back responsible biotech.</strong> iGEM requires every team to document safety and its
							impact on people, not just results.
						</li>
					</ul>
					<Note>Every sponsor this season is listed as a founding sponsor, permanently.</Note>
				</div>
			</section>

			<section className="section wrap">
				<div className="section__head">
					<h2>Sponsorship tiers</h2>
					<p>Each tier includes everything in the tiers before it. Custom packages are welcome.</p>
				</div>
				<ol className="tiers">
					{tiers.map((t, i) => (
						<li key={t.name} className={`tier tier--${t.name.toLowerCase()}`}>
							<h3>{t.name}</h3>
							<p className="tier__amt">{usd(t.amount)}+</p>
							{i > 0 && <p className="tier__inherit">Everything in {tiers[i - 1].name}, plus:</p>}
							<ul>
								{t.benefits.map((b) => (
									<li key={b}>{b}</li>
								))}
							</ul>
						</li>
					))}
				</ol>
			</section>

			<section className="section wrap split split--even">
				<div className="prose">
					<h2>In-kind support</h2>
					<p>Products and expertise count toward tiers at their fair value.</p>
					<dl className="inkind">
						{inKind.map((k) => (
							<div key={k.item}>
								<dt>{k.item}</dt>
								<dd>{k.detail}</dd>
							</div>
						))}
					</dl>
				</div>
				<div>
					<h2 className="h-sub">Our sponsors</h2>
					{sponsors.length ? (
						<ul className="logos">
							{sponsors.map((s) => (
								<li key={s.name}>
									<a href={s.url} target="_blank" rel="noreferrer">
										{s.logo ? <img src={s.logo} alt={s.name} /> : s.name}
									</a>
								</li>
							))}
						</ul>
					) : (
						<div className="logo-slot">
							<p>Your logo here, first.</p>
							<p className="muted">We're signing our founding sponsors now.</p>
						</div>
					)}
				</div>
			</section>

			<section className="section wrap">
				<div className="closing">
					<h2>Let's find the right fit</h2>
					<p>
						Tell us what you'd like to support, and our Venture division will put together the right package and
						handle invoicing.
					</p>
					<a className="btn btn--primary" href={contact}>
						Email {site.contacts.sponsors}
					</a>
				</div>
			</section>
		</>
	);
}

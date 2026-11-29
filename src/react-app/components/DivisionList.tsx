import { divisions, groups, type GroupId } from "../content/divisions";
import { Link } from "../router";

export function DivisionList() {
	return (
		<div className="divlist">
			{(Object.keys(groups) as GroupId[]).map((g) => (
				<section key={g} className="divlist__group" aria-labelledby={`group-${g}`}>
					<header className="divlist__group-head">
						<h3 id={`group-${g}`}>{groups[g].name}</h3>
						<p>{groups[g].blurb}</p>
					</header>
					<ul>
						{divisions
							.filter((d) => d.group === g)
							.map((d) => (
								<li key={d.slug} style={{ "--gene": d.color } as React.CSSProperties}>
									<Link to={`/divisions/${d.slug}`} className="divrow">
										<span className="divrow__gene" aria-hidden="true" />
										<span className="divrow__name">{d.name}</span>
										<span className="divrow__tagline">{d.tagline}</span>
										<span className="divrow__meta">
											<span>about {d.seats} seats</span>
											<span>{d.hours}</span>
											{!d.needsBiology && <span className="tag">No biology needed</span>}
										</span>
									</Link>
								</li>
							))}
					</ul>
				</section>
			))}
		</div>
	);
}

import type { ReactNode } from "react";
import { site } from "../config/site";
import type { Person } from "../content/people";
import { Link } from "../router";

/** The wordmark, or Marketing's logo once `site.brand.logoSrc` is set. */
export function Logo() {
	if (site.brand.logoSrc) return <img src={site.brand.logoSrc} alt={site.brand.logoAlt} className="logo__img" />;
	return (
		<span className="logo">
			<svg viewBox="0 0 32 32" aria-hidden="true" className="logo__mark">
				<circle cx="16" cy="16" r="11" fill="none" stroke="currentColor" strokeWidth="2.5" />
				<path d="M16 5 A11 11 0 0 1 27 16" fill="none" stroke="var(--gold)" strokeWidth="5" />
				<path d="M8.2 23.8 A11 11 0 0 1 5 16" fill="none" stroke="var(--pen)" strokeWidth="5" />
			</svg>
			<span className="logo__text">
				UC Irvine <b>iGEM</b>
			</span>
		</span>
	);
}

/** A handwritten note in the margin, in blue pen. */
export function Note({ children, className = "" }: { children: ReactNode; className?: string }) {
	return <aside className={`note ${className}`}>{children}</aside>;
}

/** Apply button that falls back to the interest list until the form is live. */
export function ApplyButton({ className = "btn btn--primary" }: { className?: string }) {
	const url = site.recruitment.applicationUrl;
	if (url)
		return (
			<a className={className} href={url} target="_blank" rel="noreferrer">
				Apply by {site.recruitment.applicationDeadline.replace(/, \d{4}$/, "")}
			</a>
		);
	return (
		<Link className={className} to="/join#interest">
			Join the interest list
		</Link>
	);
}

export function PageHead({ kicker, title, children }: { kicker?: string; title: string; children?: ReactNode }) {
	return (
		<header className="page-head wrap">
			{kicker && <p className="page-head__kicker">{kicker}</p>}
			<h1>{title}</h1>
			{children && <div className="page-head__lede">{children}</div>}
		</header>
	);
}

const initials = (name: string) =>
	name
		.split(/\s+/)
		.map((p) => p[0])
		.slice(0, 2)
		.join("")
		.toUpperCase();

export function Portrait({ person, size = "lg" }: { person: Person; size?: "lg" | "sm" }) {
	return (
		<div className={`portrait portrait--${size}`}>
			{person.photo ? <img src={person.photo} alt="" loading="lazy" /> : <span>{initials(person.name)}</span>}
		</div>
	);
}

export function PersonCard({ person }: { person: Person }) {
	return (
		<article className="person">
			<Portrait person={person} />
			<div className="person__body">
				<h3>{person.name}</h3>
				<p className="person__role">
					{person.role}, <span>{person.affiliation}</span>
				</p>
				<p>{person.bio}</p>
				{(person.email || person.linkedin) && (
					<p className="person__links">
						{person.email && <a href={`mailto:${person.email}`}>Email</a>}
						{person.linkedin && (
							<a href={person.linkedin} target="_blank" rel="noreferrer">
								LinkedIn
							</a>
						)}
					</p>
				)}
			</div>
		</article>
	);
}

export const usd = (n: number) => "$" + n.toLocaleString("en-US");

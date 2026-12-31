import type { ReactNode } from "react";
import { site } from "../config/site";
import { applicationHref, trackApplyClick } from "../analytics";
import type { Person } from "../content/people";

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
				<b>iGEM</b> at UCI
			</span>
		</span>
	);
}

/** A handwritten note in the margin, in blue pen. */
export function Note({ children, className = "" }: { children: ReactNode; className?: string }) {
	return <aside className={`note ${className}`}>{children}</aside>;
}

/** Apply button: opens the application (with campaign tags), or the "stay up to date" form until it's live. */
export function ApplyButton({
	className = "btn btn--primary",
	from = "site",
	children,
}: {
	className?: string;
	/** Where on the site the click came from, for analytics. */
	from?: string;
	children?: ReactNode;
}) {
	const url = site.recruitment.applicationUrl;
	if (url)
		return (
			<a
				className={`${className} btn--apply`}
				href={applicationHref(url)}
				target="_blank"
				rel="noreferrer"
				onClick={() => trackApplyClick(from)}
			>
				{children ?? `Apply by ${site.recruitment.applicationDeadline.replace(/, \d{4}$/, "")}`}
			</a>
		);
	return (
		<a className={className} href="#updates">
			Get updates
		</a>
	);
}

/** Small "not ready yet?" link down to the footer sign-up. */
export function UpdatesLink({ children = "Not ready to apply? Get updates" }: { children?: ReactNode }) {
	return (
		<a className="updates-link" href="#updates">
			{children}
		</a>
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

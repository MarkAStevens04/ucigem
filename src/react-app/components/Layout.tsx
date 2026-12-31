import { useState, type ReactNode } from "react";
import { mailto, site } from "../config/site";
import { Link, usePath } from "../router";
import { UpdatesForm } from "./InterestForm";
import { useReveal } from "./motion";
import { ApplyButton, Logo } from "./ui";

const nav = [
	{ to: "/divisions", label: "Divisions" },
	{ to: "/project", label: "Project" },
	{ to: "/join", label: "Join" },
	{ to: "/team", label: "Team" },
	{ to: "/about", label: "About iGEM" },
	{ to: "/faculty", label: "For faculty" },
	{ to: "/sponsors", label: "For sponsors" },
];

export function Layout({ children }: { children: ReactNode }) {
	const path = usePath();
	// The menu stays open only on the page where it was opened, so navigating closes it.
	const [openOn, setOpenOn] = useState<string | null>(null);
	const open = openOn === path;
	useReveal(path);

	return (
		<>
			<a className="skip" href="#main">
				Skip to content
			</a>
			<header className="site-header">
				<div className="wrap site-header__inner">
					<Link to="/" className="site-header__home" aria-label={`${site.name} home`}>
						<Logo />
					</Link>
					<button
						className="site-header__toggle"
						aria-expanded={open}
						aria-controls="site-nav"
						onClick={() => setOpenOn(open ? null : path)}
					>
						{open ? "Close" : "Menu"}
					</button>
					<nav id="site-nav" className={`site-nav${open ? " is-open" : ""}`} aria-label="Main">
						<ul>
							{nav.map((n) => (
								<li key={n.to}>
									<Link to={n.to} aria-current={path === n.to || path.startsWith(n.to + "/") ? "page" : undefined}>
										{n.label}
									</Link>
								</li>
							))}
						</ul>
						<ApplyButton className="btn btn--primary btn--small" from="header" />
					</nav>
				</div>
			</header>
			<main id="main">{children}</main>
			<footer className="site-footer">
				<div className="wrap site-footer__updates">
					<div>
						<h2>Stay up to date on iGEM at UCI</h2>
						<p>Application deadlines, info sessions and what the team is building.</p>
					</div>
					<UpdatesForm />
				</div>
				<div className="wrap site-footer__grid">
					<div>
						<Logo />
						<p className="site-footer__line">
							A student team at the University of California, Irvine, founded in 2026 to compete in iGEM {site.season}.
						</p>
					</div>
					<div>
						<h2>Get in touch</h2>
						<ul>
							<li>
								Students: <a href={mailto(site.contacts.students, "iGEM at UCI question")}>{site.contacts.students}</a>
							</li>
							<li>
								<Link to="/faculty">Faculty and mentors</Link>
							</li>
							<li>
								<Link to="/sponsors">Sponsors and partners</Link>
							</li>
							<li>
								<Link to="/contact">All contacts</Link>
							</li>
						</ul>
					</div>
					<div>
						<h2>Follow</h2>
						<ul>
							{site.socials.map((s) => (
								<li key={s.label}>
									{s.url ? (
										<a href={s.url} target="_blank" rel="noreferrer">
											{s.label}
										</a>
									) : (
										<span className="muted">{s.label} (coming soon)</span>
									)}
								</li>
							))}
						</ul>
					</div>
				</div>
				<p className="wrap site-footer__legal">
					iGEM at UCI is a student team and is not an official publication of the University of California, Irvine or
					the iGEM Foundation. This site uses cookies. <Link to="/privacy">Privacy</Link>.
				</p>
			</footer>
		</>
	);
}

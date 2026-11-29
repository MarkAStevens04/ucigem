import { PageHead } from "../components/ui";
import { mailto, site } from "../config/site";
import { Link, usePageMeta } from "../router";

const rows = [
	{ who: "Students", why: "Questions about joining, divisions or the application", email: site.contacts.students, subject: "Question about joining UC Irvine iGEM", page: "/join" },
	{ who: "Faculty and mentors", why: "Serving as PI, advisor or mentor", email: site.contacts.faculty, subject: "Mentoring UC Irvine iGEM", page: "/faculty" },
	{ who: "Sponsors and partners", why: "Funding, in-kind support and collaborations", email: site.contacts.sponsors, subject: "Sponsoring UC Irvine iGEM", page: "/sponsors" },
	{ who: "Everyone else", why: "Press, outreach events, other iGEM teams", email: site.contacts.general, subject: "Hello UC Irvine iGEM", page: null },
];

export default function Contact() {
	usePageMeta(`Contact | ${site.name}`);
	return (
		<>
			<PageHead title="Contact us" />
			<section className="section wrap">
				<ul className="contacts">
					{rows.map((r) => (
						<li key={r.who}>
							<h2>{r.who}</h2>
							<p>{r.why}</p>
							<p>
								<a href={mailto(r.email, r.subject)}>{r.email}</a>
								{r.page && (
									<>
										{" "}
										<span className="muted">or see</span> <Link to={r.page}>the {r.who.toLowerCase().split(" ")[0]} page</Link>
									</>
								)}
							</p>
						</li>
					))}
				</ul>
				<h2 className="h-sub">Follow</h2>
				<ul className="plain">
					{site.socials.map((s) => (
						<li key={s.label}>
							{s.url ? <a href={s.url}>{s.label}</a> : <span className="muted">{s.label} (coming soon)</span>}
						</li>
					))}
				</ul>
			</section>
		</>
	);
}

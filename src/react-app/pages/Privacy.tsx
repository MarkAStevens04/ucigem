import { PageHead } from "../components/ui";
import { mailto, site } from "../config/site";
import { usePageMeta } from "../router";

/** Plain-language privacy note. Keep it in sync with config/analytics.ts. */
export default function Privacy() {
	usePageMeta(`Privacy | ${site.name}`, "What iGEM at UCI collects on this site and why.");
	return (
		<>
			<PageHead title="Privacy">
				<p>What this site collects, and why.</p>
			</PageHead>
			<section className="section wrap">
				<div className="prose">
					<h2>The mailing list</h2>
					<p>
						When you sign up for updates, we store your name and email. Team directors use it to email you about
						the team and to show faculty and sponsors how many students are interested. We never sell it or share
						it outside the team.
					</p>
					<h2>Applications</h2>
					<p>
						Applications are submitted through Tally, a form service, and read by the team's directors and
						reviewers.
					</p>
					<h2>Cookies</h2>
					<p>
						We use cookies to see which of our outreach methods bring people to the team. That tells us which
						presentations, posts, flyers and other initiatives work best. If you sign up for updates, this is
						linked to your sign-up.
					</p>
					<h2>Continuous improvement</h2>
					<p>
						We use Fullstory to watch how people use the site, so we can make sure pages are seamless and clear.
						Activity on the site is linked to actions like signing up for updates, including your name and
						email if you sign up.
					</p>
					<h2>Questions or deletion</h2>
					<p>
						Email <a href={mailto(site.contacts.general, "Privacy request")}>{site.contacts.general}</a> and we'll
						answer, or delete your information.
					</p>
				</div>
			</section>
		</>
	);
}

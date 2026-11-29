import { PageHead } from "../components/ui";
import { mailto, site } from "../config/site";
import { usePageMeta } from "../router";

/** Plain-language privacy note. Keep it in sync with config/analytics.ts. */
export default function Privacy() {
	usePageMeta(`Privacy | ${site.name}`, "What UC Irvine iGEM collects on this site and why.");
	return (
		<>
			<PageHead title="Privacy">
				<p>What this site collects, and why.</p>
			</PageHead>
			<section className="section wrap">
				<div className="prose">
					<h2>The interest list</h2>
					<p>
						When you join, we store your name, email, year, major, the divisions you picked and whether you might
						want to lead. Team directors use it to email you about joining and to show faculty and sponsors that
						students want this team. We never sell it or share it outside the team.
					</p>
					<h2>Cookies</h2>
					<p>
						We use cookies to see which of our outreach methods bring people to the team. That tells us which
						presentations, posts, flyers and other initiatives work best. If you join the interest list, this is
						linked to your sign-up.
					</p>
					<h2>Continuous improvement</h2>
					<p>
						We use Fullstory to watch how people use the site, so we can make sure pages are seamless and clear.
						Activity on the site is linked to actions like joining the interest list, including your name and
						email if you join.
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

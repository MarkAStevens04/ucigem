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
					<h2>How people find us</h2>
					<p>
						A cookie gives your browser a random ID, and we log which pages it visits and which of our links or QR
						codes brought it here. That tells us which presentations, posts and flyers work. If you join the
						interest list, that history is linked to your sign-up.
					</p>
					<h2>Session recording</h2>
					<p>
						We use Fullstory to record how people move through the site (clicks, scrolling, pages) so we can find
						what's confusing and fix it. If you join the interest list, your recordings are labeled with your name
						and email.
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

import { ApplyButton, PageHead } from "../components/ui";
import { site } from "../config/site";
import { Link, usePageMeta } from "../router";

/**
 * PROJECT — a "coming soon" page until the team picks its project in spring.
 * When it's chosen, replace the copy below with the problem, the approach and results.
 */
export default function Project() {
	usePageMeta(`Project | ${site.name}`, "iGEM at UCI's 2027 project: coming soon.");
	return (
		<>
			<PageHead title="Our 2027 project">
				<p>
					Coming soon. The founding team chooses the exact problem together in spring 2027, after stakeholder
					interviews.
				</p>
			</PageHead>
			<section className="section wrap">
				<div className="prose">
				<h2>Where we're heading</h2>
				<p>
					Enzyme engineering. <Link to="/divisions/dry-lab">Dry Lab</Link> uses machine learning to propose and rank
					enzyme variants, and <Link to="/divisions/wet-lab">Wet Lab</Link> builds and tests the most promising ones.
				</p>
				<p>Join now and you help pick the project.</p>
				<p>
					<ApplyButton from="project" />
				</p>
				</div>
			</section>
		</>
	);
}

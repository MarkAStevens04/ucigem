import { ApplyButton, PageHead } from "../components/ui";
import { site } from "../config/site";
import { Link, usePageMeta } from "../router";

/**
 * PROJECT — a short overview of the 2027 project (inverse design of an FFA2R sensor in yeast).
 * Add the approach in more detail, then results, as the season goes on.
 */
export default function Project() {
	usePageMeta(`Project | ${site.name}`, "iGEM at UCI's 2027 project: inverse design of a yeast sensor.");
	return (
		<>
			<PageHead title="Our 2027 project">
				<p>
					Inverse metabolic design, starting with a single yeast sensor. The founding team works out the details
					together in spring 2027, after stakeholder interviews.
				</p>
			</PageHead>
			<section className="section wrap">
				<div className="prose">
				<h2>The idea</h2>
				<p>
					Tell a model how sensitive a sensor should be, and it picks the promoters to build it. We start with the
					FFA2R receptor in yeast: <Link to="/divisions/wet-lab">Wet Lab</Link> tests promoter combinations across
					the MAPK cascade, and <Link to="/divisions/dry-lab">Dry Lab</Link> learns to predict the best combination
					for any sensitivity you ask for.
				</p>
				<p>Join now and you help shape it.</p>
				<p>
					<ApplyButton from="project" />
				</p>
				</div>
			</section>
		</>
	);
}

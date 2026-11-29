import { PageHead } from "../components/ui";
import { site } from "../config/site";
import { Link, usePageMeta } from "../router";

export default function NotFound() {
	usePageMeta(`Page not found | ${site.name}`);
	return (
		<>
			<PageHead title="This page didn't express">
				<p>There's nothing at this address. It may have moved, or the link has a typo.</p>
			</PageHead>
			<section className="section wrap">
				<p>
					<Link className="btn btn--primary" to="/">
						Go to the homepage
					</Link>{" "}
					<Link className="btn btn--ghost" to="/divisions">
						See the divisions
					</Link>
				</p>
			</section>
		</>
	);
}

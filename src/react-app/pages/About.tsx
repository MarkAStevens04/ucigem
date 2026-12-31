import { PageHead } from "../components/ui";
import { site } from "../config/site";
import { Link, usePageMeta } from "../router";

const medals = [
	{
		medal: "Bronze",
		takes: "A public wiki, a presentation video, a live judging session, a clear record of who did what, and one contribution useful to future teams.",
		who: "Web Development, with every division",
	},
	{
		medal: "Silver",
		takes: "Bronze, plus at least one full Design, Build, Test, Learn cycle, plus Human Practices work showing the project is responsible and good for the world.",
		who: "Wet Lab, Dry Lab, Human Practices",
	},
	{
		medal: "Gold",
		takes: "Silver, plus strong work toward three special prizes, and proof that Human Practices changed the project's purpose, design or execution.",
		who: "The whole team",
	},
];

export default function About() {
	usePageMeta(`About iGEM | ${site.name}`, "What iGEM is, how teams are judged, and why UC Irvine should have a team.");
	return (
		<>
			<PageHead title="What iGEM is">
				<p>
					The International Genetically Engineered Machine competition started at MIT in 2003. Today it brings
					together hundreds of student teams from more than 40 countries, each spending a year using synthetic
					biology to solve a problem they chose themselves.
				</p>
			</PageHead>

			<section className="section wrap split split--even">
				<div className="prose">
					<h2>A year in one project</h2>
					<p>
						A team picks a real problem, designs a biological system to address it, builds it in the lab, tests
						it, and learns from what fails. Alongside the science, the team talks to the people the project would
						affect, models how it behaves, and works out how it could reach the world.
					</p>
					<p>
						Everything is documented on a public wiki, summarized in a presentation video, and defended live to
						judges at the Grand Jamboree in Paris.
					</p>
				</div>
				<div className="prose">
					<h2>Our project: inverse design of a yeast sensor</h2>
					<p>
						Most genetic engineering runs forward: build a circuit, then measure what it does. We want to run it
						backwards. You say how a sensor should behave, how sensitive it is and at what concentrations it
						responds, and a model tells you which genetic parts to build it from.
					</p>
					<p>
						We start narrow: one receptor, FFA2R, wired into yeast's MAPK signaling cascade. Wet Lab builds
						versions with different promoter combinations and measures how each responds under different
						conditions, and Dry Lab trains a model to predict the right promoters for sensitivities we never
						tested. It's a first step toward a general platform for inverse metabolic design.
					</p>
				</div>
			</section>

			<section className="section wrap">
				<div className="section__head">
					<h2>How teams are judged</h2>
					<p>
						Medals are absolute: a team competes against the criteria, not against other teams. Our divisions map
						directly onto them.
					</p>
				</div>
				<div className="table-wrap">
					<table className="medals">
						<thead>
							<tr>
								<th scope="col">Medal</th>
								<th scope="col">What it takes</th>
								<th scope="col">Who carries it</th>
							</tr>
						</thead>
						<tbody>
							{medals.map((m) => (
								<tr key={m.medal} className={`medal--${m.medal.toLowerCase()}`}>
									<th scope="row">
										<span className="medal-dot" aria-hidden="true" />
										{m.medal}
									</th>
									<td>{m.takes}</td>
									<td>{m.who}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
				<p className="muted">Based on iGEM's 2025 judging handbook.</p>
			</section>

			<section className="section wrap split split--even">
				<div className="prose">
					<h2>Special prizes</h2>
					<p>
						Beyond medals, teams compete for prizes like Best Model, Best Measurement, Best New Part, Best
						Integrated Human Practices, Best Education, Best Entrepreneurship, Best Software Tool, Best Wiki and
						Best Presentation. Each of our divisions can lead at least one.
					</p>
					<p>
						<Link to="/divisions">See which division leads which prize</Link>
					</p>
				</div>
				<div className="prose">
					<h2>Why UC Irvine, why now</h2>
					<p>
						Students at UC Berkeley, UC Davis and UC Santa Cruz have competed in iGEM for years; Santa Cruz won
						four gold medals in a row. UC Irvine has the faculty, the biotech industry next door, and the students
						to do the same. What it hasn't had is a team.
					</p>
					<p>
						<Link to="/join">Help us start one</Link>
					</p>
				</div>
			</section>
		</>
	);
}

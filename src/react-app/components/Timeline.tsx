import { timeline } from "../content/season";

export function Timeline({ showGates = false }: { showGates?: boolean }) {
	return (
		<ol className="timeline">
			{timeline.map((p, i) => (
				<li key={p.title} className={i === 0 ? "is-now" : undefined}>
					<span className="timeline__num" aria-hidden="true">
						{i + 1}
					</span>
					<div>
						<p className="timeline__when">{p.when}</p>
						<h3>{p.title}</h3>
						<p>{p.body}</p>
						{showGates && p.gate && <p className="timeline__gate">{p.gate}</p>}
					</div>
				</li>
			))}
		</ol>
	);
}

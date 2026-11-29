import { useId, useState } from "react";
import { divisions, groups, totalSeats, type Division } from "../content/divisions";
import { Link } from "../router";

/**
 * The team drawn as a plasmid: each division is a gene feature whose length is
 * proportional to its seats, colored like features in a plasmid editor.
 * Hover, focus or tap a gene to read about it.
 */

const CX = 230; // center x (viewBox is 0 0 460 420)
const CY = 210; // center y
const R = 140; // backbone radius
const W = 26; // feature thickness
const GAP = 5; // degrees between features
const HEAD = 9; // arrowhead length in degrees

const polar = (r: number, deg: number) => {
	const a = ((deg - 90) * Math.PI) / 180;
	return [CX + r * Math.cos(a), CY + r * Math.sin(a)] as const;
};

function genePath(a0: number, a1: number) {
	const ro = R + W / 2;
	const ri = R - W / 2;
	const h = Math.min(HEAD, (a1 - a0) * 0.4);
	const large = a1 - h - a0 > 180 ? 1 : 0;
	const [x0, y0] = polar(ro, a0);
	const [x1, y1] = polar(ro, a1 - h);
	const [tx, ty] = polar(R, a1);
	const [x2, y2] = polar(ri, a1 - h);
	const [x3, y3] = polar(ri, a0);
	return `M${x0} ${y0} A${ro} ${ro} 0 ${large} 1 ${x1} ${y1} L${tx} ${ty} L${x2} ${y2} A${ri} ${ri} 0 ${large} 0 ${x3} ${y3} Z`;
}

const layout = (() => {
	const usable = 360 - GAP * divisions.length;
	let a = GAP / 2;
	return divisions.map((d) => {
		const span = (d.seats / totalSeats) * usable;
		const seg = { d, a0: a, a1: a + span, mid: a + span / 2 };
		a += span + GAP;
		return seg;
	});
})();

export function Plasmid() {
	const [active, setActive] = useState<Division | null>(null);
	const titleId = useId();

	return (
		<figure className="plasmid">
			<div className="plasmid__stage">
				<svg viewBox="0 0 460 420" role="group" aria-labelledby={titleId}>
					<title id={titleId}>Team map: six divisions arranged as genes on a plasmid</title>
					<circle cx={CX} cy={CY} r={R} className="plasmid__backbone" />
					{Array.from({ length: 72 }, (_, i) => {
						const [x0, y0] = polar(R - 4, i * 5);
						const [x1, y1] = polar(R + (i % 6 === 0 ? 6 : 3), i * 5);
						return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} className="plasmid__tick" />;
					})}
					{layout.map(({ d, a0, a1, mid }, i) => {
						const [lx, ly] = polar(R + W / 2 + 22, mid);
						const anchor = mid < 10 || mid > 350 || (mid > 170 && mid < 190) ? "middle" : mid < 180 ? "start" : "end";
						const isActive = active?.slug === d.slug;
						return (
							<g
								key={d.slug}
								className={`plasmid__gene${isActive ? " is-active" : ""}${active && !isActive ? " is-dim" : ""}`}
								style={{ "--i": i, "--gene": d.color } as React.CSSProperties}
								tabIndex={0}
								role="button"
								aria-pressed={isActive}
								aria-label={`${d.name}: ${d.tagline}`}
								onPointerEnter={(e) => e.pointerType === "mouse" && setActive(d)}
								onFocus={() => setActive(d)}
								onClick={() => setActive(d)}
								onKeyDown={(e) => {
									if (e.key === "Enter" || e.key === " ") {
										e.preventDefault();
										setActive(d);
									}
								}}
							>
								<path d={genePath(a0, a1)} className="plasmid__feature" />
								<text x={lx} y={ly} textAnchor={anchor} dominantBaseline="middle" className="plasmid__label">
									{d.mapLabel}
								</text>
							</g>
						);
					})}
				</svg>
				<div className="plasmid__center" aria-hidden="true">
					{active ? (
						<>
							<span className="plasmid__center-name">{active.name}</span>
							<span className="plasmid__center-meta">
								about {active.seats} seats
								<br />
								{groups[active.group].name}
							</span>
						</>
					) : (
						<>
							<span className="plasmid__center-name">pUCI-2027</span>
							<span className="plasmid__center-meta">
								6 divisions
								<br />
								about {totalSeats} seats
							</span>
						</>
					)}
				</div>
			</div>
			<figcaption className="plasmid__caption" aria-live="polite">
				{active ? (
					<>
						<strong style={{ color: active.color }}>{active.name}.</strong> {active.tagline}{" "}
						<Link to={`/divisions/${active.slug}`}>Read about {active.name}</Link>
					</>
				) : (
					<>
						Each gene is one division, sized by how many people it needs. Point at one, or tab to it, to
						see what it does.
					</>
				)}
			</figcaption>
		</figure>
	);
}

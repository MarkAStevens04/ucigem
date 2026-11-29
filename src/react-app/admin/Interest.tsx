import { useEffect, useMemo, useState } from "react";
import { divisions } from "../content/divisions";
import { api, fmtDateTime, type InterestRow } from "./api";

const divName = (slug: string) => divisions.find((d) => d.slug === slug)?.name ?? (slug === "unsure" ? "Not sure" : slug);

function cameFrom(r: InterestRow) {
	if (r.referred_by) {
		const who = r.referral_match ?? `${r.referred_by} (no matching one-on-one campaign)`;
		return { text: `Referred: ${who}`, extra: r.first_touch ? r.touches : [] };
	}
	if (r.first_touch) return { text: r.first_touch, extra: r.touches.slice(1) };
	if (r.likely.length) return { text: `Likely: ${r.likely.join(", ")}`, extra: [] };
	return { text: null, extra: [] };
}

export default function Interest() {
	const [rows, setRows] = useState<InterestRow[] | null>(null);
	const [error, setError] = useState<string | null>(null);
	const [q, setQ] = useState("");

	useEffect(() => {
		api<{ interest: InterestRow[] }>("/interest")
			.then((d) => setRows(d.interest))
			.catch((e: Error) => setError(e.message));
	}, []);

	const shown = useMemo(() => {
		const needle = q.trim().toLowerCase();
		if (!rows || !needle) return rows ?? [];
		return rows.filter((r) =>
			[r.name, r.email, r.major, r.year, r.divisions, r.first_touch ?? "", r.referred_by ?? "", ...r.likely].join(" ").toLowerCase().includes(needle),
		);
	}, [rows, q]);

	const tracked = rows?.filter((r) => r.first_touch || r.likely.length || r.referral_match).length ?? 0;

	return (
		<div className="interest-admin">
			<header className="interest-admin__head">
				<div>
					<h1>Interest list</h1>
					{rows && (
						<p className="muted">
							{rows.length} {rows.length === 1 ? "person" : "people"}. {tracked} traced to a campaign.
						</p>
					)}
				</div>
				<div className="interest-admin__tools">
					<input type="search" placeholder="Search name, email, major, campaign" value={q} onChange={(e) => setQ(e.target.value)} />
					<a className="btn btn--ghost btn--small" href="/api/admin/interest.csv">
						Download CSV
					</a>
				</div>
			</header>
			{error && <p className="admin-error">{error}</p>}
			{!rows && !error && <p className="muted">Loading…</p>}
			{rows && (
				<div className="table-scroll">
					<table className="admin-table">
						<thead>
							<tr>
								<th>Signed up</th>
								<th>Name</th>
								<th>Email</th>
								<th>Year</th>
								<th>Major</th>
								<th>Divisions</th>
								<th>Lead?</th>
								<th>Came from</th>
							</tr>
						</thead>
						<tbody>
							{shown.map((r) => {
								const from = cameFrom(r);
								return (
									<tr key={r.email}>
										<td className="nowrap">{fmtDateTime(r.created_at)}</td>
										<td>{r.name}</td>
										<td>
											<a href={`mailto:${r.email}`}>{r.email}</a>
										</td>
										<td>{r.year}</td>
										<td>{r.major}</td>
										<td>{r.divisions ? r.divisions.split(",").map(divName).join(", ") : ""}</td>
										<td>{r.wants_lead ? "Yes" : ""}</td>
										<td>
											{from.text ?? <span className="muted">Unknown</span>}
											{from.extra.length > 0 && <span className="muted"> (also {from.extra.join(", ")})</span>}
										</td>
									</tr>
								);
							})}
						</tbody>
					</table>
				</div>
			)}
		</div>
	);
}

import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { campaignUrl, MEDIUMS, mediumLabel, REFERRAL_MEDIUM, shortUrl, slugify } from "../../shared/campaigns";
import { Link, navigate } from "../router";
import {
	api,
	fmtDate,
	fmtDateTime,
	publicOrigin,
	toLocalInput,
	type Campaign,
	type CampaignDetail,
	type CampaignSummary,
	type Signup,
} from "./api";
import { QrCode } from "./QrCode";

const LANDING_PAGES = [
	{ path: "/", label: "Homepage" },
	{ path: "/join", label: "Join" },
	{ path: "/divisions", label: "Divisions" },
	{ path: "/project", label: "Project" },
	{ path: "/team", label: "Team" },
	{ path: "/faculty", label: "For faculty" },
	{ path: "/sponsors", label: "For sponsors" },
];

const pct = (n: number, d: number) => (d ? `${Math.round((n / d) * 100)}%` : "–");

export default function Campaigns({ selected }: { selected: string | null }) {
	const [list, setList] = useState<CampaignSummary[] | null>(null);
	const [error, setError] = useState<string | null>(null);
	const [showArchived, setShowArchived] = useState(false);

	const refresh = useCallback(() => {
		api<{ campaigns: CampaignSummary[] }>("/campaigns")
			.then((d) => setList(d.campaigns))
			.catch((e: Error) => setError(e.message));
	}, []);
	useEffect(refresh, [refresh]);

	const active = list?.filter((c) => !c.archived_at) ?? [];
	const archived = list?.filter((c) => c.archived_at) ?? [];
	const shown = showArchived ? archived : active;

	return (
		<div className="camps">
			<aside className="camps__list" aria-label="Campaigns">
				<div className="camps__list-head">
					<Link className="btn btn--primary btn--small" to="/admin/campaigns/new">
						New campaign
					</Link>
					<button className="link-button" onClick={() => setShowArchived(!showArchived)}>
						{showArchived ? `Back to active (${active.length})` : `Archived (${archived.length})`}
					</button>
				</div>
				{error && <p className="admin-error">{error}</p>}
				{!list && !error && <p className="muted camps__pad">Loading…</p>}
				{list && !shown.length && (
					<p className="muted camps__pad">{showArchived ? "Nothing archived." : "No campaigns yet. Create your first one."}</p>
				)}
				<ul>
					{shown.map((c) => (
						<li key={c.code}>
							<Link
								to={`/admin/campaigns/${c.code}`}
								className="camp-item"
								aria-current={selected === c.code ? "page" : undefined}
							>
								<span className="camp-item__num">
									{c.visitors}
									<small>{c.visitors === 1 ? "visitor" : "visitors"}</small>
								</span>
								<span className="camp-item__body">
									<b>{c.name}</b>
									<span className="camp-item__meta">
										{mediumLabel(c.medium)}
										{c.presenter ? `, ${c.presenter}` : ""}
										{c.starts_at ? `, ${fmtDate(c.starts_at)}` : ""}
									</span>
									<span className="camp-item__meta">
										{c.signups} signed up
									</span>
								</span>
							</Link>
						</li>
					))}
				</ul>
			</aside>
			<section className="camps__detail">
				{selected === "new" ? (
					<NewCampaign
						existing={list ?? []}
						onCreated={(code) => {
							refresh();
							navigate(`/admin/campaigns/${code}`);
						}}
					/>
				) : selected ? (
					<Detail key={selected} code={selected} onChange={refresh} />
				) : (
					<div className="admin-empty">
						<h1>Campaigns</h1>
						<p>
							Each campaign is one QR code or link: a class presentation, a flyer, an Instagram story. Pick one on
							the left to see its numbers, or create a new one.
						</p>
						<p className="muted">
							The big number is unique visitors who came through the campaign's link. Sign-ups count if they join
							the interest list within 30 days.
						</p>
					</div>
				)}
			</section>
		</div>
	);
}

/* ---------------- Detail ---------------- */

function Detail({ code, onChange }: { code: string; onChange: () => void }) {
	const [d, setD] = useState<CampaignDetail | null>(null);
	const [error, setError] = useState<string | null>(null);
	const [editing, setEditing] = useState(false);
	const [confirmDelete, setConfirmDelete] = useState(false);

	const load = useCallback(() => {
		api<CampaignDetail>(`/campaigns/${code}`)
			.then(setD)
			.catch((e: Error) => setError(e.message));
	}, [code]);
	useEffect(load, [load]);

	if (error) return <p className="admin-error">{error}</p>;
	if (!d) return <p className="muted">Loading…</p>;

	const c = d.campaign;
	const origin = publicOrigin();
	const short = shortUrl(origin, c.code);
	const full = campaignUrl(origin, c);

	async function patch(body: Record<string, unknown>) {
		try {
			await api(`/campaigns/${code}`, { method: "PATCH", json: body });
			load();
			onChange();
		} catch (e) {
			setError((e as Error).message);
		}
	}

	async function remove() {
		try {
			await api(`/campaigns/${code}`, { method: "DELETE" });
			onChange();
			navigate("/admin/campaigns");
		} catch (e) {
			setError((e as Error).message);
		}
	}

	const likely = d.likely;
	const isOneOnOne = c.medium === REFERRAL_MEDIUM;
	type Row = Omit<Signup, "first_visit_at" | "days_later"> & Partial<Signup> & { kind: string };
	const allSignups: Row[] = [
		...d.confirmed.signups.map((s) => ({ ...s, kind: "Scanned link" })),
		...(likely?.signups ?? []).map((s) => ({ ...s, kind: "Likely" })),
	];
	// Someone who scanned the link and also named the referrer is one sign-up.
	for (const r of d.referred) {
		const same = allSignups.find((s) => s.email === r.email);
		if (same) same.kind += ` + named "${r.referred_by}"`;
		else allSignups.push({ ...r, kind: `Named "${r.referred_by}"` });
	}
	const totalSignups = new Set([...d.confirmed.signups, ...d.referred].map((s) => s.email)).size;

	return (
		<article className="camp">
			<header className="camp__head">
				<div>
					<h1>
						{c.name} {c.archived_at && <span className="badge">Archived</span>}
					</h1>
					<p className="camp__meta">
						{mediumLabel(c.medium)}
						{c.presenter && <> by {c.presenter}</>}
						{c.starts_at && <>, {fmtDateTime(c.starts_at)}</>}
					</p>
				</div>
				<div className="camp__actions">
					<button className="btn btn--ghost btn--small" onClick={() => setEditing(!editing)}>
						{editing ? "Cancel edit" : "Edit"}
					</button>
					<button className="btn btn--ghost btn--small" onClick={() => patch({ archived: !c.archived_at })}>
						{c.archived_at ? "Unarchive" : "Archive"}
					</button>
				</div>
			</header>

			{editing && (
				<EditForm
					c={c}
					onSave={async (body) => {
						await patch(body);
						setEditing(false);
					}}
				/>
			)}

			<div className="camp__share">
				<div className="camp__links">
					<CopyField label="Short link (use this for the QR code)" value={short} />
					<CopyField label="Full link" value={full} />
					<dl className="camp__utm">
						<div>
							<dt>Source</dt>
							<dd>{c.source}</dd>
						</div>
						<div>
							<dt>Medium</dt>
							<dd>{c.medium}</dd>
						</div>
						<div>
							<dt>Campaign</dt>
							<dd>{c.campaign}</dd>
						</div>
						<div>
							<dt>Content</dt>
							<dd>{c.content}</dd>
						</div>
						<div>
							<dt>Lands on</dt>
							<dd>{c.landing_path}</dd>
						</div>
					</dl>
				</div>
				<QrCode value={short} filename={`igematuci-qr-${slugify(c.name) || c.code}`} />
			</div>

			<div className="stats">
				<Stat n={d.confirmed.visitors} label="Visitors" hint="Came through this link (unique people)" />
				<Stat
					n={d.confirmed.signups.length}
					label="Signed up"
					hint={`${pct(d.confirmed.signups.length, d.confirmed.visitors)} of visitors, within ${d.window_days} days`}
				/>
				{isOneOnOne ? (
					<>
						<Stat
							n={d.referred.length}
							label="Named on the form"
							hint="Answered the referral question with this person"
							soft
						/>
						<Stat n={totalSignups} label="Total sign-ups" hint="Link or named, each person counted once" />
					</>
				) : likely ? (
					<>
						<Stat
							n={likely.visitors}
							label="Likely visitors"
							hint={`Typed igematuci.com within ${likely.window_minutes} min of the start`}
							soft
						/>
						<Stat
							n={likely.signups.length}
							label="Likely signed up"
							hint={`${pct(likely.signups.length, likely.visitors)} of likely visitors`}
							soft
						/>
					</>
				) : (
					<p className="stats__note">
						Add a start time (Edit) to count people who typed igematuci.com right after instead of scanning.
					</p>
				)}
			</div>

			{likely && likely.overlapping.length > 0 && (
				<p className="admin-warn">
					Overlaps with {likely.overlapping.map((o) => o.name).join(", ")}. Likely visitors in the overlap are counted
					for both.
				</p>
			)}

			<p className="muted">
				Raw link hits: {d.clicks.total} ({d.clicks.total - d.clicks.bots} from people, {d.clicks.bots} from bots and link
				scanners). Bot hits are logged but left out of every number above.
			</p>

			<h2>Who signed up</h2>
			{allSignups.length ? (
				<table className="admin-table">
					<thead>
						<tr>
							<th>Name</th>
							<th>Email</th>
							<th>How</th>
							<th>First visit</th>
							<th>Signed up</th>
						</tr>
					</thead>
					<tbody>
						{allSignups.map((s) => (
							<tr key={s.email + s.kind}>
								<td>{s.name}</td>
								<td>{s.email}</td>
								<td>{s.kind}</td>
								<td>{s.first_visit_at ? fmtDateTime(s.first_visit_at) : <span className="muted">No link visit</span>}</td>
								<td>
									{fmtDateTime(s.signed_up_at)}
									{s.days_later !== undefined && (
										<span className="muted">
											{" "}
											({s.days_later === 0 ? "same day" : `${s.days_later} day${s.days_later === 1 ? "" : "s"} later`})
										</span>
									)}
								</td>
							</tr>
						))}
					</tbody>
				</table>
			) : (
				<p className="muted">Nobody yet.</p>
			)}

			{c.notes && (
				<>
					<h2>Notes</h2>
					<p className="camp__notes">{c.notes}</p>
				</>
			)}

			<details className="camp__raw">
				<summary>Raw link hits ({d.clicks.total}, latest 100)</summary>
				<table className="admin-table admin-table--small">
					<thead>
						<tr>
							<th>When</th>
							<th>Bot?</th>
							<th>Country</th>
							<th>Browser</th>
						</tr>
					</thead>
					<tbody>
						{d.clicks.recent.map((k, i) => (
							<tr key={i}>
								<td>{fmtDateTime(k.ts)}</td>
								<td>{k.is_bot ? "Bot" : ""}</td>
								<td>{k.country}</td>
								<td className="ua">{k.user_agent}</td>
							</tr>
						))}
					</tbody>
				</table>
			</details>

			<footer className="camp__foot">
				<span className="muted">
					Code {c.code}. Created {fmtDate(c.created_at)}
					{c.created_by ? ` by ${c.created_by}` : ""}.
				</span>
				{confirmDelete ? (
					<span className="camp__confirm">
						Delete this campaign? Its QR code will send people to the homepage. Raw hits and visits are kept.{" "}
						<button className="btn btn--danger btn--small" onClick={remove}>
							Delete
						</button>{" "}
						<button className="link-button" onClick={() => setConfirmDelete(false)}>
							Cancel
						</button>
					</span>
				) : (
					<button className="link-button link-button--danger" onClick={() => setConfirmDelete(true)}>
						Delete campaign
					</button>
				)}
			</footer>
		</article>
	);
}

function Stat({ n, label, hint, soft }: { n: number; label: string; hint: string; soft?: boolean }) {
	return (
		<div className={`stat${soft ? " stat--soft" : ""}`}>
			<span className="stat__n">{n}</span>
			<span className="stat__label">{label}</span>
			<span className="stat__hint">{hint}</span>
		</div>
	);
}

function CopyField({ label, value }: { label: string; value: string }) {
	const [copied, setCopied] = useState(false);
	return (
		<div className="copy">
			<span className="copy__label">{label}</span>
			<div className="copy__row">
				<input readOnly value={value} onFocus={(e) => e.currentTarget.select()} />
				<button
					className="btn btn--ghost btn--small"
					onClick={() =>
						navigator.clipboard.writeText(value).then(() => {
							setCopied(true);
							setTimeout(() => setCopied(false), 1500);
						})
					}
				>
					{copied ? "Copied" : "Copy"}
				</button>
			</div>
		</div>
	);
}

/* ---------------- Forms ---------------- */

function EditForm({ c, onSave }: { c: Campaign; onSave: (body: Record<string, unknown>) => Promise<void> }) {
	function submit(e: FormEvent<HTMLFormElement>) {
		e.preventDefault();
		const fd = new FormData(e.currentTarget);
		const starts = String(fd.get("starts_at") ?? "");
		onSave({
			name: fd.get("name"),
			presenter: fd.get("presenter"),
			starts_at: starts ? new Date(starts).toISOString() : "",
			landing_path: fd.get("landing_path"),
			notes: fd.get("notes"),
		});
	}
	return (
		<form className="admin-form admin-form--inline" onSubmit={submit}>
			<label>
				<span>Name</span>
				<input name="name" defaultValue={c.name} required />
			</label>
			<label>
				<span>Presenter</span>
				<input name="presenter" defaultValue={c.presenter ?? ""} />
			</label>
			<label>
				<span>Starts at</span>
				<input name="starts_at" type="datetime-local" defaultValue={toLocalInput(c.starts_at)} />
			</label>
			<label>
				<span>Lands on</span>
				<select name="landing_path" defaultValue={c.landing_path}>
					{LANDING_PAGES.map((p) => (
						<option key={p.path} value={p.path}>
							{p.label} ({p.path})
						</option>
					))}
				</select>
			</label>
			<label className="admin-form__wide">
				<span>Notes</span>
				<textarea name="notes" rows={2} defaultValue={c.notes ?? ""} />
			</label>
			<p className="muted admin-form__wide">
				Source, medium and campaign are fixed once created, so links that are already printed stay comparable.
			</p>
			<button className="btn btn--primary btn--small">Save changes</button>
		</form>
	);
}

function NewCampaign({ existing, onCreated }: { existing: CampaignSummary[]; onCreated: (code: string) => void }) {
	const [error, setError] = useState<string | null>(null);
	const [busy, setBusy] = useState(false);
	const [presenter, setPresenter] = useState("");
	const [starts, setStarts] = useState("");

	const umbrellas = useMemo(() => [...new Set(existing.map((c) => c.campaign))], [existing]);
	const sources = useMemo(() => [...new Set(existing.map((c) => c.source))], [existing]);
	const contentPreview = [slugify(presenter), starts.slice(0, 10)].filter(Boolean).join("-");

	async function submit(e: FormEvent<HTMLFormElement>) {
		e.preventDefault();
		const fd = new FormData(e.currentTarget);
		const startsAt = String(fd.get("starts_at") ?? "");
		setBusy(true);
		setError(null);
		try {
			const res = await api<{ campaign: Campaign }>("/campaigns", {
				method: "POST",
				json: {
					name: fd.get("name"),
					medium: fd.get("medium"),
					source: fd.get("source"),
					presenter: fd.get("presenter"),
					starts_at: startsAt ? new Date(startsAt).toISOString() : "",
					campaign: fd.get("campaign"),
					// Built here so the date is the local date, not the UTC one.
					content: contentPreview,
					landing_path: fd.get("landing_path"),
					notes: fd.get("notes"),
				},
			});
			onCreated(res.campaign.code);
		} catch (err) {
			setError((err as Error).message);
			setBusy(false);
		}
	}

	return (
		<form className="admin-form" onSubmit={submit}>
			<h1 className="admin-form__wide">New campaign</h1>
			<label className="admin-form__wide">
				<span>Name</span>
				<input name="name" required placeholder="CBE110 presentation" maxLength={120} />
			</label>
			<label>
				<span>Channel</span>
				<select name="medium" required defaultValue={MEDIUMS[0].id}>
					{MEDIUMS.map((m) => (
						<option key={m.id} value={m.id}>
							{m.label}
						</option>
					))}
				</select>
			</label>
			<label>
				<span>Source</span>
				<input name="source" required placeholder="cbe110" list="sources" maxLength={60} />
				<small>Where: a class code, club, location or account.</small>
				<datalist id="sources">
					{sources.map((s) => (
						<option key={s} value={s} />
					))}
				</datalist>
			</label>
			<label>
				<span>Presenter (optional)</span>
				<input name="presenter" value={presenter} onChange={(e) => setPresenter(e.target.value)} maxLength={80} />
			</label>
			<label>
				<span>Starts at (optional)</span>
				<input name="starts_at" type="datetime-local" value={starts} onChange={(e) => setStarts(e.target.value)} />
				<small>Lets us count people who typed igematuci.com in the hour after.</small>
			</label>
			<label>
				<span>Umbrella campaign</span>
				<input
					name="campaign"
					required
					list="umbrellas"
					defaultValue={umbrellas[0] ?? "winter-2027-recruiting"}
					maxLength={60}
				/>
				<datalist id="umbrellas">
					{umbrellas.map((s) => (
						<option key={s} value={s} />
					))}
				</datalist>
			</label>
			<label>
				<span>Lands on</span>
				<select name="landing_path" defaultValue="/">
					{LANDING_PAGES.map((p) => (
						<option key={p.path} value={p.path}>
							{p.label} ({p.path})
						</option>
					))}
				</select>
			</label>
			<label className="admin-form__wide">
				<span>Notes (optional)</span>
				<textarea name="notes" rows={2} maxLength={2000} />
			</label>
			<p className="muted admin-form__wide">
				Version label (utm_content): <code>{contentPreview || "from the name"}</code>. The short code is generated
				for you.
			</p>
			{error && <p className="admin-error admin-form__wide">{error}</p>}
			<div className="admin-form__wide">
				<button className="btn btn--primary" disabled={busy}>
					{busy ? "Creating…" : "Create campaign"}
				</button>
			</div>
		</form>
	);
}

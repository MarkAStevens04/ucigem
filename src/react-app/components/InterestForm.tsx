import { useEffect, useState, type FormEvent } from "react";
import { trackSignup } from "../analytics";
import { site } from "../config/site";
import { divisions } from "../content/divisions";
import { Link } from "../router";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "done"; name: string; updated: boolean } | { kind: "error"; message: string };

const years = [
	"First year",
	"Second year",
	"Third year",
	"Fourth year or above",
	"Transfer student",
	"Overgrad (MS, PhD, etc.)",
	"Other",
];

export function useInterestCount() {
	const [count, setCount] = useState<number | null>(null);
	useEffect(() => {
		fetch("/api/interest/count")
			.then((r) => (r.ok ? r.json() : null))
			.then((d: { count?: number } | null) => typeof d?.count === "number" && setCount(d.count))
			.catch(() => {});
	}, []);
	return count;
}

export function InterestCount() {
	const count = useInterestCount();
	if (count === null || count < site.recruitment.showInterestCountAt) return null;
	return (
		<p className="interest__count">
			<mark>{count} UCI students</mark> have signed up so far.
		</p>
	);
}

export function InterestForm({ id = "interest" }: { id?: string }) {
	const [status, setStatus] = useState<Status>({ kind: "idle" });
	const requireUci = site.recruitment.requireUciEmail;

	async function submit(e: FormEvent<HTMLFormElement>) {
		e.preventDefault();
		const form = e.currentTarget;
		const fd = new FormData(form);
		const body = {
			name: String(fd.get("name") ?? "").trim(),
			email: String(fd.get("email") ?? "").trim(),
			year: String(fd.get("year") ?? ""),
			major: String(fd.get("major") ?? "").trim(),
			divisions: fd.getAll("divisions").map(String),
			lead: fd.get("lead") === "on",
			referredBy: String(fd.get("referredBy") ?? "").trim(),
			company: String(fd.get("company") ?? ""),
		};
		if (requireUci && !/@uci\.edu$/i.test(body.email)) {
			setStatus({ kind: "error", message: "Use your @uci.edu email so we can count you as a UCI student." });
			return;
		}
		setStatus({ kind: "sending" });
		try {
			const res = await fetch("/api/interest", {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify(body),
			});
			const data = (await res.json().catch(() => ({}))) as { error?: string; updated?: boolean };
			if (!res.ok) throw new Error(data.error ?? "The sign-up didn't go through. Check your details and try again.");
			trackSignup({ email: body.email.toLowerCase(), name: body.name, year: body.year, divisions: body.divisions, lead: body.lead });
			setStatus({ kind: "done", name: body.name.split(" ")[0], updated: !!data.updated });
			form.reset();
		} catch (err) {
			setStatus({
				kind: "error",
				message: err instanceof Error ? err.message : "The sign-up didn't go through. Try again in a minute.",
			});
		}
	}

	if (status.kind === "done") {
		return (
			<div className="interest interest--done" id={id} role="status">
				<h3>You're on the list, {status.name}.</h3>
				<p>
					{status.updated ? "We updated your details. " : ""}
					We'll email you the application link and info-session dates. Know someone who'd be good at this?
					Send them this page.
				</p>
			</div>
		);
	}

	return (
		<form className="interest" id={id} onSubmit={submit} noValidate={false}>
			<div className="interest__grid">
				<label className="field">
					<span>Name</span>
					<input name="name" required autoComplete="name" maxLength={100} />
				</label>
				<label className="field">
					<span>{requireUci ? "UCI email" : "Email"}</span>
					<input
						name="email"
						type="email"
						required
						autoComplete="email"
						placeholder={requireUci ? "you@uci.edu" : undefined}
						maxLength={200}
					/>
				</label>
				<label className="field">
					<span>Year</span>
					<select name="year" required defaultValue="">
						<option value="" disabled>
							Choose one
						</option>
						{years.map((y) => (
							<option key={y}>{y}</option>
						))}
					</select>
				</label>
				<label className="field">
					<span>Major</span>
					<input name="major" required maxLength={120} placeholder="Any major" />
				</label>
			</div>
			<fieldset className="field field--choices">
				<legend>Which divisions interest you? Pick any.</legend>
				<div className="choices">
					{divisions.map((d) => (
						<label key={d.slug} className="choice" style={{ "--gene": d.color } as React.CSSProperties}>
							<input type="checkbox" name="divisions" value={d.slug} />
							<span>{d.name}</span>
						</label>
					))}
					<label className="choice">
						<input type="checkbox" name="divisions" value="unsure" />
						<span>Not sure yet</span>
					</label>
				</div>
			</fieldset>
			<label className="choice choice--lead">
				<input type="checkbox" name="lead" />
				<span>I might want to lead (Co-President or Division Lead)</span>
			</label>
			<label className="field field--referral">
				<span>
					Did someone on the team tell you about us? <em>Optional</em>
				</span>
				<input name="referredBy" maxLength={80} placeholder="Their name" autoComplete="off" />
			</label>
			{/* Honeypot: hidden from people, filled in by bots. */}
			<label className="visually-hidden" aria-hidden="true">
				Company
				<input name="company" tabIndex={-1} autoComplete="off" />
			</label>
			<div className="interest__actions">
				<button className="btn btn--primary" disabled={status.kind === "sending"}>
					{status.kind === "sending" ? "Adding you…" : "Join the interest list"}
				</button>
				<span className="interest__fine">
					Not a commitment. We only email about the team. <Link to="/privacy">Privacy</Link>
				</span>
			</div>
			{status.kind === "error" && (
				<p className="interest__error" role="alert">
					{status.message}
				</p>
			)}
		</form>
	);
}

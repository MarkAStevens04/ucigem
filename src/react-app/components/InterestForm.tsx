import { useEffect, useState, type FormEvent } from "react";
import { trackSignup } from "../analytics";
import { site } from "../config/site";
import { Link } from "../router";

/**
 * The "stay up to date" list: name and email, in the footer of every page.
 * Sign-ups land in the same D1 table as before (`interest`), so the director
 * dashboard and campaign attribution keep working.
 */

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "done"; name: string } | { kind: "error"; message: string };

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

/** "N UCI students have signed up", shown only once the list is big enough to be worth saying. */
export function InterestCount() {
	const count = useInterestCount();
	if (count === null || count < site.recruitment.showInterestCountAt) return null;
	return (
		<p className="interest__count">
			<mark>{count} UCI students</mark> have signed up so far.
		</p>
	);
}

export function UpdatesForm({ id = "updates" }: { id?: string }) {
	const [status, setStatus] = useState<Status>({ kind: "idle" });

	async function submit(e: FormEvent<HTMLFormElement>) {
		e.preventDefault();
		const form = e.currentTarget;
		const fd = new FormData(form);
		const body = {
			list: "updates",
			name: String(fd.get("name") ?? "").trim(),
			email: String(fd.get("email") ?? "").trim(),
			company: String(fd.get("company") ?? ""),
		};
		setStatus({ kind: "sending" });
		try {
			const res = await fetch("/api/interest", {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify(body),
			});
			const data = (await res.json().catch(() => ({}))) as { error?: string };
			if (!res.ok) throw new Error(data.error ?? "That didn't go through. Check your details and try again.");
			trackSignup({ email: body.email.toLowerCase(), name: body.name });
			setStatus({ kind: "done", name: body.name.split(" ")[0] });
			form.reset();
		} catch (err) {
			setStatus({
				kind: "error",
				message: err instanceof Error ? err.message : "That didn't go through. Try again in a minute.",
			});
		}
	}

	if (status.kind === "done") {
		return (
			<p className="updates__done" id={id} role="status">
				Thanks, {status.name}. You're on the list.
			</p>
		);
	}

	return (
		<form className="updates" id={id} onSubmit={submit}>
			<label className="visually-hidden" htmlFor={`${id}-name`}>
				Name
			</label>
			<input id={`${id}-name`} name="name" required autoComplete="name" maxLength={100} placeholder="Name" />
			<label className="visually-hidden" htmlFor={`${id}-email`}>
				Email
			</label>
			<input
				id={`${id}-email`}
				name="email"
				type="email"
				required
				autoComplete="email"
				maxLength={200}
				placeholder="Email"
			/>
			{/* Honeypot: hidden from people, filled in by bots. */}
			<label className="visually-hidden" aria-hidden="true">
				Company
				<input name="company" tabIndex={-1} autoComplete="off" />
			</label>
			<button className="btn btn--primary btn--small" disabled={status.kind === "sending"}>
				{status.kind === "sending" ? "Adding…" : "Subscribe"}
			</button>
			<p className="updates__fine">
				Occasional emails about the team, nothing else. <Link to="/privacy">Privacy</Link>
			</p>
			{status.kind === "error" && (
				<p className="updates__error" role="alert">
					{status.message}
				</p>
			)}
		</form>
	);
}

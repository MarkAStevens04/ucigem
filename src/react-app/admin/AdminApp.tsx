import { useEffect, useState } from "react";
import { Logo } from "../components/ui";
import { site } from "../config/site";
import { Link, navigate, usePageMeta } from "../router";
import "./admin.css";
import { api, ApiError } from "./api";
import Campaigns from "./Campaigns";
import Interest from "./Interest";

type Me = { state: "loading" } | { state: "ok"; email: string } | { state: "error"; status: number; message: string };

const tabs = [
	{ to: "/admin/campaigns", label: "Campaigns" },
	{ to: "/admin/interest", label: "Interest list" },
];

export default function AdminApp({ path }: { path: string }) {
	usePageMeta(`Directors | ${site.name}`);
	const [me, setMe] = useState<Me>({ state: "loading" });

	useEffect(() => {
		api<{ email: string }>("/me")
			.then((d) => setMe({ state: "ok", email: d.email }))
			.catch((e: unknown) =>
				setMe({
					state: "error",
					status: e instanceof ApiError ? e.status : 0,
					message: e instanceof Error ? e.message : "Couldn't reach the server.",
				}),
			);
	}, []);

	useEffect(() => {
		if (path === "/admin") navigate("/admin/campaigns");
	}, [path]);

	let body;
	if (me.state === "loading") body = <p className="admin-empty">Checking your sign-in…</p>;
	else if (me.state === "error")
		body = (
			<div className="admin-empty">
				<h1>{me.status === 503 ? "Director login isn't set up yet" : "Sign in required"}</h1>
				<p>{me.message}</p>
				{me.status === 401 && (
					<button className="btn btn--primary" onClick={() => window.location.reload()}>
						Sign in
					</button>
				)}
			</div>
		);
	else if (path.startsWith("/admin/interest")) body = <Interest />;
	else {
		const sub = path.match(/^\/admin\/campaigns\/([\w-]+)$/)?.[1] ?? null;
		body = <Campaigns selected={sub} />;
	}

	return (
		<div className="admin">
			<header className="admin-bar">
				<Link to="/" className="admin-bar__home" aria-label="Public site">
					<Logo />
				</Link>
				<span className="admin-bar__title">Directors</span>
				{me.state === "ok" && (
					<nav className="admin-bar__tabs" aria-label="Director sections">
						{tabs.map((t) => (
							<Link key={t.to} to={t.to} aria-current={path.startsWith(t.to) ? "page" : undefined}>
								{t.label}
							</Link>
						))}
					</nav>
				)}
				{me.state === "ok" && (
					<span className="admin-bar__me">
						{me.email}
						{me.email !== "dev@localhost" && <a href="/cdn-cgi/access/logout">Sign out</a>}
					</span>
				)}
			</header>
			<main className="admin-main">{body}</main>
		</div>
	);
}

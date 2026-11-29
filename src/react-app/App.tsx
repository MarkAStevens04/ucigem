import { lazy, Suspense, useEffect } from "react";
import { trackPageView } from "./analytics";
import { Layout } from "./components/Layout";
import About from "./pages/About";
import Contact from "./pages/Contact";
import { DivisionPage, DivisionsIndex } from "./pages/Divisions";
import Faculty from "./pages/Faculty";
import Home from "./pages/Home";
import Join from "./pages/Join";
import NotFound from "./pages/NotFound";
import Privacy from "./pages/Privacy";
import Project from "./pages/Project";
import Sponsors from "./pages/Sponsors";
import Team from "./pages/Team";
import { usePath } from "./router";

function route(path: string) {
	const div = path.match(/^\/divisions\/([\w-]+)$/);
	if (div) return <DivisionPage key={div[1]} slug={div[1]} />;
	switch (path) {
		case "/":
			return <Home />;
		case "/divisions":
			return <DivisionsIndex />;
		case "/project":
			return <Project />;
		case "/join":
			return <Join />;
		case "/team":
			return <Team />;
		case "/about":
			return <About />;
		case "/faculty":
			return <Faculty />;
		case "/sponsors":
			return <Sponsors />;
		case "/privacy":
			return <Privacy />;
		case "/contact":
			return <Contact />;
		default:
			return <NotFound />;
	}
}

// The director dashboard loads as a separate bundle, so public visitors never download it.
const AdminApp = lazy(() => import("./admin/AdminApp"));

export default function App() {
	const path = usePath();
	useEffect(() => trackPageView(path), [path]);

	if (path === "/admin" || path.startsWith("/admin/")) {
		return (
			<Suspense fallback={null}>
				<AdminApp path={path} />
			</Suspense>
		);
	}
	return <Layout>{route(path)}</Layout>;
}

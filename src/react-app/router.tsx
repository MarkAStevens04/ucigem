import { useEffect, useSyncExternalStore, type AnchorHTMLAttributes, type MouseEvent } from "react";

/** A tiny History-API router: no dependency, works with the Worker's SPA fallback. */

const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());

if (typeof window !== "undefined") window.addEventListener("popstate", notify);

const subscribe = (l: () => void) => {
	listeners.add(l);
	return () => listeners.delete(l);
};

export const usePath = () =>
	useSyncExternalStore(subscribe, () => window.location.pathname.replace(/\/+$/, "") || "/");

export function navigate(to: string) {
	const url = new URL(to, window.location.href);
	window.history.pushState({}, "", url);
	notify();
	if (url.hash) {
		requestAnimationFrame(() => document.getElementById(url.hash.slice(1))?.scrollIntoView());
	} else {
		window.scrollTo(0, 0);
	}
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string };

export function Link({ to, onClick, ...rest }: LinkProps) {
	const handle = (e: MouseEvent<HTMLAnchorElement>) => {
		onClick?.(e);
		if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
		e.preventDefault();
		navigate(to);
	};
	return <a href={to} onClick={handle} {...rest} />;
}

/** Sets the tab title and meta description for the current page. */
export function usePageMeta(title: string, description?: string) {
	useEffect(() => {
		document.title = title;
		if (description) document.querySelector('meta[name="description"]')?.setAttribute("content", description);
	}, [title, description]);
}

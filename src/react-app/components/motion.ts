import { useLayoutEffect } from "react";

/**
 * Scroll reveal: blocks fade and slide up a little as they come into view.
 * Added from JavaScript only, so with JS off (or "reduce motion" on) everything simply shows.
 * Styles live in index.css under "Motion".
 */
const TARGETS = [
	".page-head",
	".hero__copy",
	".section__head",
	".prose",
	".entry",
	".divlist__group",
	".steps > li",
	".timeline > li",
	".qlist > div",
	".card-note",
	".audiences > article",
	".person",
	".seat",
	".tier",
	".budget > li",
	".faq",
	".signup",
	".join-cta",
	".split__aside",
	".table-wrap",
].join(",");

export function useReveal(key: string) {
	// Layout effect: mark blocks before the browser paints, so nothing flashes in and then disappears.
	useLayoutEffect(() => {
		if (typeof IntersectionObserver === "undefined") return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const main = document.getElementById("main");
		if (!main) return;

		const timers: number[] = [];
		const show = (el: HTMLElement) => {
			if (el.classList.contains("is-in")) return;
			el.classList.add("is-in");
			io.unobserve(el);
			// Once it has arrived, drop the classes so hover effects use their own quick timing.
			const delay = Number(el.style.getPropertyValue("--reveal-i") || 0) * 70;
			timers.push(window.setTimeout(() => el.classList.remove("reveal", "is-in"), delay + 1000));
		};
		const io = new IntersectionObserver(
			(entries) => {
				for (const e of entries) if (e.isIntersecting) show(e.target as HTMLElement);
			},
			{ rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
		);
		// A fast scroll or a jump link can skip right past a block without it ever "intersecting":
		// anything that is now above the bottom of the screen gets shown too.
		let ticking = false;
		const onScroll = () => {
			if (ticking) return;
			ticking = true;
			requestAnimationFrame(() => {
				ticking = false;
				for (const el of main.querySelectorAll<HTMLElement>(".reveal:not(.is-in)")) {
					if (el.getBoundingClientRect().top < window.innerHeight) show(el);
				}
			});
		};
		window.addEventListener("scroll", onScroll, { passive: true });

		const els = Array.from(main.querySelectorAll<HTMLElement>(TARGETS));
		for (const el of els) {
			// Don't nest reveals inside each other: the outer one already moves the whole block.
			if (el.parentElement?.closest(".reveal")) continue;
			// Stagger siblings in a row or list a little.
			const sibs = el.parentElement ? Array.from(el.parentElement.children) : [];
			el.style.setProperty("--reveal-i", String(Math.min(sibs.indexOf(el), 4)));
			el.classList.add("reveal");
			io.observe(el);
		}

		return () => {
			io.disconnect();
			window.removeEventListener("scroll", onScroll);
			timers.forEach(clearTimeout);
		};
	}, [key]);
}

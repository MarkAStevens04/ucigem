import { createRemoteJWKSet, jwtVerify } from "jose";

/**
 * Director login is handled by Cloudflare Access (Zero Trust), which sits in front of
 * /admin and /api/admin and only lets allow-listed Google accounts through.
 *
 * This file double-checks Access's signed token on every admin API call, so the data
 * stays protected even if a request reaches the Worker some other way
 * (for example through the workers.dev address).
 */

export type AuthEnv = {
	/** e.g. "ucigem.cloudflareaccess.com" (Zero Trust > Settings > Custom pages / Team domain). */
	ACCESS_TEAM_DOMAIN?: string;
	/** The Access application's "Application Audience (AUD) Tag". */
	ACCESS_AUD?: string;
	/** Local development only (.dev.vars): skip login. Never set this in production. */
	ADMIN_DEV_BYPASS?: string;
};

const keySets = new Map<string, ReturnType<typeof createRemoteJWKSet>>();

export type AuthResult = { ok: true; email: string } | { ok: false; status: 401 | 503; error: string };

export async function directorFromRequest(req: Request, env: AuthEnv): Promise<AuthResult> {
	if (env.ADMIN_DEV_BYPASS === "true") return { ok: true, email: "dev@localhost" };

	const team = env.ACCESS_TEAM_DOMAIN?.trim();
	const aud = env.ACCESS_AUD?.trim();
	if (!team || !aud) {
		return { ok: false, status: 503, error: "Director login isn't set up yet. See Docs/director-login-setup.md." };
	}

	const token = req.headers.get("cf-access-jwt-assertion") ?? readCookie(req, "CF_Authorization");
	if (!token) return { ok: false, status: 401, error: "Sign in to continue." };

	const issuer = `https://${team}`;
	let jwks = keySets.get(issuer);
	if (!jwks) {
		jwks = createRemoteJWKSet(new URL(`${issuer}/cdn-cgi/access/certs`));
		keySets.set(issuer, jwks);
	}

	try {
		const { payload } = await jwtVerify(token, jwks, { issuer, audience: aud });
		const email = typeof payload.email === "string" ? payload.email.toLowerCase() : null;
		if (!email) return { ok: false, status: 401, error: "Your sign-in has no email address." };
		return { ok: true, email };
	} catch {
		return { ok: false, status: 401, error: "Your sign-in expired or isn't valid. Reload the page to sign in again." };
	}
}

export function readCookie(req: Request, name: string) {
	const header = req.headers.get("cookie");
	if (!header) return null;
	for (const part of header.split(";")) {
		const [k, ...v] = part.trim().split("=");
		if (k === name) return decodeURIComponent(v.join("="));
	}
	return null;
}

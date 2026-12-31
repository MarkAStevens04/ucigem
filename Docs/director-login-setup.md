# Director login setup (Cloudflare Access)

The director dashboard (`igematuci.com/admin`) is protected by **Cloudflare Access**, Cloudflare's free login wall.
Only email addresses you allow can get in. Our code never handles passwords.

Until this is set up, `/admin` shows "Director login isn't set up yet" and no data is reachable.

## 1. Turn on Zero Trust (one time)

1. Go to [dash.cloudflare.com](https://dash.cloudflare.com) and open **Zero Trust** in the left sidebar.
2. Pick a **team name**, for example `ucigem`. Your team domain becomes `ucigem.cloudflareaccess.com`.
   (You can always find it later under **Settings > Team name and domain**.)
3. Choose the **Free** plan (free for up to 50 users). Cloudflare may ask for a payment method even on the free plan.

## 2. Add "Sign in with Google"

You can skip this step and use **One-time PIN** instead: Cloudflare emails a code to the allowed address.
That works with Gmail and needs almost no setup: add it under **Integrations > Identity providers > Add new
identity provider > One-time PIN**. Google login is a little smoother day to day.

1. In [Google Cloud Console](https://console.cloud.google.com), create a project (for example "UCI iGEM Directors").
2. **APIs & Services > OAuth consent screen**: choose **External**, fill in the app name and your email, and save.
3. **APIs & Services > Credentials > Create credentials > OAuth client ID**:
   - Application type: **Web application**
   - Authorized JavaScript origins: `https://<team>.cloudflareaccess.com`
   - Authorized redirect URIs: `https://<team>.cloudflareaccess.com/cdn-cgi/access/callback`
4. Copy the **Client ID** and **Client secret**.
5. In Zero Trust: **Integrations > Identity providers > Add new identity provider > Google**. Paste the Client ID
   (labeled "App ID") and Client secret, save, and click **Test**.

## 3. Protect the dashboard

In Zero Trust: **Access > Applications > Add an application > Self-hosted**. (In newer dashboards this may be
labeled **Access controls > Applications**.)

- **Name:** UCI iGEM Directors
- **Destinations (add both):**
  - Domain `igematuci.com`, path `admin`
  - Domain `igematuci.com`, path `api/admin`
- **Login methods:** Google (and/or One-time PIN)
- **Policy:** name it "Directors", action **Allow**, rule **Include > Emails**: `markstevenscollege@gmail.com`

Save the application.

## 4. Connect it to the site

1. Open the application you just made and copy its **Application Audience (AUD) Tag**.
2. In `wrangler.json`, fill in:
   ```json
   "ACCESS_TEAM_DOMAIN": "ucigem.cloudflareaccess.com",
   "ACCESS_AUD": "<the AUD tag>"
   ```
3. Deploy: `npm run build && npm run deploy`.

Visit `igematuci.com/admin`. You should see the Google sign-in, then the dashboard.

## Adding or removing directors

Zero Trust > Access > Applications > UCI iGEM Directors > Policies > Directors: add or remove emails. No redeploy needed.

## How it's checked

Access blocks everyone else at Cloudflare's edge. The Worker also verifies Access's signed token on every
`/api/admin` request (`src/worker/auth.ts`), so the data stays protected even through the `workers.dev` address.

For local development, `.dev.vars` sets `ADMIN_DEV_BYPASS="true"`, which skips login on your machine only.
Never set that variable in production.

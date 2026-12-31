# iGEM at UCI — recruitment site

The public site for UC Irvine's founding iGEM team: recruiting undergrads, recruiting faculty mentors, and
pitching sponsors. React + Vite on the front, a small Hono API on Cloudflare Workers, and the interest
list stored in Cloudflare D1.

Live: https://igematuci.com. The old domain, ucigem.com (and www.), permanently redirects every path to the same
path on igematuci.com, so old links and printed QR codes keep working (see the top of `src/worker/index.ts`).

## Editing content (no React knowledge needed)

Everything on the site comes from a handful of data files. Change the text, save, and deploy.

| What you want to change | File |
| --- | --- |
| Contact emails, socials, application link, deadline, info session, logo | `src/react-app/config/site.ts` |
| Division descriptions, seats, hours, application questions | `src/react-app/content/divisions.ts` |
| Founders, Co-Presidents, Division Leads, faculty advisors | `src/react-app/content/people.ts` |
| Timeline, application steps, FAQ | `src/react-app/content/season.ts` |
| Budget, sponsor tiers, in-kind asks, sponsor logos, faculty asks, safety plan | `src/react-app/content/support.ts` |
| Brand colors and fonts | `src/react-app/styles/tokens.css` (fonts load in `index.html`) |

Common tasks:

- **Application form goes live:** set `recruitment.applicationUrl` in `site.ts`. Every "Join the interest
  list" button in the header and division pages switches to "Apply by …".
- **Add a co-founder:** copy the commented example in `people.ts` into `founders`, and put a square photo
  in `public/people/`. The layout adapts to 1, 2 or 3 founders.
- **Fill a leadership seat after interviews:** set `person` on the seat (Co-Presidents) or in
  `divisionLeads` (by division slug).
- **Add a sponsor:** add to `sponsors` in `support.ts`; put the logo in `public/sponsors/`.
- **New team email:** change the four addresses in `site.contacts`.
- **Show the "N students signed up" line sooner or later:** change `recruitment.showInterestCountAt`.

`npm run build` type-checks everything, so a typo in a content file fails loudly instead of breaking the page.

## Applications and the mailing list

Applications go through Tally: the link is `recruitment.applicationUrl` in `site.ts`. Apply links carry the
visitor's campaign tags (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_id`); add hidden
fields with those names in Tally to see which campaign each applicant came from. Apply clicks are also
logged as visits to `/apply`.

The "Stay up to date" form in every page's footer takes a name and email (any address) and stores them in
the D1 database `ucigem-interest`, the same table the old interest list used (one row per email; signing
up again updates the row). The public "N UCI students" count only counts `@uci.edu` addresses.

Download everything as a spreadsheet:

```
https://igematuci.com/api/admin/interest.csv?token=YOUR_ADMIN_TOKEN
```

Set or rotate the token with `npx wrangler secret put ADMIN_TOKEN`. You can also browse the table in the
Cloudflare dashboard under Storage & Databases → D1.

## Director dashboard and campaigns

`igematuci.com/admin` (behind Google sign-in; see [Docs/director-login-setup.md](Docs/director-login-setup.md)):

- **Campaigns:** create a QR code / short link (`igematuci.com/c/<code>`) for each presentation, flyer or post,
  then compare visitors and sign-ups. Short links redirect to a standard UTM link.
- **Interest list:** everyone who signed up, with the campaign that brought them in, plus a CSV download.

How it counts:

- **Visitors:** unique browsers that arrived through the campaign's link (a first-party cookie, `ucv`).
- **Signed up:** those visitors who joined the interest list within 30 days.
- **Likely visitors:** people who typed igematuci.com within 60 minutes of the campaign's start time.
- Bots and link scanners are logged in `clicks` but excluded from the numbers. Nothing in `clicks` or
  `visits` is ever deleted, even when a campaign is.

Channels and attribution windows live in `src/shared/campaigns.ts`. Fullstory and visit logging are switched
in `src/react-app/config/analytics.ts`; neither runs on `/admin`.

## Develop

```bash
npm install
npx wrangler d1 migrations apply ucigem-interest --local   # first time only
npm run dev                                                # http://localhost:5173
```

## Deploy

```bash
npx wrangler login                                          # first time only
npx wrangler d1 migrations apply ucigem-interest --remote   # only when migrations/ changes
npm run build && npm run deploy
```

## Structure

```
src/react-app/
  config/site.ts         site-wide settings
  content/               all copy, as typed data
  components/            Plasmid map, interest form, layout, shared UI
  pages/                 one file per page
  router.tsx             tiny History-API router (no dependency)
  index.css              all styles; tokens in styles/tokens.css
src/worker/index.ts      API: POST /api/interest, GET /api/interest/count, GET /api/admin/interest.csv
migrations/              D1 schema
```

This site is separate from the iGEM competition wiki, which must be built on iGEM's own hosting.

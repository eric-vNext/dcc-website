# Deploying the Delaware Community Chorus site

The site is a static Astro build (`output: 'static'`). Every deploy is the contents of `dist/`, so any static host works.

## Build

```bash
npm ci
npm run build
```

The finished site is in `dist/`. To preview it locally first:

```bash
npm run preview
```

### Optional setting

- `PUBLIC_FORM_ENDPOINT`: where the audition form posts (a Formspree form URL or a Netlify Forms endpoint, for example). Leave it unset and the form opens a prefilled email to director@delawarechorus.com instead. Set it at build time:

```bash
PUBLIC_FORM_ENDPOINT=https://formspree.io/f/xxxxxxx npm run build
```

Other settings (ticket provider, PayPal link, newsletter link, EIN) live in `src/data/site.ts`.

## GitHub Pages (preview)

Every push to `main` builds and publishes a preview to https://eric-vnext.github.io/dcc-website/ through `.github/workflows/deploy-pages.yml`. The workflow sets `SITE_URL` and `BASE_PATH` so links work under the `/dcc-website/` subpath, and preview builds carry `noindex` so search engines keep pointing at the real domain. To use a form endpoint there, add a repository variable named `PUBLIC_FORM_ENDPOINT` (Settings → Secrets and variables → Actions → Variables).

## DreamHost (current host)

1. Build locally (`npm run build`).
2. In the DreamHost panel, open **Websites → Manage Websites** and note the web directory for www.delawarechorus.com (usually `/home/USER/delawarechorus.com`). If the domain still runs WordPress, back that directory up first; uploading replaces the WordPress front page.
3. Upload the **contents** of `dist/` (not the folder itself) to that directory with SFTP, or with rsync:

```bash
rsync -avz --delete dist/ USER@SERVER.dreamhost.com:~/delawarechorus.com/
```

   `--delete` removes files on the server that aren't in the build. Leave it off the first time if WordPress files still need to stay.
4. Visit the site and check that `/performances/`, `/about-us/`, `/donate/` and `/contact-us/` redirect to the homepage sections.

## Cloudflare Pages (from GitHub)

1. Push the repository to GitHub.
2. In the Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**, then choose the repository.
3. Build settings:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Environment variable (optional): `PUBLIC_FORM_ENDPOINT`
   - If the build needs a newer Node: set `NODE_VERSION` to `22`
4. Deploy. Each push to the main branch redeploys; pull requests get preview URLs.
5. To use the real domain: **Custom domains → Set up a custom domain**, add `www.delawarechorus.com`, and follow the DNS steps (at DreamHost, point the `www` CNAME to the `*.pages.dev` address Cloudflare gives you).

## Updating the next concert

Concert details live in `src/content/concerts/`, one Markdown file per concert. When the spring dates are set, open `2027-spring.md`, fill in `performances` (date, time and Eventbrite event id for each), `venue` and `prices`, change `status: tba` to `status: on-sale`, then rebuild and upload. After the concert, set `status: performed`.

# Skyclerk.com

Public marketing site for Skyclerk.

# Development Notes

- `hugo server -D`

There is no CSS build step. Hugo minifies and fingerprints `assets/css/site.css`.

# Look and feel

The site uses the "Marked Up" look of the Skyclerk apps: a printed paper form
marked with a highlighter and a blue pen. Every colour, face and size is a token
at the top of `assets/css/site.css`; the same tokens are in the web app
(`app.skyclerk.com`) and the iOS app (`skyclerk-ios`). Change a token in all
three places.

- Fonts are in `static/fonts` (Fraunces and Caveat, both under the SIL Open Font
  License).
- App screenshots are in `assets/images/app`. `layouts/partials/shot.html`
  resizes them, so put the full-size PNG there.
- Pictures for posts and help pages are in `static/images`. Hugo makes small
  WebP copies of them (`layouts/partials/picture.html`), so put the full-size
  file there.
- Pen marks are in `layouts/partials/pen.html`.
- A colour scheme follows the visitor's device: light or dark.

# Search engines

`layouts/partials/seo` makes the title, description, share picture and
structured data of every page. A page can set `seo_title` and `description` in
its front matter. `data/categories.toml` has the descriptions of the category
pages.

# Github Pages

To support github pages we build to `docs` instead of a `public` directory.

# Support form spam protection

The contact form uses Cloudflare Turnstile with the public `turnstileSiteKey` in
`config.toml`. The matching secret is stored only in the `app.skyclerk.com`
server's `TURNSTILE_SECRET_KEY`; never add it to this repository. The keys belong
to 1Password item **Cloudflare Turnstile - Skyclerk.com**, also used for signup.
The widget must allow `skyclerk.com` (including `www.skyclerk.com`) as well as
`app.skyclerk.com` for signup.

The form sends `turnstile_token` to
`https://app.skyclerk.com/support/contact-us`. That server verifies the token,
the `support_contact` action, and the hostname before sending any email or Slack
notification. The server change is in the sibling `app.skyclerk.com` repository.
Both repositories must be deployed to activate protection; deploy the marketing
site first so its form supplies tokens before the backend starts requiring them.

Run `npm test` for form lifecycle, submission and menu tests and
`hugo --cleanDestinationDir` to build the site. Build into a temporary destination when checking changes to avoid
overwriting unrelated work in `docs`.

For browser checks, Cloudflare's public testing key
`1x00000000000000000000AA` can render a test widget, with the support endpoint
intercepted by the test. Never send test support messages to production or deploy
the testing key. Backend tests mock Siteverify; production always requires real
verification, including the expected action and hostname.

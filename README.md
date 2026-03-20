# generator

MOTA ĐApp Framework ₡ore (SvelteKit, Core Blockchain, multi-chain).

## Overview

- SvelteKit + MOTA stack
- Addon CLI: `npx addon <repo> <generator> <action>`
- Hidden addon control files supported: `prompt.js`, `_scripts.ejs.sh` / `_scripts.sh`, `_config.ejs.json5` / `_config.json5`
- **i18n** – typesafe-i18n (see [Translations](#translations))
- **Agent skills** – [skills.sh](https://skills.sh/) (MOTA Skills)
- **Template** – `https://github.com/bchainhub/mota-dapp`
- `.editorconfig`
- `CODE_OF_CONDUCT.md`, `CONTRIBUTING.md`
- `.github/ISSUE_TEMPLATE`

## Run dev server

```bash
npm install
npm run dev
```

Installs use [`.npmrc`](.npmrc) **`legacy-peer-deps=true`** so `npm install` / `npm ci` succeed: **`vite-plugin-pwa`** still peers Vite ≤7, while **`@sveltejs/vite-plugin-svelte` v7** requires Vite 8. Remove the flag when `vite-plugin-pwa` adds Vite 8 to its peer range.

Production builds use **`@sveltejs/adapter-cloudflare`** with **`wrangler`** (devDependency) so Cloudflare Pages can run `vite build` without the adapter trying to import a missing `wrangler` package. Root [**`wrangler.toml`**](wrangler.toml) sets **`nodejs_compat`** and **`pages_build_output_dir = ".svelte-kit/cloudflare"`**—set the Pages dashboard **build output directory** to the same path. Server code avoids **`node:buffer`** / **`node:crypto`** where possible so the Worker runs on the edge runtime.

## Payment link gateway (`/link`)

`GET /link` validates query parameters, resolves **`address`** to a single receiver for the selected **`portal`**, merges the provider `refId` from [`src/data/providers.ts`](src/data/providers.ts), appends a hyphen-free UUID as `payment-id`, and **302 redirects** to the provider `paymentUrl` (or `url`).

Query parameters (URL-decoded by the server): **`portal`** (provider id, required), **`address`** (required compact book **`providerId:receiver,providerId:receiver,…`** — comma-separated entries, first **`:`** in each entry splits id and receiver; the entry for the selected **`portal`** is forwarded as a single `address` query param to the payment app), **`currency`** (required, lowercased), optional **`lang`** (UI / locale hint for the payment app: must be a configured site locale or it falls back to **`en`**; always forwarded on the redirect), optional **`amount`**, **`dl`**, **`fiat`**, **`donate`**, **`rc`**, **`swap`**, **`org`** (≤25 chars), **`item`** (≤40 chars), **`wh`** (webhook URL), **`data`** (JSON object: validated, keys sorted alphabetically at every level, minified via `canonicalJson`, **≤250 characters** in that form; forwarded in the redirect URL with normal **query encoding**), **`photo`**, **`item-photo`**. Internal-only: **`portal`** and **`wh`** are not forwarded to the payment app.

- **`dl`**: if the numeric value is ≤ `400`, it is treated as minutes-from-now and forwarded unchanged; if greater, it is treated as a Unix deadline (seconds if `< 1e12`, else ms) and the link is rejected when that time is in the past.
- **Webhook** (`wh`): after a successful redirect response, the server POSTs canonical JSON (same rules as coreport `canonicalJson`: sorted keys, `undefined` omitted)
  `{"paymentId":"…","provider":"…","status":"ok","timestamp":"…"}`
  with **`X-Signature`**: OpenPGP **detached** signature, **base64** — uses **`PRIVATE_WEBHOOK_GPG_PRIVATE_KEY`** and optional **`PRIVATE_WEBHOOK_GPG_PRIVATE_KEY_PASSPHRASE`** (same env names as coreport). Retries: **10s** and **60s** after failures (3 attempts total). Signing is required whenever `wh` is set.

## System information (`/info`)

The **`/info`** page (locale-aware when i18n is enabled) is the on-site **developer reference**: public routes, **`GET /link`** and **`/generator`**, REST API (`/api/v1/…`), webhooks and **`X-Signature`**, **`POST /api/v1/data`**, key registry, providers, support, and environment variables. Navbar and footer already link to it.

## Payment embed generator (`/generator`)

Configure the same parameters as `/link`, validate with **Zod**, and copy a **static HTML+CSS** snippet (no JavaScript). The snippet is a **GET** form whose **`action`** is this site’s **`/link`** URL (absolute, from the origin where you generated it—use your production domain when going live), with **hidden inputs** (compact **`address`** as `provider:receiver,…`, matching `parseAddressBookCompact` / `serializeAddressBookCompact`) and a visible **`portal`** `<select>` matching your **ordered** address table (**first row = default**). Hidden **`lang`** is omitted when the embed language is English—`/link` already defaults to **`en`**. Branding uses the CorePay logo from `https://corecdn.info/mark/64/corepay.svg`. **Generate** stays disabled until at least one address row and a valid **currency** are set.

## API (`/api/v1/…`)

- **`GET /api/v1/providers`** — JSON **`{ "providers": [ { "id", "title", "url", "icon" }, … ] }`** for every provider that is **not** suspended and **not** past **`expiration`** (same rules as [`getActiveProviders`](src/lib/helpers/providerStatus.ts)). CORS matches other **`/api/[version]/…`** routes.
- **`POST /api/v1/data`** — JSON body must be a **single object**. **`wh`** (string, required) is the HTTPS webhook URL; its **hostname** must **exactly** match the hostname of some **active** provider’s **`dataUrl`** in [`src/data/providers.ts`](src/data/providers.ts) (also HTTPS). If **`wh`** is missing or invalid, the handler logs an error and returns **400** before signing or delivery. **`wh`** is removed from the object; the remainder is canonicalized (**sorted keys** at every level, minified, same as `/link` **`data`** / `canonicalJson`), signed with **`PRIVATE_WEBHOOK_GPG_PRIVATE_KEY`** (OpenPGP detached, base64 in **`X-Signature`**), and POSTed to **`wh`**. Delivery uses the same **3-attempt** retry schedule as payment link webhooks (**immediate**, **+10s**, **+60s**). Response **`{ "ok": true }`** is returned after the webhook is **scheduled** (delivery runs in the background).

## Addons

Install an addon:

```bash
npx addon <repo> <generator> <action>
```

Examples:

```bash
npx addon bchainhub@mota-addon-support support install
npx addon owner/repo name-of-addon uninstall
npx addon owner/repo name-of-addon install --cache
npx addon owner/repo name-of-addon install --dry-run
```

Addon action folders can contain:

```text
<generator>/<action>/
  prompt.js
  *.ejs.t
  _scripts.ejs.sh
  _scripts.sh
  _config.ejs.json5
  _config.json5
```

- `prompt.js` collects answers once and those values are reused in templates, scripts, and config.
- `*.ejs.t` are normal Hygen templates and are copied/generated into the project.
- `_scripts*` files are rendered/executed automatically and are never copied.
- `_config*` files are rendered/applied automatically and are never copied.
- `_config*` currently targets the `modules` block in `vite.config.ts`.

## Resources

- [📦 MOTA addons search](https://github.com/topics/mota-addon)
- [📖 MOTA skills search](https://skills.sh)

## Translations

i18n is provided by **typesafe-i18n**.

- `npm run i18n:extract` – extract strings from the project
- `npm run i18n:watch` – watch and update translations

## License

MIT. See [LICENSE](LICENSE) in the repo root.

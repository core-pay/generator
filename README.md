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

## Payment link gateway (`/link`)

`GET /link` validates query parameters, forwards **`address` unchanged**, merges the provider `refId` from [`src/data/providers.ts`](src/data/providers.ts), appends a hyphen-free UUID as `payment-id`, and **302 redirects** to the provider `paymentUrl` (or `url`).

Query parameters (URL-decoded by the server): **`portal`** (provider id, required), **`address`** (either a plain receiving address string, or a **JSON object** `{ "providerId": "walletOrClientId", ... }` whose key for the selected **`portal`** is forwarded as a single `address` to the provider), **`currency`** (required, lowercased), optional **`lang`** (UI / locale hint for the payment app: must be a configured site locale or it falls back to **`en`**; always forwarded on the redirect), optional **`amount`**, **`dl`**, **`fiat`**, **`donate`**, **`rc`**, **`swap`**, **`org`** (≤25 chars), **`item`** (≤40 chars), **`wh`** (webhook URL), **`data`** (JSON object: validated, keys sorted alphabetically at every level, minified via `canonicalJson`, **≤250 characters** in that form; forwarded in the redirect URL with normal **query encoding**), **`photo`**, **`item-photo`**. Internal-only: **`portal`** and **`wh`** are not forwarded to the payment app.

- **`dl`**: if the numeric value is ≤ `400`, it is treated as minutes-from-now and forwarded unchanged; if greater, it is treated as a Unix deadline (seconds if `< 1e12`, else ms) and the link is rejected when that time is in the past.
- **Webhook** (`wh`): after a successful redirect response, the server POSTs canonical JSON (same rules as coreport `canonicalJson`: sorted keys, `undefined` omitted)
  `{"paymentId":"…","provider":"…","status":"ok","timestamp":"…"}`
  with **`X-Signature`**: OpenPGP **detached** signature, **base64** — uses **`PRIVATE_WEBHOOK_GPG_PRIVATE_KEY`** and optional **`PRIVATE_WEBHOOK_GPG_PRIVATE_KEY_PASSPHRASE`** (same env names as coreport). Retries: **10s** and **60s** after failures (3 attempts total). Signing is required whenever `wh` is set.

## Payment embed generator (`/generator`)

Configure the same parameters as `/link`, validate with **Zod**, and copy a **static HTML+CSS** snippet (no JavaScript in the embed). The snippet is a **GET** form to `{site}/link` with **hidden inputs** (including **`lang`** and a JSON **`address`** map) and a visible **provider** `<select>` whose options match your **ordered** receiving-address table (**first row = default** portal). **`lang`** is forwarded on the redirect (invalid or missing on `/link` → **`en`**). Branding uses the CorePay logo from `https://corecdn.info/mark/64/corepay.svg`.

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

CORE. See [LICENSE](LICENSE) in the repo root.

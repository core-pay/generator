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

Production builds use **`@sveltejs/adapter-cloudflare`** for Cloudflare Workers/Pages. Add **`wrangler`** as a dev dependency (the adapter imports it at build time) and configure **`wrangler.toml`** / output directory per the [adapter docs](https://svelte.dev/docs/kit/adapter-cloudflare). Server code avoids **`node:buffer`** / **`node:crypto`** where possible for edge-friendly runtimes.

Site-wide defaults (**theme-color**, **keywords**, **description**, **og:type**) live in **`vite.config.ts`** → `themeConfig.metadata`; add **`og:image`** there manually when needed (absolute **`https://…`** URL). Per-route **`<svelte:head>`** meta is merged afterward and overrides the same **name** / **property** for consumers that honor the last matching tag. **Viewport** is only in **`src/app.html`**.

## Payment link gateway (`/link`)

Handler: [`src/routes/link/+server.ts`](src/routes/link/+server.ts) → [`processLinkGet`](src/lib/server/link/processLink.ts).

`GET /link` validates query parameters, parses **`address`** as a compact book **`providerId:receiver,…`**, picks the payee for the chosen provider, appends a required hyphen-free **lowercase** UUID v4 hex string as **`payment-id`** (generated per redirect), optionally appends **`ref-code=<refCode>`** from [`src/data/providers.ts`](src/data/providers.ts) when `refCode` is set, and **302 redirects** to the provider `paymentUrl` (or `url`) with **`address=<receiver>`** (single payee id, not the compact book) plus other validated optional query forwards. **`lang=`** is included only when the resolved UI language is not English. **`data`** is **not** added to the provider URL; when **`wh`** is set, it is merged into the signed webhook JSON. Per-provider **`remapKeys`** can rename default query keys (e.g. `ref-code` → `affiliate`).

### Flow (step by step)

1. **Read query string** — all parameters come from `event.url.searchParams`.
2. **Resolve payee** — parse `address` with `parseAddressBookCompact` ([`linkAddressBookFormat`](src/lib/helpers/linkAddressBookFormat.ts)). If there is **one** `provider:receiver` pair, use that receiver; `portal` is optional but must match that id if sent. If there are **several** pairs, **`portal` is required** and selects which receiver to use.
3. **Registry** — the provider id must exist in [`providers`](src/data/providers.ts); otherwise the request fails.
4. **Validate** — `currency` (required, lowercased) and optional fields (`amount`, `dl`, `fiat`, …) per `processLinkGet`; invalid input returns an **HTML error** (`linkGatewayErrorResponse`), not a redirect.
5. **Provider status** — suspended or expired listings return an HTML error (no redirect).
6. **Outbound URL** — base = `paymentUrl` or `url`. Set **`address`** (resolved receiver id), **`currency`**, required **`payment-id`** (UUID v4 without hyphens, lowercase hex), optional **`ref-code`** when `refCode` is set, **`lang`** only when not English, then optional validated forwards (`amount`, `dl`, `fiat`, `donate`, `rc`, `swap`, `org`, `item`, `photo`, `item-photo`). Do **not** put **`data`** on this URL. Apply **`remapKeys`** to every outbound key name when present.
7. **Webhook (optional)** — if `wh` is set, build and sign the payload (merge valid **`data`** JSON into the webhook body when present; `paymentId`, `provider`, `status`, and `timestamp` always win on key conflicts); if signing is misconfigured, return HTML error. Otherwise schedule delivery (**`waitUntil`** on Cloudflare when available) and still return the redirect.
8. **Response** — **302** with `Location` set to the payment app URL. The **compact book** `address` query, **`portal`**, **`wh`**, and **`data`** from `GET /link` never appear on that URL; the payee is sent only as **`address=<resolved receiver>`**.

```mermaid
flowchart TD
  A[GET /link with query params] --> B{address valid and non-empty?}
  B -->|no| Z[HTML error: invalid link]
  B -->|yes| C[Parse compact address book]
  C --> D{Single provider only?}
  D -->|yes| E{portal omitted or matches that id?}
  E -->|no| Z
  E -->|yes| H[receiver = that payee id]
  D -->|no| F{portal provided?}
  F -->|no| Z
  F -->|yes| G{portal in book with receiver?}
  G -->|no| Z
  G -->|yes| H
  H --> I{Provider id in providers.ts?}
  I -->|no| Z
  I -->|yes| J{Suspended or expired?}
  J -->|yes| Y[HTML error: provider unavailable]
  J -->|no| K[Validate currency and optional params]
  K -->|invalid| Z
  K -->|ok| L[Build URL: paymentUrl or url]
  L --> M[Set address=receiver, currency, lang, other optionals, ref-code?, payment-id]
  M --> N{wh set?}
  N -->|yes| O{GPG signing OK?}
  O -->|no| W[HTML error: webhook config]
  O -->|yes| P[Schedule POST to wh in background]
  N -->|no| Q[302 redirect to payment app]
  P --> Q
```

```mermaid
sequenceDiagram
  participant Browser
  participant Gateway as "GET /link (gateway)"
  participant PayApp as Provider payment app
  participant WH as Webhook URL

  Browser->>Gateway: GET /link?address=...&currency=... (portal optional when one pair)
  Note over Gateway: Parse book, resolve payee, validate, check provider
  alt validation or provider error
    Gateway-->>Browser: HTML error page
  else success
    opt wh present and signing OK
      Gateway->>Gateway: waitUntil(deliverWebhook)
    end
    Gateway-->>Browser: 302 Location = PayApp + address=... and params
    Browser->>PayApp: GET payment URL
    opt async webhook
      Gateway->>WH: POST JSON + X-Signature retries
    end
  end
```

### Query parameters

(URL-decoded by the server.) **`address`** (required compact book **`providerId:receiver,providerId:receiver,…`** — comma-separated entries, first **`:`** in each entry splits id and receiver). **`portal`** (provider id): **required** when **`address`** lists **more than one** provider; **optional** when there is only one pair (e.g. `ping:receiverId`)—if present with a single pair, it must match that provider id. **`currency`** (required, lowercased). Optional **`lang`**, **`amount`**, **`dl`**, **`fiat`**, **`donate`**, **`rc`**, **`swap`**, **`org`** (≤25 chars), **`item`** (≤40 chars), **`wh`**, **`data`**, **`photo`**, **`item-photo`**. On the **redirect**, the compact book, **`portal`**, **`wh`**, and **`data`** are not forwarded; validated optional fields (except **`data`**) are forwarded to the payment app; the payee is sent as **`address=<single receiver>`** (same parameter name, different meaning).

The handler **does not** read or forward **`network`** or **`chain`**; extra unknown query keys are ignored. Use **`currency`**, optional **`refCode`** (emitted as **`ref-code`** unless remapped), and **`remapKeys`** in [`providers.ts`](src/data/providers.ts) when the payment app expects different parameter names.

### `dl` and webhook

- **`dl`**: if the numeric value is ≤ `400`, it is treated as minutes-from-now and forwarded unchanged; if greater, it is treated as a Unix deadline (seconds if `< 1e12`, else ms) and the link is rejected when that time is in the past.
- **Webhook** (`wh`): after a successful redirect response, the server POSTs canonical JSON (same rules as coreport `canonicalJson`: sorted keys, `undefined` omitted). The body always includes `paymentId`, `provider`, `status` (`ok`), and `timestamp`; if **`data`** was sent on the link and valid, its properties are merged into that object (those four keys always take precedence on conflicts). Example shape:
  `{"paymentId":"…","provider":"…","status":"ok","timestamp":"…"}`
  with **`X-Signature`**: OpenPGP **detached** signature, **base64** — uses **`PRIVATE_WEBHOOK_GPG_PRIVATE_KEY`** and optional **`PRIVATE_WEBHOOK_GPG_PRIVATE_KEY_PASSPHRASE`** (same env names as coreport). Retries: **10s** and **60s** after failures (3 attempts total). Signing is required whenever `wh` is set.

## System information (`/info`)

The **`/info`** page (locale-aware when i18n is enabled) is the on-site **developer reference**: public routes, **`GET /link`** and **`/generator`**, REST API (`/api/v1/…`), webhooks and **`X-Signature`**, **`POST /api/v1/data`**, key registry, providers, and support. Navbar and footer already link to it.

## Payment embed generator (`/generator`)

Configure the same parameters as `/link`, validate with **Zod**, and copy a **static HTML+CSS** snippet (no JavaScript). The snippet is a **GET** form whose **`action`** is this site’s **`/link`** URL (absolute, from the origin where you generated it—use your production domain when going live), with **hidden inputs** (compact **`address`** as `provider:receiver,…`, matching `parseAddressBookCompact` / `serializeAddressBookCompact`). If you have **more than one** address row, the snippet includes a visible **`portal`** `<select>` in table order (**first row = default**); with **only one** row, no portal field is emitted (the gateway infers the provider). **Currency** is required and included as a hidden field. Hidden **`lang`** is omitted when the embed language is English—`/link` already defaults to **`en`**. Branding uses the CorePay logo from `https://corecdn.info/mark/64/corepay.svg`. **Generate** stays disabled until at least one address row and a valid **currency** are set. The add-address UI uses two lines: provider dropdown, then receiver field and **Add**.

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

CORE. See [LICENSE](LICENSE) in the repo root.

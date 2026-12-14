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
nvm install
nvm use
npm install
npm run dev
```

Use Node **24.24.0 LTS** (`.nvmrc` / `.node-version`), or Node 26.12 or later. The project uses SvelteKit 3, Vite 8, and TypeScript 7.1.1-rc with Svelte's TypeScript content mapper. `.npmrc` allows the TypeScript release candidate until the packages accept it in their peer ranges. Configuration lives in `vite.config.ts`; library imports use `#lib/*`. Run `npm run check`, `npm test`, and `npm run build` before shipping.

Production builds use the latest **`@sveltejs/adapter-cloudflare`** for Cloudflare Workers. [`cloudflare.config.ts`](cloudflare.config.ts) is the single source of truth for the D1 binding, public variables, and Smart Placement. `npm run build` converts the adapter output into a Wrangler layout and generates an ignored `wrangler.jsonc`, so the Cloudflare Workers build command `npm run build` and deploy command `npx wrangler deploy` work together. The webhook signing key (`PRIVATE_WEBHOOK_JWK`) must be configured as a Worker secret. The existing Cloudflare Pages project remains live until the Worker is deployed and its custom domain is moved. The `DB_BINDING_NAME` variable names the binding exposed by `cloudflare:workers` (see [`getLinkWebhookD1`](src/lib/server/link/linkWebhookD1.ts)). `npm run deploy` uses the same build and Wrangler deployment flow. Server code avoids **`node:buffer`** / **`node:crypto`** where possible for edge-friendly runtimes.

Worker Previews use the separate `corepay-dev` D1 database. `npm run build` generates the required `previews` bindings for `npx wrangler preview`; the SQL files in [`_migrations`](_migrations) are committed so CI and local development share the same schema. Run `npm run db:migrate:preview` after adding a migration. Configure `PRIVATE_WEBHOOK_JWK` separately for the Preview base if preview webhooks need signatures.

Site-wide defaults (**theme-color**, **keywords**, **description**, **og:type**) live in **`vite.config.ts`** → `themeConfig.metadata`; add **`og:image`** there manually when needed (absolute **`https://…`** URL). Per-route **`<svelte:head>`** meta is merged afterward and overrides the same **name** / **property** for consumers that honor the last matching tag. **Viewport** is only in **`src/app.html`**.

## Payment link gateway (`/link`)

Handler: [`src/routes/link/+server.ts`](src/routes/link/+server.ts) → [`processLinkGet`](src/lib/server/link/processLink.ts).

`GET /link` validates query parameters, parses **`address`** as a compact book **`providerId:receiver,…`**, picks the payee for the chosen provider (using **`portal`** or synonym **`provider`** when multiple pairs are listed—both are CorePay-only and **never** forwarded), appends a required hyphen-free **lowercase** UUID v4 hex string as **`payment-id`** (generated per redirect), optionally appends **`ref-code=<refCode>`** from [`src/data/providers.ts`](src/data/providers.ts) when `refCode` is set, and **302 redirects** to the provider `paymentUrl` (or `url`) with **`address=<receiver>`** (single payee id, not the compact book) plus other validated optional query forwards. **`lang=`** is included only when the resolved UI language is not English. **`data`** and **`wh`** are **not** added to the provider URL. When **`wh`** is set, the gateway accepts only a secure **`https://`** website URL (no localhost or IP-literal targets), validates optional **`data`** (JSON object; **`data`** requires **`wh`**), canonicalizes **`data`**, and stores **`payment-id`**, **`wh`**, optional **`data`**, and a timestamp in **Cloudflare D1**. Per-provider **`remapKeys`** can rename default query keys (e.g. `ref-code` → `affiliate`).

### Flow (step by step)

1. **Read query string** — all parameters come from `event.url.searchParams`.
2. **Resolve payee** — parse `address` with `parseAddressBookCompact` ([`linkAddressBookFormat`](src/lib/helpers/linkAddressBookFormat.ts)). If there is **one** `provider:receiver` pair, use that receiver; **`portal`** or **`provider`** (synonym) is optional but must match that id if sent (send at most one selector; they must agree if both are present). If there are **several** pairs, **`portal` or `provider` is required** and selects which receiver to use.
3. **Registry** — the provider id must exist in [`providers`](src/data/providers.ts); otherwise the request fails.
4. **Validate** — `currency` (required, lowercased) and optional fields (`amount`, `dl`, `fiat`, …) per `processLinkGet`; invalid input returns an **HTML error** (`linkGatewayErrorResponse`), not a redirect.
5. **Provider status** — suspended or expired listings return an HTML error (no redirect).
6. **Outbound URL** — base = `paymentUrl` or `url`. Set **`address`** (resolved receiver id), **`currency`**, required **`payment-id`** (UUID v4 without hyphens, lowercase hex), optional **`ref-code`** when `refCode` is set, **`lang`** only when not English, then optional validated forwards (`amount`, **`digitize=true`** only when truthy on the gateway request, `dl`, `fiat`, `donate`, `rc`, `swap`, `org`, `item`, `photo`, `item-photo`). Do **not** put **`data`** on this URL. Apply **`remapKeys`** to every outbound key name when present.
7. **Webhook registration (optional)** — if **`wh`** is set, persist the row in **D1** (requires env **`DB_BINDING_NAME`** pointing at your bound database). If D1 is missing or the insert fails, return an HTML configuration error. No POST to **`wh`** happens during the redirect.
8. **Response** — **302** with `Location` set to the payment app URL. The **compact book** `address` query, **`portal`**, **`provider`**, **`wh`**, and **`data`** from `GET /link` never appear on that URL; the payee is sent only as **`address=<resolved receiver>`**.

```mermaid
flowchart TD
  A[GET /link with query params] --> B{address valid and non-empty?}
  B -->|no| Z[HTML error: invalid link]
  B -->|yes| C[Parse compact address book]
  C --> D{Single provider only?}
  D -->|yes| E{portal or provider omitted or matches that id?}
  E -->|no| Z
  E -->|yes| H[receiver = that payee id]
  D -->|no| F{portal or provider provided?}
  F -->|no| Z
  F -->|yes| G{selector in book with receiver?}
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
  N -->|yes| O{D1 insert OK?}
  O -->|no| W[HTML error: D1 / config]
  O -->|yes| Q[302 redirect to payment app]
  N -->|no| Q[302 redirect to payment app]
```

```mermaid
sequenceDiagram
  participant Browser
  participant Gateway as "GET /link (gateway)"
  participant PayApp as Provider payment app
  participant WH as Webhook URL

  Browser->>Gateway: GET /link?address=...&currency=... (portal or provider optional when one pair)
  Note over Gateway: Parse book, resolve payee, validate, check provider
  alt validation or provider error
    Gateway-->>Browser: HTML error page
  else success
    opt wh present
      Gateway->>Gateway: INSERT pending row in D1 (id, wh, data?, rc?, created_at)
    end
    Gateway-->>Browser: 302 Location = PayApp + address=... and params
    Browser->>PayApp: GET payment URL
    Note over Gateway,WH: Merchant webhook is sent later when provider POSTs /api/v1/data
  end
```

### Query parameters

All parameters are URL-decoded by the server before validation.

| Parameter | Required | Meaning | Validation / normalization | Forwarded to provider redirect? |
| --- | --- | --- | --- | --- |
| **`address`** | Yes | Compact address book in the form **`providerId:receiver,providerId:receiver,…`**. On `GET /link` this is the provider-to-payee map; on the final provider URL the same key name becomes a single resolved receiver id. | Must be non-empty. Entries are comma-separated; the first `:` in each entry splits provider id and receiver. | **Yes, but transformed** to **`address=<resolved receiver>`** for the selected provider only. |
| **`portal`** | Conditional | Provider selector when the compact book contains multiple providers. | Required when `address` contains more than one provider. Optional when there is only one pair, but if present it must match that provider id. | No |
| **`provider`** | Conditional | Synonym for `portal`. | Same rules as `portal`. If both `portal` and `provider` are sent, they must match. | No |
| **`currency`** | Yes | Requested asset / currency code for the payment app. | Uppercased by CorePay. Must match `^[A-Z0-9._-]+$`. | Yes |
| **`lang`** | No | UI / payment-app language hint. | Resolved against this site’s enabled locales. Missing or unknown values fall back to `en`. | Yes, but only when the resolved value is **not** `en`. |
| **`amount`** | No | Requested payment amount. | Must be a decimal string such as `3` or `3.14`. | Yes |
| **`digitize`** | No | Asks the provider to offer digitized/alternative assets when supported. | Truthy inputs `true`, `1`, `yes` are normalized to **`digitize=true`**. Falsey inputs `false`, `0`, `no` are accepted but omitted from the redirect. | Yes, only when truthy. |
| **`dl`** | No | Deadline hint or expiry check. | Numeric only. `<= 400` means minutes-from-now and is forwarded unchanged. `> 400` is treated as a Unix timestamp (`seconds` if `< 1e12`, else `ms`) and the link is rejected if already expired. | Yes, when valid and not expired. |
| **`fiat`** | No | Optional fiat hint for the provider app. | Trimmed and uppercased. | Yes |
| **`donate`** | No | Donation mode hint. | Only `1` or `true` are accepted and normalized to `1`. Other values are ignored. | Yes, only when normalized to `1`. |
| **`rc`** | No | Recurring-payment hint. | Lowercased and must match `y`, `m`, `w`, `d` or a prefixed count such as `3d`, `2w`. | Yes |
| **`swap`** | No | Optional provider-specific swap hint. | Trimmed; no additional normalization. | Yes |
| **`org`** | No | Short organization / merchant label. | Maximum 25 characters. BIC/SWIFT-like values are uppercased on outbound URLs. | Yes |
| **`item`** | No | Short item / purpose label. | Maximum 40 characters. | Yes |
| **`photo`** | No | Merchant or payment image URL. | Must be `https://`, `ipfs://`, or `http://localhost` / `http://127.0.0.1`. `https` URLs cannot use localhost or IP-literal hosts. | Yes |
| **`item-photo`** | No | Item-specific image URL. | Same validation as `photo`. | Yes |
| **`wh`** | No | Merchant webhook URL for asynchronous payment updates. | Must be a valid URL. Accepted forms are `https://` websites and local `http://localhost` / `http://127.0.0.1` during development. Stored in D1 under the generated `payment-id`. | No |
| **`data`** | No | Custom JSON object to attach to the later webhook payload as `customData`. | Allowed only when `wh` is set. Must be a JSON object, not an array. Canonicalized to minified sorted JSON and limited by `LINK_DATA_JSON_MAX_LENGTH`. | No |
| **`payment-id`** | Generated | Unique payment-link id used for reconciliation and webhook lookup. | Generated by CorePay as a lowercase UUID v4 hex string with hyphens removed. | Yes |
| **`ref-code`** | Generated / provider config | Referral code configured per provider in [`providers.ts`](src/data/providers.ts). | Added only when that provider has `refCode` configured. May be renamed by `remapKeys`. | Yes |

The handler **does not** read or forward **`network`** or **`chain`**. Unknown extra query keys are ignored. Providers can rename outbound keys with **`remapKeys`** in [`providers.ts`](src/data/providers.ts), so the provider may receive a different final parameter name such as `affiliate` instead of `ref-code` or `txn` instead of `payment-id`.

### `dl` and webhook

- **`dl`**: if the numeric value is ≤ `400`, it is treated as minutes-from-now and forwarded unchanged; if greater, it is treated as a Unix deadline (seconds if `< 1e12`, else ms) and the link is rejected when that time is in the past.
- **Webhook** (`wh` + optional **`data`**): validated on **`GET /link`**, stored in **D1** under the new **`payment-id`**, never sent on the redirect. The pending row now also stores the resolved **provider id** and optional recurring value **`rc`**, so CorePay knows which external signer to trust later and whether the registration should stay reusable. When the provider’s backend **`POST`s `/api/v1/data`** with required `paymentId`, `amount`, `currency`, `status` (`sent` or `completed`), `addressTo`, and `addressFrom`, plus optional JSON boolean **`swap`** (when **`true`**, **`amount`** / **`currency`** are the post-swap delivered pair), CorePay looks up the row, resolves the provider, and if that provider has **`keyFile`** configured in [`src/data/providers.ts`](src/data/providers.ts), it requires a detached compact JWS in **`X-Signature`** over the exact UTF-8 request body. The signature is verified against the provider’s remote **JWKS** (`jwks.json`), optionally pinned to **`keyId`** when configured. Only after inbound verification succeeds does CorePay build canonical JSON (`canonicalJson`: sorted keys, minified) with those fields plus stored **`rc`** for recurring links and **`customData`** only if **`data`** was stored, sign the exact UTF-8 outbound body with **JOSE** (**`PRIVATE_WEBHOOK_JWK`**: Ed25519 / EdDSA detached compact JWS in **`X-Signature`**; see **`static/.well-known/jwks.json`** (served at **`/.well-known/jwks.json`**) for the JWKS-style public key document—replace the placeholder with your deployment’s Ed25519 public key), and **`POST`** to the stored **`wh`** with up to **three** attempts (**immediate**, **+10s**, **+60s**). **`sent`** means the user submitted the transfer at the exchange; **`completed`** means the provider reports it credited to the merchant account. On success, one-time pending rows are deleted so duplicate **`/api/v1/data`** calls do not double-deliver; recurring rows with **`rc`** are kept for future provider callbacks.

## System information (`/info`)

For a completed recurring payment, the provider must include a unique `transactionId` (8–128 letters, digits, `.`, `_`, `:`, or `-`) in `POST /api/v1/data`. CorePay forwards it in the signed merchant webhook. This lets merchants distinguish a new renewal from a retry; completed recurring reports without it are rejected with HTTP 400.

The **`/info`** page (locale-aware when i18n is enabled) is the on-site **developer reference**: public routes, **`GET /link`** and **`/generator`**, REST API (`/api/v1/…`), webhooks and **`X-Signature`**, **`POST /api/v1/data`**, **`/.well-known/jwks.json`**, providers, and support. Navbar and footer already link to it.

## Payment embed generator (`/generator`)

Configure the same parameters as `/link`, validate with **Zod**, and copy a **static HTML+CSS** snippet (no JavaScript). The snippet is a **GET** form whose **`action`** is this site’s **`/link`** URL (absolute, from the origin where you generated it—use your production domain when going live), with **hidden inputs** (compact **`address`** as `provider:receiver,…`, matching `parseAddressBookCompact` / `serializeAddressBookCompact`). If you have **more than one** address row, the snippet includes a visible **`portal`** `<select>` in table order (**first row = default**); with **only one** row, no portal field is emitted (the gateway infers the provider). **Currency** is required and included as a hidden field. **Digitize assets** defaults to on in the form: when enabled, the embed includes **`digitize=true`** so the provider may offer digitized alternatives (USDX, USDC, RUBX, …) when the corresponding fiat is unavailable; preference is set by the provider or the user's settings. When disabled, the parameter is omitted. Hidden **`lang`** is omitted when the embed language is English—`/link` already defaults to **`en`**. Branding uses the CorePay logo from `https://corecdn.info/mark/64/corepay.svg`. **Generate** stays disabled until at least one address row and a valid **currency** are set. The add-address UI uses two lines: provider dropdown, then receiver field and **Add**.

## API (`/api/v1/…`)

- **`GET /api/v1/providers`** — JSON **`{ "providers": [ { "id", "title", "url", "icon" }, … ] }`** for every provider that is **not** suspended and **not** past **`expiration`** (same rules as [`getActiveProviders`](src/lib/helpers/providerStatus.ts)). CORS matches other **`/api/[version]/…`** routes.
- **`POST /api/v1/data`** — JSON body must be a **single object** with the required keys **`paymentId`**, **`amount`**, **`currency`**, **`status`** (`sent` \| `completed`), **`addressTo`**, **`addressFrom`**, and optionally **`swap`** (JSON boolean: **`true`** if the provider swapped assets so **`amount`** / **`currency`** are the delivered pair). Extra keys → **400**. CorePay loads the pending **`wh`** row from **D1** (via **`DB_BINDING_NAME`**) by normalized **`paymentId`** (hyphens stripped, lowercased). If **no row**: **200** with **`{ "status": "ok", "wh": "notFound" }`**. If **found** and that provider has **`keyFile`** configured, the request must include **`X-Signature`** as a detached compact JWS (**`protected..signature`**) over the exact UTF-8 body; CorePay verifies it against the provider JWKS before continuing. Missing or invalid provider signatures return **401**. After successful inbound verification, CorePay signs and POSTs to **`wh`**, retries up to three times, and returns **`{ "status": "ok", "wh": "found", "delivered": <boolean> }`**. After a **successful** delivery response, one-time rows are removed; recurring rows with stored **`rc`** stay in D1 and include **`rc`** in the forwarded merchant webhook body. **503** if the D1 binding name is unset, the database is unreachable, or outbound signing is not configured; **400** for invalid JSON shape.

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

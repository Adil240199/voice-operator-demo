# Extra checks

Use only if it fits the product. The base code rules are in `AGENTS.md`.

## Data and access
- [ ] With several roles, no one can read or change someone else's data.
- [ ] For sensitive data, the reason to process it, storage, removal, and the rules that apply are set.
- [ ] For a public API, login, request limits, and CORS are set.
- [ ] For file upload, size and type are limited, and safe storage is checked.

## Trust and cost
- [ ] If a key integration fails, there is a safe state and controlled repeats.
- [ ] There is a limit/notice for costs that can grow fast.
- [ ] Recovery of key data is tested.
- [ ] For a mobile/installed client, updates and supported versions are set.

## Product details
- [ ] For a public web screen, the mobile screen, keyboard, labels, and base contrast are checked.
- [ ] For a site that search engines can find, titles, description, and index rules are set.
- [ ] For a product in several languages, all user strings are translated.
- [ ] For AI features, quality on normal examples, cost, delay, privacy, and fallback are checked.
- [ ] For a payment flow, a good payment, a failed payment, a repeat webhook, a refund, and a cancel are checked.

For an added item, give the check and the proof. If it does not apply, explain it in short.

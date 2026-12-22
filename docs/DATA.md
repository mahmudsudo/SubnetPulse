# Live data source

SubnetPulse integrates directly with the Taostats read-only API:

- Endpoint: `GET https://api.taostats.io/v1/subnets/metrics?limit=200`
- Authentication: `Authorization: YOUR_API_KEY` (no Bearer prefix)
- Key: create a Taostats API key; keep it only in the server environment as `TAOSTATS_API_KEY`.
- The endpoint returns a `data` array with per-subnet snapshots. The dashboard maps `netuid`, `emission`, `active_validators`, `active_miners`, `active_keys`, `timestamp`, `block_number`, and `owner`.
- Taostats reports `emission` as RAO. The API adapter converts it to TAO for display.

When no API key is configured, the dashboard returns a single explicitly labeled demo placeholder with null metrics. It never fabricates validator counts or emission values. A custom provider can be configured with `SUBNET_PROVIDER_URL`; it must return a JSON array or an object with a `data` / `subnets` array. A custom bearer token can be supplied through `SUBNET_PROVIDER_TOKEN`.

The current dashboard fetches a fresh snapshot on each refresh. Production hardening should add provider-aware caching, request budgets, historical storage, and alert delivery.
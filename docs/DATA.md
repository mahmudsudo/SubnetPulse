# Data provider and monitoring behavior

SubnetPulse integrates directly with the Taostats read-only API:

- Endpoint: `GET https://api.taostats.io/v1/subnets/metrics?limit=200`
- Authentication: `Authorization: YOUR_API_KEY` (no Bearer prefix)
- Create a Taostats API key and keep it server-side as `TAOSTATS_API_KEY`.
- The endpoint returns a `data` array with per-subnet snapshots. The dashboard maps `netuid`, `emission`, `active_validators`, `active_miners`, `active_keys`, `timestamp`, `block_number`, and `owner`.
- Taostats reports `emission` as RAO. The API adapter converts it to TAO for display.

When no API key is configured, the dashboard returns one explicitly labeled demo placeholder with null metrics. It never fabricates validator counts or emission values. A custom provider can be configured with `SUBNET_PROVIDER_URL`; it must return a JSON array or an object with a `data` / `subnets` array. A custom bearer token can be supplied through `SUBNET_PROVIDER_TOKEN`.

## Monitoring

- Provider responses are cached for 30 seconds to avoid burning API quota on refreshes.
- The dashboard refreshes every 60 seconds and supports a local minimum-active-validator threshold alert.
- `GET /api/history?netuid=<id>` returns up to 60 in-memory snapshots for that subnet, including emission, validator/miner counts, and block number.
- The history buffer is intentionally ephemeral in this prototype; add persistent time-series storage and notification channels before production.

The Taostats key is only used by the server. Do not place it in browser code or commit it.

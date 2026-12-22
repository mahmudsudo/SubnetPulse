# Data provider contract

SubnetPulse deliberately does not invent current Bittensor metrics. Configure `SUBNET_PROVIDER_URL` to an HTTPS JSON endpoint returning either an array or an object with `subnets` / `data` array.

Each item may provide: `netuid` (or `id`), `name` (or `subnet_name`), `symbol`, `emission` (or `emission_rate`), `validators` (or `validator_count`), `miners` (or `miner_count`), and `updated_at`.

An optional bearer token is sent from the server only. Provider failures return HTTP 502; missing provider configuration returns explicitly labeled demo mode. Before production, select and verify a provider, map its official response schema, and show timestamps/units for each metric.
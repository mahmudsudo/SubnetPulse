# SubnetPulse

A Bittensor subnet observability dashboard built around transparent, sourced metrics.

## Features

- Live subnet metrics from Taostats `GET /v1/subnets/metrics`
- Displays netuid, TAO emission, active validators, active miners, snapshot time, and block number
- Server-side API-key handling; the Taostats key is never sent to the browser
- Explicit demo mode when no provider key is configured
- Custom JSON provider override
- 30-second provider cache and 60-second dashboard refresh
- Local minimum-validator threshold alerts
- In-memory recent subnet snapshot history endpoint
- Refreshable dashboard and health endpoint

## Run

```bash
npm install
cp .env.example .env
# Add TAOSTATS_API_KEY to .env
npm start
```

Open `http://localhost:3000`. Create a Taostats API key and set `TAOSTATS_API_KEY`; the API key is sent in the `Authorization` header with no Bearer prefix.

See [docs/DATA.md](docs/DATA.md) for source, field mappings, and units.

## Important

Without a Taostats key, the app shows a single demo placeholder with null metrics. It does not pretend demo numbers are live network data. Emission is converted from RAO to TAO. Add provider caching, historical snapshots, alert delivery, and unit-aware charts before production.

## License

MIT
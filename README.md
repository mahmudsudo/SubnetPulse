# SubnetPulse

A transparent monitoring console for Bittensor subnets: health snapshots, validator/miner signals, metric provenance, and alert thresholds.

## Status

Early prototype scaffold. Demo data is labeled as demo; live metrics require a configured data provider.

## Run

```bash
npm install
cp .env.example .env
npm start
```

Set `TAOSTATS_API_KEY` to enable Taostats-backed metrics. Do not commit API keys. See `docs/DATA.md` for provider contract and metric definitions.

## License

MIT
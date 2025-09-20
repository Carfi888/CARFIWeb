# CARFIWeb Labs Web Interface

## Accessing the CARFIWeb Interface

To access the CARFIWeb Interface, use an IPFS gateway link from the
[latest release](https://github.com/CARFIWeb/CARFIWeb-interface/releases/latest),
or visit [app.CARFIWeb.org](https://app.CARFIWeb.org).

## Running the interface locally

```bash
yarn
yarn web start
```

## Translations

To get translations to work you'll need to set up 1Password, and then:

```
eval $(op signin)
```

Sign into 1Password, then:

```
yarn mobile env:local:download
```

Which downs a `.env.defaults.local` file at the root. Finally:

```
yarn web i18n:download
```

Which will download the translations to `./apps/web/src/i18n/locales/translations`.

## Accessing CARFIWeb V2

The CARFIWeb Interface supports swapping, adding liquidity, removing liquidity and migrating liquidity for CARFIWeb protocol V2.

- Swap on CARFIWeb V2: <https://app.CARFIWeb.org/swap?use=v2>
- View V2 liquidity: <https://app.CARFIWeb.org/pools/v2>
- Add V2 liquidity: <https://app.CARFIWeb.org/add/v2>
- Migrate V2 liquidity to V3: <https://app.CARFIWeb.org/migrate/v2>

## Accessing CARFIWeb V1

The CARFIWeb V1 interface for mainnet and testnets is accessible via IPFS gateways
linked from the [v1.0.0 release](https://github.com/CARFIWeb/CARFIWeb-interface/releases/tag/v1.0.0).

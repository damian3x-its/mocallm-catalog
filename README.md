# MocaLLM catalog

The signed model catalog the MocaLLM app downloads: which free AI providers exist, their models and their free limits. It holds no keys or user data.

- `catalog/catalog.json`: the catalog.
- `catalog/catalog.json.sig`: its Ed25519 signature. The app applies a catalog only when this signature matches the public key built into it.
- `scripts/catalog/`: the daily refresh (GitHub Actions, `catalog-refresh.yml`). It needs the `CATALOG_SIGNING_KEY` secret to sign.

Check the signature locally:

```
node scripts/catalog/check-signature.mjs
```

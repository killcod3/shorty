# Worker - Cloudflare Edge Router

The heart of the Shorty system - a Cloudflare Worker that runs at the edge and handles all routing and redirects with millisecond response times.

## Architecture Role

This worker is the **single entry point** for all redirect requests.


- **Zero Cold Starts**: Always ready to serve requests

## Performance Benefits

- **Redirects**: Happen entirely at the edge - never touch origin servers
- **Global Distribution**: Code runs from the location closest to your users
- **KV Integration**: Direct access to distributed key-value storage
- **Minimal Latency**: Sub-millisecond response times for cached lookups

## Environment Variables

Configure in `wrangler.toml`

## KV Namespace

The worker requires a KV namespace binding named `LINKS_KV`:

```toml
[[kv_namespaces]]
binding = "LINKS_KV"
id = "your-kv-namespace-id"
```

## Development

```bash
# Install Wrangler CLI
npm install -g wrangler

# Install dependencies
npm install

# Run locally
npm run dev

# Deploy to Cloudflare
npm run deploy
```


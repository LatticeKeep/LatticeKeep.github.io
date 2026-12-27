# App Deployment

The LatticeKeep dashboard is a Next.js 15 application deployed on Vercel with a Neon Postgres database.

## Architecture

| Component | Technology |
|-----------|-----------|
| Framework | Next.js 15 (App Router) |
| Database | Neon Postgres (serverless) + Drizzle ORM |
| Hosting | Vercel (Hobby, $0) |
| Blockchain | Soroban RPC (Testnet) |
| Styling | Tailwind CSS |

## API Endpoints

| Route | Method | Description |
|-------|--------|------------|
| `/api/health` | GET | Health check (DB connectivity) |
| `/api/vaults` | GET, POST | List / register vaults |
| `/api/vaults/[id]` | GET | Vault details with on-chain state |
| `/api/vaults/[id]/sync` | POST | Trigger event indexing |
| `/api/vaults/[id]/events` | GET | Indexed contract events |
| `/api/vaults/[id]/proposals` | GET | Proposals for a vault |
| `/api/proposals/[id]` | GET, PATCH | Proposal details / update |
| `/api/proposals/[id]/signatures` | POST | Submit partial signature |
| `/api/proposals/[id]/simulate` | POST | Two-pass simulation |
| `/api/cron/sync` | POST | Cron event sync (requires `CRON_SECRET`) |

## Database Schema

Four tables managed by Drizzle ORM:

| Table | Purpose |
|-------|---------|
| `vaults` | Registered vaults with `contract_id`, `verifier_id`, `last_indexed_ledger` |
| `proposals` | Governance proposals with action, status, tx hash |
| `partial_signatures` | Collected partial signatures (Ed25519 + ML-DSA) per proposal |
| `indexed_events` | Soroban contract events indexed from RPC |

## Environment Variables

| Variable | Required | Description |
|----------|----------|------------|
| `NEXT_PUBLIC_STELLAR_RPC_URL` | No | Soroban RPC (default: Testnet) |
| `NEXT_PUBLIC_STELLAR_NETWORK_PASSPHRASE` | No | Network passphrase |
| `NEXT_PUBLIC_VERIFIER_CONTRACT_ID` | No | Deployed verifier contract |
| `NEXT_PUBLIC_VAULT_WASM_HASH` | No | Vault Wasm hash for deployer |
| `NEXT_PUBLIC_MLDSA_CONTEXT` | No | FIPS 204 context string |
| `DATABASE_URL` | Yes | Neon Postgres connection string |
| `CRON_SECRET` | Yes | Secret for cron sync endpoint |

## Local Development

```bash
git clone https://github.com/LatticeKeep/latticekeep-app.git
cd latticekeep-app
npm install
cp .env.example .env.local
# Edit .env.local with your DATABASE_URL from Neon
npx drizzle-kit push
npm run dev
```

## $0 Vercel + Neon Deployment

1. **Neon database:** Create a free-tier project at [neon.tech](https://neon.tech). Copy the connection string.

2. **Vercel import:** Import `LatticeKeep/latticekeep-app` on [vercel.com](https://vercel.com) (Hobby plan).

3. **Environment variables:** Set `DATABASE_URL` and `CRON_SECRET` in the Vercel dashboard.

4. **Deploy:** Vercel automatically builds and deploys on push to `main`.

5. **Cron sync:** Add a Vercel Cron job to call `POST /api/cron/sync` for event indexing.

## Dashboard Pages

| Path | Description |
|------|------------|
| `/` | Landing page |
| `/dashboard/deploy` | Deploy new vaults |
| `/dashboard/vaults` | List registered vaults |
| `/dashboard/vaults/[id]` | Vault detail (signers, policies, proposals, events) |
| `/dashboard/proposals/[id]` | Proposal signing and submission |

# Getting Started

LatticeKeep is a hybrid post-quantum smart account system on Stellar Protocol 30. It combines classical Ed25519 signatures with lattice-based ML-DSA (FIPS 204) signatures to provide quantum-resistant asset custody.

## Stack Overview

| Layer | Repository | Description |
|-------|-----------|-------------|
| **Contracts** | [latticekeep-contracts](https://github.com/LatticeKeep/latticekeep-contracts) | Soroban smart contracts (`mldsa-verifier` + `hybrid-vault`) |
| **SDK** | [latticekeep-sdk](https://github.com/LatticeKeep/latticekeep-sdk) | TypeScript SDK, offline signing CLI, XDR codecs |
| **App** | [latticekeep-app](https://github.com/LatticeKeep/latticekeep-app) | Next.js dashboard, Neon Postgres indexer, Vercel deployment |

## Quick Start

### 1. Try the Live Dashboard

Visit the [Live Testnet App](https://latticekeep-app-gamma.vercel.app) to explore an already-deployed vault.

### 2. Use the SDK

```bash
npm install @latticekeep/sdk
```

```typescript
import { generateMlDsaKeypair, signMlDsa, verifyMlDsa } from "@latticekeep/sdk";

const keypair = generateMlDsaKeypair("ML-DSA-65");
const message = new Uint8Array(32).fill(0x42);
const signature = signMlDsa("ML-DSA-65", keypair.secretKey, message);
const valid = verifyMlDsa("ML-DSA-65", keypair.publicKey, message, signature);
```

### 3. Deploy the App Locally

```bash
git clone https://github.com/LatticeKeep/latticekeep-app.git
cd latticekeep-app
npm install
cp .env.example .env.local
# Edit .env.local with your Neon DATABASE_URL
npx drizzle-kit push
npm run dev
```

### 4. Build Contracts from Source

```bash
git clone https://github.com/LatticeKeep/latticekeep-contracts.git
cd latticekeep-contracts
rustup target add wasm32v1-none
cargo test
stellar contract build
```

## Live Testnet Artifacts

| Artifact | Value |
|----------|-------|
| `mldsa-verifier` | `CDPMUPPXH35FDY24TOUYAL5BVVGSNDAF6ZSZ2MKZUT2E5CJE525ITQQT` |
| `hybrid-vault` Wasm Hash | `b2ecc442c1a7d6ddec4eb1ddba3c2d949c6da76f18f205bcd103d08bde1111ac` |
| FIPS 204 Context | `latticekeep-mldsa-v1` |
| Network | Stellar Testnet (passphrase: `Test SDF Network ; September 2015`) |
| RPC | `https://soroban-testnet.stellar.org` |

## Next Steps

- [Architecture](/guide/architecture) — Protocol 30, CAP-87, dual-class auth, two-pass simulation
- [Contracts](/contracts/overview) — Smart contract details and method signatures
- [SDK](/sdk/overview) — TypeScript SDK usage and API reference
- [Proof of Concept](/testnet/poc) — Verified testnet transactions

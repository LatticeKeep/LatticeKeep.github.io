# Architecture

## Protocol 30 / CAP-87

Stellar Protocol 30 introduces native ML-DSA (FIPS 204) host functions to the Soroban runtime, enabling lattice-based post-quantum signature verification at the VM level rather than in pure contract code. This is defined in [CAP-87](https://stellar.org/protocol/cap-87).

LatticeKeep uses these host functions via a dedicated `mldsa-verifier` contract that follows the OpenZeppelin Verifier ABI.

## Three-Layer Stack

```
┌────────────────────────────────────────────────┐
│  Next.js Dashboard (latticekeep-app)           │
│  Vault deployer, proposal composer, event      │
│  indexer, Freighter wallet integration         │
├────────────────────────────────────────────────┤
│  TypeScript SDK (@latticekeep/sdk)             │
│  ML-DSA keygen, XDR encoding, two-pass sim,   │
│  hybrid signer, encrypted keystore, CLI        │
├────────────────────────────────────────────────┤
│  Soroban Contracts (latticekeep-contracts)     │
│  mldsa-verifier (FIPS 204 verification)        │
│  hybrid-vault (CustomAccountInterface)         │
└────────────────────────────────────────────────┘
         │                        │
         ▼                        ▼
   Soroban RPC              Neon Postgres
   (Testnet)                (Event Index)
```

## Dual-Class Authentication

The `hybrid-vault` contract implements Soroban's `CustomAccountInterface`. When a transaction invokes the vault (e.g., to transfer assets), Soroban calls the vault's `__check_auth` function with the signature payload hash and the authorization contexts.

`__check_auth` enforces two classes of signatures:

1. **Ed25519** — Classical elliptic curve signatures, verified natively by Soroban
2. **ML-DSA** — Lattice-based post-quantum signatures, verified via cross-contract call to `mldsa-verifier`

Both must meet their respective thresholds (configurable per vault). Signatures are sorted by signer ID and deduplicated to prevent replay.

### Auth Modes

| Mode | Ed25519 Required | ML-DSA Required |
|------|-----------------|-----------------|
| `HybridRequired` | Yes (threshold) | Yes (threshold) |
| `PostQuantumOnly` | No | Yes (threshold) |

## V2 Address-Bound Credentials

Protocol 30 introduces `sorobanCredentialsAddressV2`, which includes the contract address in the auth preimage hash. This binds the signature to a specific contract, preventing cross-contract replay.

The SDK's `computeSorobanAuthPayloadHash` automatically uses V2 (`envelopeTypeSorobanAuthorizationWithAddress`) when an `address` parameter is provided, falling back to V1 (`envelopeTypeSorobanAuthorization`) for backwards compatibility.

## Two-Pass Simulation

Soroban's `simulateTransaction` skips `__check_auth` on unsigned custom-account entries. This underestimates resource usage because ML-DSA verification is CPU-intensive.

The SDK's two-pass simulator:

1. **Pass 1 (unsigned):** Builds the transaction and simulates to discover the auth structure (nonce, root invocation)
2. **Sign:** Computes real Ed25519 and ML-DSA signatures using the discovered auth structure
3. **Pass 2 (signed):** Rebuilds the transaction with real auth entries injected and simulates again to get the accurate resource footprint including `__check_auth` execution

This ensures the fee estimate covers the full ML-DSA verification cost.

## Timelocked Governance

Vault configuration changes (adding/removing signers, modifying policies, changing auth mode) go through a timelocked governance flow:

1. **Propose** — Any authorized signer creates a proposal with a `ProposalAction`
2. **Timelock** — The proposal cannot be executed until `timelock_ledgers` have passed
3. **Execute** — After the timelock, any signer can execute if the grace period hasn't expired
4. **Cancel** — The vault (via its auth) can cancel pending proposals

## Guardian Recovery

Vaults can optionally configure guardian signers (ML-DSA-backed) who can initiate key recovery:

1. Guardian proposes new owner set
2. Current owner has a veto window to block the recovery
3. After veto window, recovery executes and replaces signers

# Proof of Concept

Live testnet proof-of-concept demonstrating the full LatticeKeep vault lifecycle with hybrid Ed25519 + ML-DSA authentication.

## Live Artifacts

| Artifact | Value |
|----------|-------|
| Network | Stellar Testnet (Protocol 30 / CAP-87) |
| `mldsa-verifier` | `CDPMUPPXH35FDY24TOUYAL5BVVGSNDAF6ZSZ2MKZUT2E5CJE525ITQQT` |
| `hybrid-vault` Wasm Hash | `b2ecc442c1a7d6ddec4eb1ddba3c2d949c6da76f18f205bcd103d08bde1111ac` |
| FIPS 204 Context | `latticekeep-mldsa-v1` |
| PoC Vault | [`CAMWUTVQ4ITWVUYENETSYDPRXEY3YIMNUW54PGL54WRCXP24LP3HWCHP`](https://latticekeep-app-gamma.vercel.app/dashboard/vaults/CAMWUTVQ4ITWVUYENETSYDPRXEY3YIMNUW54PGL54WRCXP24LP3HWCHP) |

## Positive Proofs (5/5)

All transactions succeeded on Stellar Testnet. Hybrid spend fee: **57,347 stroops** (~0.0057 XLM).

| Step | Description | Transaction |
|------|------------|-------------|
| B | Vault Deploy | [`2119e3a6108de903...`](https://stellar.expert/explorer/testnet/tx/2119e3a6108de903cf3daa41327eef80ce20e54705bb4ff5883c3fb3290b968b) |
| C | Fund Vault (100 XLM) | [`9bfea836f6627600...`](https://stellar.expert/explorer/testnet/tx/9bfea836f66276005503108994b2a7663cf910fbf56a65e29cb76e11d00eaf21) |
| E | Hybrid Spend (10 XLM) | [`c920467f0f60ab18...`](https://stellar.expert/explorer/testnet/tx/c920467f0f60ab184277d74039081129622eda7451abab8558337860c1b04259) |
| G | Governance Proposal | [`4bc31e6c13d712b8...`](https://stellar.expert/explorer/testnet/tx/4bc31e6c13d712b813c2a3eec80e7e7ee77b3014bfaac8c3fa3f25376a10a7f3) |
| G | Governance Execution | [`3d5bba8d820d4e7a...`](https://stellar.expert/explorer/testnet/tx/3d5bba8d820d4e7a3289e2f5f890ca06cf69789441e35176a6819f2600d7b873) |

## Negative Proofs (4/4)

All transactions correctly rejected with expected error codes:

| Error Code | Name | Scenario |
|------------|------|----------|
| 2109 | `InsufficientMlDsaThreshold` | Attempted spend with only Ed25519 signature (missing ML-DSA) on a `HybridRequired` vault |
| 2207 | `SpendingLimitExceeded` | Attempted transfer exceeding the per-asset windowed spend limit |
| 2205 | `DestinationNotAllowlisted` | Attempted transfer to an address not in the asset's allowlist |
| 2303 | `TimelockNotElapsed` | Attempted proposal execution before the timelock period elapsed |

## What This Proves

1. **Hybrid auth works end-to-end:** Both Ed25519 and ML-DSA signatures are verified on-chain via `__check_auth`
2. **Policy enforcement is correct:** Spend limits, allowlists, and timelock are enforced at the contract level
3. **Governance lifecycle works:** Proposals can be created, timelocked, and executed
4. **V2 credentials work:** Protocol 30 address-bound credentials with `sorobanCredentialsAddressV2`
5. **Fee estimation is accurate:** Two-pass simulation produces correct fee including ML-DSA verification CPU cost

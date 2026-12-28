# Security Model

## Current Status

LatticeKeep is currently deployed on the Stellar Testnet (Protocol 30 / CAP-87). The contracts and SDK have not undergone a third-party security audit. The `@noble/post-quantum` JavaScript library used for ML-DSA signing in the SDK is not constant-time and has not been independently audited for ML-DSA.

## Threat Model

### What LatticeKeep protects against

- **Quantum key extraction:** ML-DSA signatures provide post-quantum security for asset custody. Even if Ed25519 is broken by a quantum computer, the ML-DSA threshold must still be met.
- **Single-key compromise:** Multi-signature thresholds require multiple independent keys to authorize transactions.
- **Unauthorized transfers:** Per-asset spending policies with allowlists and windowed limits constrain what authorized signers can do.
- **Unauthorized governance:** Timelocked proposals give stakeholders time to review and veto changes.
- **Key loss:** Guardian recovery provides a path to restore access with owner veto protection.

### What LatticeKeep does NOT protect against

- **Compromised runtime environment:** If the machine running the SDK or app is compromised, keys in memory are exposed.
- **Side-channel attacks on ML-DSA:** The `@noble/post-quantum` library is a JavaScript implementation that is **not constant-time**. See below.
- **Smart contract bugs:** The contracts have not been audited by a third party and may contain vulnerabilities.
- **Soroban runtime bugs:** LatticeKeep relies on the correctness of the Soroban VM and its ML-DSA host functions.

## `@noble/post-quantum` Caveat

The SDK uses [`@noble/post-quantum`](https://github.com/paulmillr/noble-post-quantum) for ML-DSA key generation and signing in JavaScript. This library:

- Is **not constant-time** — vulnerable to timing side-channels
- Has **not been independently audited** for ML-DSA specifically
- Runs in a JavaScript VM without hardware-level protections

For production use, ML-DSA signing should be performed in a constant-time native implementation or hardware security module (HSM). The contract-side verification uses Soroban's native host functions and is not affected by this limitation.

## Signature Verification

| Layer | Implementation | Constant-Time |
|-------|---------------|--------------|
| Contract verification (ML-DSA) | Soroban host function | Yes (native) |
| Contract verification (Ed25519) | Soroban native | Yes |
| SDK signing (ML-DSA) | `@noble/post-quantum` (JS) | No |
| SDK signing (Ed25519) | `@stellar/stellar-sdk` | Yes |

## Vulnerability Reporting

If you discover a security vulnerability, please report it responsibly:

1. **Do not** open a public GitHub issue
2. Use GitHub Private Vulnerability Reporting on the affected repository:
   - [Contracts](https://github.com/LatticeKeep/latticekeep-contracts/security/advisories/new)
   - [SDK](https://github.com/LatticeKeep/latticekeep-sdk/security/advisories/new)
   - [App](https://github.com/LatticeKeep/latticekeep-app/security/advisories/new)
3. Allow reasonable time for a fix before public disclosure

**Maintainer:** [@Mayorjeff](https://github.com/Mayorjeff)

## Security Invariants

The contracts enforce these invariants:

- Signatures must be sorted by signer ID (prevents replay/duplication)
- Signer changes are validated to prevent lockout (at least one valid auth path must remain)
- Timelock periods have enforced minimums
- Guardian recovery includes an owner veto window
- The `mldsa-verifier` context is immutable after initialization
- Mainnet deployment is refused by deploy scripts

# Contracts Overview

LatticeKeep deploys two Soroban smart contracts:

## `mldsa-verifier`

OpenZeppelin Verifier ABI-compatible contract for ML-DSA signature verification. Initialized with an immutable FIPS 204 context string (`latticekeep-mldsa-v1`).

Supports three security levels via Soroban host functions:

| Level | Public Key | Signature | Host Function |
|-------|-----------|-----------|---------------|
| ML-DSA-44 | 1,312 B | 2,420 B | `env.crypto().ml_dsa_44_verify()` |
| ML-DSA-65 | 1,952 B | 3,309 B | `env.crypto().ml_dsa_65_verify()` |
| ML-DSA-87 | 2,592 B | 4,627 B | `env.crypto().ml_dsa_87_verify()` |

### Methods

| Method | Description |
|--------|------------|
| `__constructor(context: Bytes)` | Initialize with immutable FIPS 204 context |
| `context() -> Bytes` | Return stored context |
| `verify(key_data: Bytes, sig_data: Bytes) -> bool` | Verify ML-DSA signature |
| `canonicalize_key(key_data: Bytes) -> Bytes` | SHA-256 hash of raw public key |
| `batch_canonicalize_key(keys: Vec<Bytes>) -> Vec<Bytes>` | Batch SHA-256 hashing |

The `key_data` parameter is a 32-byte SHA-256 commitment of the full ML-DSA public key. The `sig_data` parameter is an XDR-encoded `MlDsaSignatureData` struct containing the full public key, signature bytes, and ML-DSA level.

## `hybrid-vault`

A `CustomAccountInterface` treasury vault combining Ed25519 and ML-DSA authentication.

### Constructor Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `verifier` | `Address` | Deployed `mldsa-verifier` contract |
| `signers` | `Vec<InitialSigner>` | Initial signer set |
| `auth_mode` | `AuthMode` | `HybridRequired` or `PostQuantumOnly` |
| `timelock_ledgers` | `u32` | Governance timelock period |
| `proposal_grace_ledgers` | `u32` | Proposal expiry after timelock |
| `guardian_config` | `GuardianConfig` | Guardian recovery settings |
| `initial_policies` | `Vec<InitialAssetPolicy>` | Per-asset spending policies |

### Spending Methods

The vault authorizes transactions through `__check_auth`. When a SAC (Stellar Asset Contract) transfer is invoked with the vault as source, `__check_auth` validates:

1. All signatures are from registered signers, sorted by signer ID
2. Ed25519 and ML-DSA thresholds are met
3. The transfer destination is in the asset's allowlist
4. The transfer amount doesn't exceed the windowed spend limit

### Governance Methods

| Method | Description |
|--------|------------|
| `propose_action(action) -> u64` | Create timelocked governance proposal |
| `execute_proposal(proposal_id)` | Execute after timelock |
| `cancel_proposal(proposal_id)` | Cancel pending proposal |

### Recovery Methods

| Method | Description |
|--------|------------|
| `propose_recovery(new_owners) -> u64` | Guardian-initiated recovery |
| `veto_recovery(recovery_id)` | Owner vetoes recovery |
| `execute_recovery(recovery_id)` | Execute after veto window |

### View Methods

| Method | Description |
|--------|------------|
| `get_config() -> VaultConfig` | Vault configuration |
| `get_signer(id) -> SignerRecord` | Single signer details |
| `get_signer_ids() -> Vec<BytesN<32>>` | All signer IDs |
| `list_signers() -> Vec<SignerRecord>` | All signers with details |
| `get_asset_policy(asset) -> AssetPolicy` | Per-asset policy |
| `get_proposal(id) -> ProposalRecord` | Governance proposal |
| `get_recovery(id) -> RecoveryRecord` | Recovery record |
| `is_allowlisted(asset, dest) -> bool` | Allowlist check |
| `get_spend_usage(asset) -> SpendWindowState` | Current spend usage |

### Storage Layout

| Key | Scope | Description |
|-----|-------|-------------|
| `Config` | Instance | `VaultConfig` struct |
| `Signer(id)` | Persistent | `SignerRecord` per signer |
| `SignerIds` | Instance | `Vec<BytesN<32>>` |
| `AssetPolicy(asset)` | Persistent | `AssetPolicy` per asset |
| `Proposal(id)` | Persistent | `ProposalRecord` |
| `Recovery(id)` | Persistent | `RecoveryRecord` |
| `SpendWindow(asset)` | Persistent | `SpendWindowState` |
| `ProposalSeq` | Instance | Next proposal ID |
| `RecoverySeq` | Instance | Next recovery ID |

See [Error Codes](/contracts/errors) for the full error reference.

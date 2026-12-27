# Error Codes

## `VerifierError` (1001–1005)

| Code | Name | Description |
|------|------|-------------|
| 1001 | `InvalidContextLength` | Context string exceeds max length |
| 1002 | `NotInitialized` | Contract not yet initialized |
| 1003 | `InvalidKeyDataLength` | `key_data` is not 32 bytes |
| 1004 | `MalformedSignatureData` | `sig_data` XDR decoding failed |
| 1005 | `InvalidKeyOrSignatureLength` | Key/sig byte lengths don't match any ML-DSA level |

## `VaultError` — Initialization (2001–2011)

| Code | Name | Description |
|------|------|-------------|
| 2001 | `InvalidThreshold` | Ed25519/ML-DSA threshold out of range |
| 2002 | `InvalidTimelock` | Timelock or grace period below minimum |
| 2003 | `InvalidGuardianConfig` | Guardian configuration is invalid |
| 2004 | `TooManySigners` | Exceeds `MAX_SIGNERS` |
| 2005 | `DuplicateSigner` | Duplicate signer ID in initializer |
| 2006 | `SignerNotFound` | Signer ID not registered |
| 2007 | `LockoutPrevented` | Change would brick the vault |
| 2008 | `TooManyInitialPolicies` | Exceeds `MAX_INITIAL_POLICIES` |
| 2009 | `DuplicateInitialAsset` | Same asset listed twice in init |
| 2010 | `TooManyInitialAllowlistEntries` | Exceeds per-asset allowlist max |
| 2011 | `ArithmeticOverflow` | Arithmetic overflow in computation |

## `VaultError` — Authentication (2101–2111)

| Code | Name | Description |
|------|------|-------------|
| 2101 | `EmptySignatures` | No signatures provided |
| 2102 | `DuplicateOrUnsortedSigner` | Signatures not sorted by signer ID |
| 2103 | `UnknownSigner` | Signer not registered in vault |
| 2104 | `RoleMismatch` | Signer role doesn't match signature type |
| 2105 | `InvalidEd25519SigLength` | Ed25519 signature not 64 bytes |
| 2106 | `MlDsaVerificationFailed` | ML-DSA verification returned false |
| 2107 | `MlDsaKindMismatch` | ML-DSA level doesn't match signer's registered kind |
| 2108 | `InsufficientEd25519Threshold` | Not enough Ed25519 signatures |
| 2109 | `InsufficientMlDsaThreshold` | Not enough ML-DSA signatures |
| 2110 | `InsufficientGuardianThreshold` | Not enough guardian signatures |
| 2111 | `MissingMlDsaGuardian` | Recovery requires at least one ML-DSA guardian |

## `VaultError` — Policy Enforcement (2201–2208)

| Code | Name | Description |
|------|------|-------------|
| 2201 | `EmptyAuthContexts` | No auth contexts provided |
| 2202 | `UnauthorizedContext` | Context not authorized for this operation |
| 2203 | `MixedContextTier` | Mixed spending/governance contexts in one call |
| 2204 | `AssetNotConfigured` | No spending policy for this asset |
| 2205 | `DestinationNotAllowlisted` | Transfer destination not in allowlist |
| 2206 | `InvalidTransferAmount` | Transfer amount is zero or negative |
| 2207 | `SpendingLimitExceeded` | Spend exceeds windowed limit |
| 2208 | `InvalidPolicy` | Malformed policy configuration |

## `VaultError` — Governance & Recovery (2301–2307)

| Code | Name | Description |
|------|------|-------------|
| 2301 | `ProposalNotFound` | No proposal with this ID |
| 2302 | `ProposalNotPending` | Proposal already executed/cancelled |
| 2303 | `TimelockNotElapsed` | Timelock period not yet passed |
| 2304 | `ProposalExpired` | Proposal past grace period |
| 2305 | `RecoveryDisabled` | Guardian recovery not enabled |
| 2306 | `RecoveryNotFound` | No recovery with this ID |
| 2307 | `InvalidRecoveryOwners` | Invalid new owners in recovery |

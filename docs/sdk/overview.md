# SDK Overview

The `@latticekeep/sdk` package provides TypeScript bindings for the LatticeKeep contracts, offline ML-DSA key management, Soroban XDR encoding, and two-pass transaction simulation.

**[Full API Reference (TypeDoc)](https://latticekeep.github.io/latticekeep-sdk/)**

## Install

```bash
npm install @latticekeep/sdk
```

Requires Node.js >= 22.18.0.

## Key Generation

```typescript
import { generateMlDsaKeypair, signMlDsa, verifyMlDsa } from "@latticekeep/sdk";

const keypair = generateMlDsaKeypair("ML-DSA-65");
const message = new Uint8Array(32).fill(0x42);
const signature = signMlDsa("ML-DSA-65", keypair.secretKey, message);
const valid = verifyMlDsa("ML-DSA-65", keypair.publicKey, message, signature);
```

## Encrypted Keystore

Keys can be stored encrypted at rest using `encryptKeystore` / `decryptKeystore`:

```typescript
import { encryptKeystore, decryptKeystore } from "@latticekeep/sdk";

const encrypted = await encryptKeystore(keypair, "passphrase");
// JSON-serializable, safe to write to disk

const restored = await decryptKeystore(encrypted, "passphrase");
```

## Hybrid Signing (Protocol 30 V2)

Each signer signs independently (can be offline / air-gapped). Pass `address` for V2 address-bound credentials:

```typescript
import {
  signAuthEntryWithEd25519,
  signAuthEntryWithMlDsa,
  assembleHybridAuthEntry,
} from "@latticekeep/sdk";

const edSig = signAuthEntryWithEd25519({
  keypair, networkPassphrase, nonce, signatureExpirationLedger, invocation,
  address: vaultContractId,
});

const mlSig = signAuthEntryWithMlDsa({
  level: "ML-DSA-65", secretKey, publicKey,
  networkPassphrase, nonce, signatureExpirationLedger, invocation,
  address: vaultContractId,
});

const authEntry = assembleHybridAuthEntry({
  rootInvocation: invocation,
  vaultAddress: vaultContractId,
  nonce,
  signatureExpirationLedger,
  signatures: [edSig, mlSig],
});
```

## Two-Pass Simulation

```typescript
import { simulateHybridTransaction, createRpcServer, SignerKind } from "@latticekeep/sdk";

const result = await simulateHybridTransaction({
  server: createRpcServer(),
  networkPassphrase: "Test SDF Network ; September 2015",
  sourceAccount,
  vaultAddress: "C...",
  operation,
  signerDescriptors: [
    { signerId: edPubKey, kind: SignerKind.Ed25519 },
    { signerId: mldsaKeyHash, kind: SignerKind.MlDsa65 },
  ],
});
```

## Typed Contract Clients

```typescript
import { HybridVaultClient, MlDsaVerifierClient, createRpcServer } from "@latticekeep/sdk";

const vault = new HybridVaultClient({
  contractId: "C...",
  server: createRpcServer(),
  networkPassphrase: "Test SDF Network ; September 2015",
});

const config = await vault.getConfig(sourceAccount);
const signers = await vault.listSigners(sourceAccount);
```

## Wallet Adapters

```typescript
import { KeypairWalletAdapter, FreighterWalletAdapter } from "@latticekeep/sdk";

// Node.js / Testnet scripts
const wallet = KeypairWalletAdapter.fromSecret("S...");

// Browser with Freighter
const freighter = new FreighterWalletAdapter();
```

## Environment Variables

| Variable | Default | Purpose |
|----------|---------|---------|
| `STELLAR_RPC_URL` | `https://soroban-testnet.stellar.org` | Soroban RPC endpoint |
| `STELLAR_NETWORK_PASSPHRASE` | `Test SDF Network ; September 2015` | Network passphrase |
| `STELLAR_FRIENDBOT_URL` | `https://friendbot.stellar.org` | Testnet faucet |
| `LATTICEKEEP_VERIFIER_ID` | — | Deployed mldsa-verifier contract |
| `LATTICEKEEP_VAULT_ID` | — | Deployed hybrid-vault contract |
| `LATTICEKEEP_KEYSTORE_PASSWORD` | — | Keystore passphrase |

See also: [CLI Reference](/sdk/cli)

# CLI Reference

The `latticekeep` CLI provides offline key management and signing.

## Commands

### `keygen`

Generate a keypair and optionally save an encrypted keystore.

```bash
# Ed25519
latticekeep keygen --kind ed25519

# ML-DSA-65 with encrypted keystore
LATTICEKEEP_KEYSTORE_PASSWORD=mypass latticekeep keygen \
  --kind mldsa65 --out key.json --password-env LATTICEKEEP_KEYSTORE_PASSWORD
```

| Flag | Description |
|------|------------|
| `--kind` | Key type: `ed25519`, `mldsa44`, `mldsa65`, `mldsa87` |
| `--out` | Output path for encrypted keystore JSON |
| `--password-env` | Environment variable holding the passphrase |

### `sign-payload`

Sign a 32-byte hex payload offline using an encrypted keystore.

```bash
LATTICEKEEP_KEYSTORE_PASSWORD=mypass latticekeep sign-payload \
  --file key.json \
  --password-env LATTICEKEEP_KEYSTORE_PASSWORD \
  --payload-hex 0000000000000000000000000000000000000000000000000000000000000001
```

| Flag | Description |
|------|------------|
| `--file` | Path to encrypted keystore JSON |
| `--password-env` | Environment variable holding the passphrase |
| `--payload-hex` | 32-byte hex-encoded payload to sign |

### `inspect-key`

Print public key information from a keystore (no secrets printed).

```bash
latticekeep inspect-key --file key.json
```

### `vault-info`

Query vault configuration and signers from Soroban RPC.

```bash
latticekeep vault-info --vault CAMWUTVQ4ITWVUYENETSYDPRXEY3YIMNUW54PGL54WRCXP24LP3HWCHP
```

### `fund-testnet`

Fund a Testnet account via Friendbot.

```bash
latticekeep fund-testnet --account G...
```

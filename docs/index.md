---
layout: home

hero:
  name: LatticeKeep
  text: Hybrid Post-Quantum Smart Accounts
  tagline: Ed25519 + ML-DSA multi-signature vaults on Stellar Protocol 30 (CAP-87)
  actions:
    - theme: brand
      text: Live Dashboard
      link: https://latticekeep-app-gamma.vercel.app
    - theme: alt
      text: Get Started
      link: /guide/getting-started
    - theme: alt
      text: GitHub
      link: https://github.com/LatticeKeep

features:
  - title: Hybrid Authentication
    details: Dual-class Ed25519 + ML-DSA signatures via Soroban's CustomAccountInterface and __check_auth.
  - title: ML-DSA Verification (FIPS 204)
    details: Native Soroban host function verification at ML-DSA-44, ML-DSA-65, and ML-DSA-87 security levels.
  - title: Timelocked Governance
    details: On-chain proposals with configurable timelock and grace periods for vault configuration changes.
  - title: Spending Policies
    details: Per-asset windowed spend limits with allowlist enforcement and real-time usage tracking.
  - title: Two-Pass Simulation
    details: Accurate fee estimation including ML-DSA __check_auth CPU cost, handling Protocol 30 V2 credentials.
  - title: Guardian Recovery
    details: ML-DSA-backed key recovery with owner veto window and lockout prevention.
---

::: warning TESTNET ONLY
LatticeKeep is unaudited and intended for Stellar Testnet use only. Do not use with real funds. The ML-DSA implementation via `@noble/post-quantum` is not constant-time JavaScript.
:::

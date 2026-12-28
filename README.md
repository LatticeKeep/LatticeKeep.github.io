# LatticeKeep Documentation Portal

[![Deploy](https://github.com/LatticeKeep/LatticeKeep.github.io/actions/workflows/deploy-vercel.yml/badge.svg?branch=main)](https://github.com/LatticeKeep/LatticeKeep.github.io/actions/workflows/deploy-vercel.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://github.com/LatticeKeep/LatticeKeep.github.io/blob/main/LICENSE)

Unified VitePress documentation portal for the LatticeKeep project — hybrid post-quantum smart accounts on Stellar Protocol 30 (CAP-87). Includes the SDK TypeDoc API reference at `/api/`.

**[Live Docs](https://latticekeep-docs.vercel.app)** · **[SDK API Reference](https://latticekeep-docs.vercel.app/api/)** · **[Live App](https://latticekeep-app-gamma.vercel.app)** · **[GitHub Org](https://github.com/LatticeKeep)**

---

## Development

```bash
npm install
npm run docs:dev      # Dev server at localhost:5173
npm run docs:build    # Production build → docs/.vitepress/dist/
npm run docs:preview  # Preview built site
```

## Deployment

Deployed to Vercel Hobby via GitHub Actions on push to `main`. See `.github/workflows/deploy-vercel.yml`.

## Maintainer & Contact

- **Maintainer:** [@Mayorjeff](https://github.com/Mayorjeff)
- **Issues & Discussions:** [GitHub Issues](https://github.com/LatticeKeep/LatticeKeep.github.io/issues)
- **Security Reports:** [Private Vulnerability Reporting](https://github.com/LatticeKeep/LatticeKeep.github.io/security/advisories/new)

## License

MIT

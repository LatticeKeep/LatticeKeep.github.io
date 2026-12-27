import { defineConfig } from "vitepress";

export default defineConfig({
  title: "LatticeKeep",
  description:
    "Hybrid post-quantum smart accounts on Stellar Protocol 30 (CAP-87)",
  head: [["meta", { name: "theme-color", content: "#6366f1" }]],
  cleanUrls: true,
  themeConfig: {
    logo: "/logo.svg",
    nav: [
      { text: "Guide", link: "/guide/getting-started" },
      { text: "Contracts", link: "/contracts/overview" },
      { text: "SDK", link: "/sdk/overview" },
      { text: "App", link: "/app/deployment" },
      {
        text: "Links",
        items: [
          {
            text: "Live Dashboard",
            link: "https://latticekeep-app-gamma.vercel.app",
          },
          {
            text: "SDK API Reference",
            link: "https://latticekeep.github.io/latticekeep-sdk/",
          },
          {
            text: "GitHub Org",
            link: "https://github.com/LatticeKeep",
          },
        ],
      },
    ],
    sidebar: [
      {
        text: "Guide",
        items: [
          { text: "Getting Started", link: "/guide/getting-started" },
          { text: "Architecture", link: "/guide/architecture" },
        ],
      },
      {
        text: "Contracts",
        items: [
          { text: "Overview", link: "/contracts/overview" },
          { text: "Error Codes", link: "/contracts/errors" },
        ],
      },
      {
        text: "SDK",
        items: [
          { text: "Overview", link: "/sdk/overview" },
          { text: "CLI Reference", link: "/sdk/cli" },
        ],
      },
      {
        text: "App",
        items: [
          { text: "Deployment", link: "/app/deployment" },
        ],
      },
      {
        text: "Testnet",
        items: [
          { text: "Proof of Concept", link: "/testnet/poc" },
        ],
      },
      {
        text: "Security",
        items: [
          { text: "Security Model", link: "/security/model" },
        ],
      },
    ],
    socialLinks: [
      { icon: "github", link: "https://github.com/LatticeKeep" },
    ],
    search: {
      provider: "local",
    },
    footer: {
      message: "Deployed on Stellar Testnet (Protocol 30)",
      copyright: "MIT License",
    },
  },
});

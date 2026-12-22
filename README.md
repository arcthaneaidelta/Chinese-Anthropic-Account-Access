# AETHER — Enterprise AI Access & Governance Platform (Demonstration)

A frontend-only enterprise SaaS demonstration illustrating centralized AI provider integration governance, API credential lifecycle management, role-based model policies, usage & billing visibility, security controls, and legal authorization/compliance tracking — with **Anthropic Claude** as the primary showcased integration pathway.

> **Demonstration Notice:** This repository is a frontend-only demonstration using seeded fictional data for *Meridian Research Group* (`ORG-DEMO-2048`). It does **not** own, provision, transfer, verify, or authorize an actual Anthropic account. No live API keys or payment instruments are stored or transmitted.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 6** + **Tailwind CSS v4**
- **React Router v7** (SPA routing with Netlify fallback)
- **Lucide Icons** + lightweight custom SVG interactive charts

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploying to Netlify

This project is pre-configured for zero-config Netlify deployment:

- `netlify.toml` sets `command = "npm run build"`, `publish = "dist"`, `NODE_VERSION = "22"`, SPA history fallback (`/* -> /index.html 200`), and CDN caching/security headers.
- `public/_redirects` includes the standard SPA rewrite rule copied directly into `dist/`.

Connect this repository in Netlify (**Add new site → Import an existing project**), leave the detected settings from `netlify.toml`, and deploy.

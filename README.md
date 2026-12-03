# Ultimate Hacker Jerry

GitHub Pages deployment for GreyHat Security's UK cybersecurity, digital forensics and lawful tracing consultancy.

## Live website

https://ultimatehackerjerry.xyz/

## Custom domain

The website is published at https://ultimatehackerjerry.xyz/ through GitHub Pages. The build writes a `CNAME` file into the deployment artifact and uses root-relative paths for the custom domain.

## Deployment

This repository builds a static website with GitHub Actions. Every push to `main` runs `scripts/build-pages.mjs`, generates the public pages into `dist/`, and deploys that folder to GitHub Pages.

To publish manually, open **Actions → Deploy GitHub Pages → Run workflow**.

The static build includes the homepage, service and information pages, five searchable knowledge libraries, 50 editorial articles, shared styling and responsive navigation. It uses the `public/assets/` design assets and generates more than 2,500 HTML routes.

## Important static-site limitations

GitHub Pages serves static files; it does not run Netlify Server, Netlify Database, server-side APIs, or AI Gateway. The GitHub Pages version therefore removes the server-dependent chat and live-chat widgets. The contact page provides direct email and WhatsApp links instead of a server-backed enquiry form. Blog and guide content is read-only; visitor submissions and moderation require a separate backend.

No CAPTCHA is used.

## Local build

Requires Node.js 24. From the repository root, run:

```sh
node scripts/build-pages.mjs
```

The generated website is written to `dist/`.
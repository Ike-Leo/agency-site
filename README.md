# Inspire Creative Systems — Agency Website

Single-page marketing site for **Inspire Creative Systems** (`inspirecreativesystems.com`), built with Vite, React 18, TypeScript, Tailwind CSS v3, and Framer Motion.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

Outputs static production files to `dist/` (including `dist/index.html`). Preview locally with:

```bash
npm run preview
```

## Environment Variables

Copy `.env.example` to `.env` if you want the Free Audit lead form to POST JSON to an external webhook or API:

```bash
VITE_LEAD_ENDPOINT=https://your-webhook-endpoint.example/leads
```

When `VITE_LEAD_ENDPOINT` is unset, form submissions log the JSON payload to `console.info` and display the confirmation state locally.

## Docker (VPS / Nginx Deployment)

Multi-stage Docker image (`node:22-alpine` → `nginx:1.27-alpine`) with SPA fallback, gzip compression, and immutable asset caching:

```bash
docker build -t inspire-creative-systems \
  --build-arg VITE_LEAD_ENDPOINT="" .

docker run -d --name inspire-site -p 8080:80 inspire-creative-systems
```

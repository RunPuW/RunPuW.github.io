# Runpu Wang Portfolio

Premium React portfolio for `Runpu Wang`, focused on AI systems, software engineering, and Docker-ready deployment.

## Stack

- React 19
- Vite
- React Router
- Framer Motion
- Docker + Nginx

## Local Development

```bash
npm install
npm run dev
```

Open the development server shown in the terminal, usually `http://localhost:5173`.

## Production Build

```bash
npm run build
```

The generated static files are written to `dist/`.

## Docker Deployment

```bash
docker compose up --build -d
```

Then open:

```text
http://localhost:8080
```

For a remote Linux server without a domain name, see `SERVER_DEPLOY.md`.
For GitHub Pages deployment, see `GITHUB_PAGES.md`.

## Notes

- The site is implemented as a React SPA, so Nginx is configured with `try_files` fallback for routed pages.
- If local Node shows a Vite engine warning, Docker deployment remains the recommended production path.

# GitHub Pages Deployment Guide

This project is a Vite + React site, so GitHub Pages should deploy the built `dist` output through GitHub Actions.

The easiest setup is still to use a repository named:

```text
RunPuW.github.io
```

That gives the clean URL:

```text
https://runpuw.github.io
```

## Why the branch method shows a blank page

If GitHub Pages publishes the repository root directly, it serves the source files as static files.
This project needs a Vite build step first, so the correct deployment method is:

```text
Source = GitHub Actions
```

## Recommended setup

1. Create or use the repository `RunPuW.github.io`
2. Upload or push the full project files
3. Make sure `.github/workflows/deploy.yml` is included
4. Open `Settings`
5. Open `Pages`
6. Under `Build and deployment`, set:
   - `Source`: `GitHub Actions`
7. Save if needed
8. Push to `main`

GitHub will automatically:

- install dependencies
- run `npm run build`
- publish the `dist` folder

## Push from your local machine

```bash
cd F:\web
git init
git branch -M main
git remote add origin https://github.com/RunPuW/RunPuW.github.io.git
git add .
git commit -m "Deploy portfolio site"
git push -u origin main
```

## After pushing

1. Open the repository
2. Click `Actions`
3. Wait for `Deploy to GitHub Pages` to finish successfully
4. Open `Settings` -> `Pages`
5. Confirm `Source` is `GitHub Actions`
6. Open:

```text
https://runpuw.github.io
```

## Why this project works on GitHub Pages

- The app automatically uses `HashRouter` on `github.io` hosts, which prevents route refresh problems on static hosting.
- On your own server, it still uses `BrowserRouter` with Nginx SPA fallback.

## Final submission suggestion

If your teacher allows both links, you can keep:

- Server version: `http://134.175.176.127:8080`
- GitHub Pages version: `https://runpuw.github.io`

For the Word submission, the safer academic choice is usually the GitHub Pages URL because it matches the assignment platform requirement exactly.

# Fauzan Alfi

Personal blog-first site built with [Chronicle](https://github.com/vanvanhasnophi/chronicle) and deployed to GitHub Pages.

## Commands

```bash
npm install
npm run dev        # Astro → http://localhost:4321
npm run dev:cms    # Chronicle CMS → http://localhost:5173
npm run build      # static site → dist/
npm run preview
```

## Content

| Path | Purpose |
|---|---|
| `data/site.yml` | Site name, homepage mode, appearance, footer |
| `data/profile.yml` | Author profile |
| `data/posts/` | Blog posts and research write-ups |
| `data/pages/` | About, Now, Work, CV |
| `data/plugins/` | Search, collections, and other plugins |

## Deploy

GitHub Actions workflow in `.github/workflows/deploy.yml` builds with Chronicle and publishes `dist/` to GitHub Pages.

After the first green run on `main`, set **Settings → Pages → Source** to **GitHub Actions**.

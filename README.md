# Fauzan Alfi (Astro + GitHub Pages)

Personal **blog-first** site for writing on BIM, XR, and spatial workflows. Research, teaching, and CV live under Work / About.

## Stack

- [Astro](https://astro.build) static site
- Content Collections for posts and projects
- Decap CMS at `/admin/`
- GitHub Actions → GitHub Pages

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:4321`.

Build:

```bash
npm run build
npm run preview
```

## Content

| Path | Purpose |
|---|---|
| `src/content/posts/` | Blog posts |
| `src/content/projects/` | Research / work case studies |
| `src/data/` | Site settings, about, CV, publications, teaching |
| `public/uploads/` | Images and media |

## CMS

Open `/admin/` after deploy (or with Decap local backend).

OAuth proxy is configured in `public/admin/config.yml` (`backend.base_url`).

## Deploy

Workflow: [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)

After the first green run on `main`, set the repository Pages source to **GitHub Actions**:

GitHub → Settings → Pages → Build and deployment → Source: GitHub Actions

A scheduled workflow (`.github/workflows/scheduled-publish.yml`) retriggers the deploy hourly so dated posts can publish without a manual push.

## Routes

- `/` — home feed
- `/blog/` — archive
- `/posts/:slug/` — post
- `/work/` — projects, publications, teaching
- `/work/:slug/` — project detail
- `/about/`, `/now/`, `/cv/`, `/search/`

Legacy `/research/*`, `/categories/`, `/tags/`, and `/professional-projects/` redirect into the new IA.

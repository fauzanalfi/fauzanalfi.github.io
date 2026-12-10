# Fauzan Alfi

Personal blog-first site using the [Chronicle](https://github.com/vanvanhasnophi/chronicle) Astro theme, deployed to GitHub Pages.

## Site notes

- Content lives in `data/` (posts, pages, profile, plugins).
- Local CMS: `npm run dev:cms`
- Production build: `npm run build` → `dist/`
- After first deploy on `main`, set **Settings → Pages → Source** to **GitHub Actions**.

## Custom domain

Live site: **https://fauzan.ai.id**

1. At the registrar, add a **CNAME**: host `fauzan` → `fauzanalfi.github.io` (under `ai.id`).
2. In [Pages settings](https://github.com/fauzanalfi/fauzanalfi.github.io/settings/pages), set Custom domain to `fauzan.ai.id`, wait for DNS check, then enable **Enforce HTTPS**.
3. Each deploy writes `fauzan.ai.id` into `dist/CNAME` so the domain sticks on every Actions publish.

## Comments (Waline)

Interactive comments on every post via Waline, with a multi-layer anti-spam stack:

- Cloudflare Turnstile on the form
- Akismet on the server
- Manual audit (`COMMENT_AUDIT=true`) before comments go public
- IP rate limit (`IPQPS`)
- `SECURE_DOMAINS` origin lock

Server code lives in [`services/waline/`](services/waline/) — deploy that folder to Vercel (Root Directory = `services/waline`), then set `walineServerUrl` and `turnstileSiteKey` in [`data/plugins/comments/config.yml`](data/plugins/comments/config.yml). Neon Postgres project `chronicle-waline` is already provisioned for storage. Details: [`services/waline/README.md`](services/waline/README.md).

## Commands

Every script in the root `package.json`, in one place — `npm run` lists the names, this table says what they do. (The demo post *Getting Started* carries only the handful you type daily; this is the reference.)

**Setup and development**

| Command | What it does |
|:--|:--|
| `npm run init` | Install every workspace package (one-time setup) |
| `npm run dev` | Alias of `dev:astro` — the blog template with live reload |
| `npm run dev:cms` | CMS in the browser → http://localhost:5173 |
| `npm run dev:astro` | Blog template with live reload → http://localhost:4321 |
| `npm run stop` | Free the dev ports (5173 / 4321) |
| `npm run typecheck` | Type-check manager / gen / shared |

**Build, preview and demo content**

| Command | What it does |
|:--|:--|
| `npm run build` | Alias of `build:astro` — SSG build → `dist/` |
| `npm run build:astro` | SSG build → `dist/` — the deployable site |
| `npm run preview` | Serve the built `dist/` locally |
| `npm run demo:fetch` | Pull the demo content into the git-ignored `demo/` |
| `npm run dev:demo` | Dev server rendering `demo/` content |
| `npm run build:demo` | Build local `demo/` content → `dist-demo/` (run `demo:fetch` first; this command never pulls) |
| `npm run preview:demo` | Serve `dist-demo/` |
| `npm run demo:commit` | Commit `demo/` changes onto the `demo` branch (`--push` to publish) |

**Maintenance and upstream**

| Command | What it does |
|:--|:--|
| `npm run update` | Merge upstream framework changes, keeping `data/` and `.chronicle/` |
| `npm run update:force-latest` | Same as `npm run update`, but tracks the upstream branch head instead of the latest release tag (development builds) |
| `npm run update -- --check` | Probe upstream only: shows the reachable tags/branches and exits without fetching or merging |
| `npm run entities:json` | Regenerate `packages/shared/entities/entities.json` from the entity registry and the contract schemas |
| `npm run reset:site` | Reset settings YAML to schema defaults |
| `npm run reset:cms` | Reset `.chronicle/` CMS state |
| `npm run reset:data` | Delete content: posts, comments, media. Pages and settings stay. |
| `npm run init:clean` | `reset:site` + `reset:cms` + `reset:data` |
| `npm run migrate -- <data.tar.gz>` | Import a pre-Aurora `data/` archive (backs up to `data.bak/`) |
| `npm run migrate:v4 -- --dry-run` | Upgrade `data/` to content model 1: pin the marker and move `__about__` → `pages/about` (dry run; a real run backs the data up first) |
| `npm run migrate:plugins` | Move legacy plugin config files into `data/plugins/<id>/` (backs up first) |
| `npm run translation:hash -- <id> [locale]` | Set/refresh a translation's `sourceHash` from the current source body (default `zh-CN`; `--dataDir demo` for demo content) |
| `npm run assets` | Regenerate brand assets (social card, favicon set, manifest) |
| `npm run release` | Version bump + changelog + tag (maintainers only) |

**Checks**

| Command | What it does |
|:--|:--|
| `npm test` | Post indexer unit tests |
| `npm run check:astro` | Astro type-check (`.astro` files + content collections); also runs in CI |
| `npm run test:cms` | Browser-mode CMS end-to-end (needs Chrome) |
| `npm run check:base -- --dir dist --base /repo/` | Every absolute link carries the base path |
| `npm run check:encoding` | Detect mojibake / broken encoding in sources and content |
| `npm run check:markdown` | SSG vs CMS markdown renderer parity (43-case corpus) |
| `npm run check:export` | Export packaging (ZIP layout, renaming, CRC) + print sanitisation |
| `npm run check:commands` | Fail when a `package.json` script is missing from this table |
| `npm run verify:isolation` | Collections disabled → no page/layout/index/CSS residue |
| `npm run verify:isolation:all` | Every optional plugin disabled → no residue |

**Content tools**

| Command | What it does |
|:--|:--|
| `npm run ai:summaries` | Generate AI summaries for posts (needs `ai-enhance` enabled) |
| `npm run shots` | Regenerate `demo-desktop.png` / `demo-mobile.png` |

## More

See the [Chronicle documentation](https://github.com/vanvanhasnophi/chronicle) for the full content model, plugins, and update workflow.

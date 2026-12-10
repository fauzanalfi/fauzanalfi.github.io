# Step-by-step: Waline comments for fauzan.ai.id

Interactive comments need three pieces: a **Vercel** Waline API, **Neon** Postgres (already created as `chronicle-waline`), and the blog config in `data/plugins/comments/config.yml`.

## Checklist

1. [ ] Deploy `services/waline` to Vercel  
2. [ ] Add environment variables  
3. [ ] Create Cloudflare Turnstile widget  
4. [ ] Redeploy and copy the Waline URL  
5. [ ] Set `walineServerUrl` + `turnstileSiteKey` in the blog  
6. [ ] Register the Waline admin. Public registration is closed by the server.  
7. [ ] Test a comment and approve it in `/ui`

---

## 1. Deploy to Vercel

1. Open [vercel.com/new](https://vercel.com/new) and import `fauzanalfi/fauzanalfi.github.io` (GitHub login).
2. **Root Directory** → Edit → `services/waline`.
3. Framework: Other. Leave build/output empty.
4. Do **not** rely on the first deploy until env vars (step 2) are set — either add them first, or Redeploy after.

## 2. Environment variables

In the Vercel project: **Settings → Environment Variables** (Production).

### Database (Neon project `chronicle-waline`)

Copy from [Neon Console](https://console.neon.tech) → project `chronicle-waline` → Connection details:

| Name | Value |
| --- | --- |
| `PG_DB` | `neondb` |
| `PG_USER` | `neondb_owner` |
| `PG_PASSWORD` | *(from Neon)* |
| `PG_HOST` | `*-pooler.*.neon.tech` *(from Neon)* |
| `PG_PORT` | `5432` |
| `PG_SSL` | `true` |

Tables `wl_comment`, `wl_counter`, and `wl_users` are already created.

### Site & auth

| Name | Example |
| --- | --- |
| `JWT_TOKEN` | long random hex (`openssl rand -hex 32`) |
| `SITE_NAME` | `Fauzan Alfi` |
| `SITE_URL` | `https://fauzan.ai.id` |
| `SECURE_DOMAINS` | `fauzan.ai.id,fauzanalfi.github.io,<your-vercel-host>` (no `https://`) |
| `AUTHOR_EMAIL` | `fauzan.alfi@gmail.com` |

### Anti-spam

| Name | Value | Role |
| --- | --- | --- |
| `COMMENT_AUDIT` | `true` | New comments stay pending until you approve |
| `IPQPS` | `60` | One comment per IP per 60 seconds |
| `AKISMET_KEY` | `70542d86693e` or your own | Spam classifier |
| `TURNSTILE_KEY` | Cloudflare **site** key | Must match the blog |
| `TURNSTILE_SECRET` | Cloudflare **secret** key | Server only — never in git |

After you know the Vercel hostname (e.g. `fauzan-waline.vercel.app`), put it in `SECURE_DOMAINS` and Redeploy.

## 3. Cloudflare Turnstile

1. Open [Turnstile](https://dash.cloudflare.com/?to=/:account/turnstile) → Add widget.
2. Domains: `fauzan.ai.id`, `fauzanalfi.github.io`, and your Waline Vercel host.
3. Mode: **Managed**.
4. Copy **Site Key** (public) and **Secret Key** (Vercel only).
5. Set Vercel `TURNSTILE_KEY` / `TURNSTILE_SECRET`, then Redeploy.

## 4. Note the server URL

After a successful deployment, open the deployment URL. Admin UI:

`https://<waline-host>/ui`

Optional custom domain: Vercel → Domains → `comments.fauzan.ai.id` (CNAME to `cname.vercel-dns.com`).

## 5. Wire the blog

Edit `data/plugins/comments/config.yml`:

```yaml
enabled: true
comments:
  comments: true
  backend: waline
  walineServerUrl: "https://<waline-host>"
  turnstileSiteKey: "<turnstile-site-key>"
  attitude: true
  showGeoAddress: true
  imageUploadEnabled: false
```

Commit and push (PR #15 branch or `main` after merge). GitHub Pages must redeploy so the form appears on posts.

Until both fields are set, posts show “Comment submission is not configured.”

## 6. Admin account

1. Visit `https://<waline-host>/ui/register`.
2. Register with `AUTHOR_EMAIL` (`fauzan.alfi@gmail.com`) — first user becomes admin.
3. In `/ui`, moderate pending comments.
4. Public registration is closed by the Waline server: `POST /api/user` and social sign-up return 403, and `/ui/register` redirects to login. The existing admin account can still sign in.

## 7. Smoke test

1. Open any post on the live site.
2. Complete Turnstile → submit a test comment.
3. In `/ui`, confirm it is pending → Approve.
4. Refresh the post — comment should appear.
5. Submit without completing Turnstile — must fail.

## Troubleshooting

| Symptom | Likely fix |
| --- | --- |
| Form says not configured | Empty `walineServerUrl` in config.yml |
| Turnstile missing / submit blocked | Site key mismatch or domain not on the widget |
| CORS / forbidden domain | Add host to `SECURE_DOMAINS`, Redeploy |
| DB errors on Vercel | Check `PG_*` and that SSL is `true` |
| Comment never public | `COMMENT_AUDIT=true` — approve in `/ui` |
| New account still created | Redeploy the Waline Vercel project after this server change |

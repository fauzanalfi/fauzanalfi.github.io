# Waline comment server

Headless Waline API for the Chronicle blog. Deploy **this folder** to Vercel (Root Directory = `services/waline`).

## One-time setup

1. Import this GitHub repo into [Vercel](https://vercel.com/new). Set **Root Directory** to `services/waline`.
2. Add environment variables from `.env.example` (Neon Postgres is already provisioned as project `chronicle-waline`; grab `PG_*` from the Neon console or the agent artifact).
3. Create a [Cloudflare Turnstile](https://dash.cloudflare.com/?to=/:account/turnstile) widget for `fauzan.ai.id` and your `*.vercel.app` host. Put the **site key** in the blog `data/plugins/comments/config.yml` (`turnstileSiteKey`) and both keys in Vercel (`TURNSTILE_KEY` / `TURNSTILE_SECRET`).
4. Deploy. Copy the deployment URL (or attach `comments.fauzan.ai.id`).
5. Set that URL as `walineServerUrl` in `data/plugins/comments/config.yml`, commit, and redeploy Pages.
6. Open `https://<waline-host>/ui/register` with `AUTHOR_EMAIL` to create the admin. Public registration and social sign-up are rejected by the server after that, so outside visitors cannot create accounts.

## Anti-spam defaults

| Control | Env / setting | Effect |
| --- | --- | --- |
| Cloudflare Turnstile | `TURNSTILE_*` + blog `turnstileSiteKey` | Blocks automated form posts |
| Akismet | `AKISMET_KEY` (or Waline default) | Spam classification |
| Manual audit | `COMMENT_AUDIT=true` | New comments stay pending until you approve |
| Rate limit | `IPQPS=60` | One post per IP per 60s |
| Origin lock | `SECURE_DOMAINS` | Rejects posts from unknown hosts |
| Closed registration | server middleware | Rejects new email accounts and social sign-up |

Admin moderation: `https://<waline-host>/ui`

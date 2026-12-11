# Deployment

## Topology

| Piece | Where | Notes |
|---|---|---|
| App (static pages + 6 API routes) | Vercel project `llmlocalais-projects/palantirtutor`, from GitHub `llmlocalai/palantirtutor` `main` | Every page is prerendered; API routes are only the tutor, auth and progress sync |
| Audio / video | Cloudflare R2 bucket `palantirtutor-media` (public dev URL https://pub-7e4bd44fa3914eab9fea62580a2f846c.r2.dev), set in `NEXT_PUBLIC_MEDIA_BASE` | Never commit media. Without the env var the app looks for `/audio/...` locally |
| Doc screenshots | R2 `shots/` (copied locally to git-ignored `public/shots/` by `npm run shots`) | Upload with `publish_media.py --shots --skip-existing` |
| Progress sync | Neon Postgres (optional) | Tables `pt_learner_state`, `pt_learner_event`, created on first use |

## Environment variables (all optional)

| Var | Enables |
|---|---|
| `ANTHROPIC_API_KEY` | AI tutor answers (otherwise offline retrieval answers) |
| `TUTOR_MODEL` | Override the tutor model |
| `NEXT_PUBLIC_MEDIA_BASE` | Where MP3/MP4 (and optionally shots) are served from, e.g. `https://media.example.com` |
| `DATABASE_URL` | Neon connection string for cross-device progress |
| `GITHUB_ID`, `GITHUB_SECRET`, `AUTH_SECRET` | GitHub sign-in (needed for sync) |
| `AUTH_ALLOWED_LOGINS` | Comma-separated GitHub logins allowed to sign in (keep it internal) |

## Audio pipeline

```powershell
pip install edge-tts
python scripts/build_audio.py            # renders public/audio/<lesson>.<en|zh>.mp3 and content/audio-cues.json
npx wrangler login
python scripts/publish_media.py --skip-existing
```

Commit the updated `content/audio-cues.json` (it drives transcript sync), not the MP3s.

## Release checklist

1. `npm run validate` and `npm run typecheck` pass (`validate` also runs before every `next build`).
2. `npm run shots` after adding screenshots to content.
3. Push to `main`; Vercel builds and deploys.

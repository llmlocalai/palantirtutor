// Large media (audio, video, big screenshots) is served from Cloudflare R2 when NEXT_PUBLIC_MEDIA_BASE is set
// (for example https://media.example.com), and from /public otherwise (local development).
export const MEDIA_BASE = (process.env.NEXT_PUBLIC_MEDIA_BASE || '').replace(/\/$/, '');
export const media = (p: string) => `${MEDIA_BASE}${p.startsWith('/') ? p : `/${p}`}`;
// Documentation screenshots referenced by content (path under references/screenshots/docs/), copied to public/shots/ by scripts/copy_shots.mjs.
export const shot = (src: string) => media(`/shots/${src}`);

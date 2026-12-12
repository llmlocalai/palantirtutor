import { NextResponse } from 'next/server';
import { sql, ensureSchema, validId, dbConfigured } from '@/lib/db';
import { resolveSyncId } from '@/lib/auth';

export const dynamic = 'force-dynamic';
type Ev = { id: string; at: number; type: string; ref?: string; payload?: unknown };
const okEv = (e: Ev) => typeof e?.id === 'string' && e.id.length <= 64 && typeof e.at === 'number' && typeof e.type === 'string' && e.type.length <= 32;

// Store the browser's append-only event queue (sections read, checks, card reviews). Duplicates are ignored.
export async function POST(req: Request) {
  if (!dbConfigured()) return NextResponse.json({ error: 'sync not configured' }, { status: 503 });
  const id = await resolveSyncId(req);
  if (!validId(id)) return NextResponse.json({ error: 'bad id' }, { status: 400 });
  const body = await req.json().catch(() => null) as { events?: Ev[] } | null;
  const events = (Array.isArray(body?.events) ? body.events : []).filter(okEv).slice(0, 400);
  if (!events.length) return NextResponse.json({ ok: true, stored: 0 });
  await ensureSchema();
  const q = sql();
  for (const e of events) {
    await q`INSERT INTO pt_learner_event (id, sync_id, at, type, ref, payload)
      VALUES (${e.id}, ${id}, ${e.at}, ${e.type}, ${e.ref ?? null}, ${JSON.stringify(e.payload ?? null)}::jsonb)
      ON CONFLICT (id) DO NOTHING`;
  }
  return NextResponse.json({ ok: true, stored: events.length });
}

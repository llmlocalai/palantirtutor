// Server-only Postgres access (Neon serverless driver). Tables are created on first use.
// Tables are prefixed pt_ so they can share a Neon database with the other tutors (dbg_, ccdvp, aip).
import { neon } from '@neondatabase/serverless';

let ready: Promise<void> | null = null;
export function sql() {
  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!url) throw new Error('DATABASE_URL is not set');
  return neon(url);
}
export function ensureSchema() {
  if (!ready) {
    const q = sql();
    ready = (async () => {
      await q`CREATE TABLE IF NOT EXISTS pt_learner_state (
        sync_id text PRIMARY KEY,
        state jsonb NOT NULL,
        updated_at bigint NOT NULL,
        created_at timestamptz NOT NULL DEFAULT now()
      )`;
      await q`CREATE TABLE IF NOT EXISTS pt_learner_event (
        id text PRIMARY KEY,
        sync_id text NOT NULL,
        at bigint NOT NULL,
        type text NOT NULL,
        ref text,
        payload jsonb,
        received_at timestamptz NOT NULL DEFAULT now()
      )`;
      await q`CREATE INDEX IF NOT EXISTS pt_learner_event_sync_at ON pt_learner_event (sync_id, at)`;
    })().catch((e) => { ready = null; throw e; });
  }
  return ready;
}
// A sync id is a random UUID the browser generates. It is the capability: keep it private.
export const validId = (s: string | null): s is string => !!s && /^[0-9a-f-]{36}$/i.test(s);
export const dbConfigured = () => !!(process.env.DATABASE_URL || process.env.POSTGRES_URL);

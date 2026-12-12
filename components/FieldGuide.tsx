'use client';
// Printable cheat cards: tables, numbered steps and lists from content/fieldguide.json.
import type { FieldCard } from '@/lib/types';
import { T } from '@/lib/i18n';

function Card({ c }: { c: FieldCard }) {
  return (
    <section id={c.id} className="card fg-card">
      <h3 style={{ marginTop: 0 }}><T v={c.title} /></h3>
      <p className="small muted"><T v={c.intro} /></p>
      {c.kind === 'table' ? (
        <table>
          {c.head && <thead><tr><th><T v={c.head[0]} /></th><th><T v={c.head[1]} /></th></tr></thead>}
          <tbody>{c.rows.map((r, k) => <tr key={k}><td><b><T v={r.a} /></b></td><td><T v={r.b} /></td></tr>)}</tbody>
        </table>
      ) : (
        (() => {
          const items = c.rows.map((r, k) => <li key={k}><b><T v={r.a} /></b>{(r.b.en || r.b.zh) && <> · <span className="small"><T v={r.b} /></span></>}</li>);
          return c.kind === 'steps' ? <ol>{items}</ol> : <ul>{items}</ul>;
        })()
      )}
    </section>
  );
}

export default function FieldGuide({ cards }: { cards: FieldCard[] }) {
  if (!cards.length) return <p className="muted"><T v={{ en: 'The field guide is being written.', zh: '实战手册正在编写中。' }} /></p>;
  return (
    <div className="col" style={{ gap: 14 }}>
      <div className="row no-print" style={{ gap: 6 }}>
        {cards.map((c) => <a key={c.id} href={`#${c.id}`} className="chip"><T v={c.title} /></a>)}
        <button className="btn sm" onClick={() => window.print()}>🖨️ <T v={{ en: 'Print', zh: '打印' }} /></button>
      </div>
      <div className="fg-grid">{cards.map((c) => <Card key={c.id} c={c} />)}</div>
    </div>
  );
}

'use client';
// One-page reference: apps grouped by build-stack layer, each with its memory hook and tagline.
import Link from 'next/link';
import type { AppMeta, Layer } from '@/lib/types';
import { LAYERS } from '@/lib/layers';
import { T } from '@/lib/i18n';

// Apps not yet migrated to chapter v2 have no layer: place them by category.
const BY_CATEGORY: Record<string, Layer> = { platform: 'foundation', data: 'transform', model: 'models', ontology: 'ontology', devtools: 'devtools', apps: 'apps', analytics: 'analytics', aip: 'ai', delivery: 'ship', security: 'govern', admin: 'ship' };
const layerFor = (a: AppMeta): Layer => a.layer ?? (a.id === 'data-connection' ? 'connect' : BY_CATEGORY[a.category] ?? 'foundation');

export default function CheatSheet({ apps }: { apps: AppMeta[] }) {
  return (
    <div className="col" style={{ gap: 14 }}>
      <div className="row no-print" style={{ gap: 6 }}>
        {LAYERS.map((l) => <a key={l.id} href={`#${l.id}`} className="chip">{l.icon} <T v={l.name} /></a>)}
        <button className="btn sm" onClick={() => window.print()}>🖨️ <T v={{ en: 'Print', zh: '打印' }} /></button>
      </div>
      {LAYERS.map((l, i) => {
        const list = apps.filter((a) => layerFor(a) === l.id);
        if (!list.length) return null;
        return (
          <section key={l.id} id={l.id} className="card cs-layer">
            <div className="eyebrow">{i + 1} · {l.icon} <T v={l.name} /></div>
            <p className="small muted" style={{ margin: '2px 0 8px' }}><T v={l.job} /></p>
            {list.map((a) => (
              <Link key={a.id} href={`/apps/${a.id}/`} className="cs-row">
                <span className="cs-name" style={{ display: 'flex', gap: 8, alignItems: 'center' }}>{a.icon ? <img src={a.icon} alt="" className="app-icon sm" /> : <span style={{ width: 36, flex: 'none' }} />}{a.name}{a.status === 'legacy' && <span className="chip warn tiny" style={{ marginLeft: 6 }}>legacy</span>}</span>
                <span>
                  {a.hook && <span className="cs-hook"><T v={a.hook} /></span>}
                  <span className="small muted" style={{ display: 'block' }}><T v={a.tagline} /></span>
                </span>
              </Link>
            ))}
          </section>
        );
      })}
    </div>
  );
}

'use client';
// Progress, quest view: mastery per act, Playbook chapters, labs, on-call record and the missed-check queue.
import Link from 'next/link';
import type { Act, LessonMeta, QuestIndex } from '@/lib/types';
import { actMastery, band, labDone, unitMastery } from '@/lib/mastery';
import { useGame } from '@/lib/store';
import { useHydrated } from '@/lib/useHydrated';
import { T } from '@/lib/i18n';
import { Bar, BandChip, useProgress } from './questUi';

export default function ProgressQuest({ acts, ix, playbook }: { acts: Act[]; ix: QuestIndex; playbook: LessonMeta[] }) {
  const h = useHydrated();
  const p = useProgress();
  const misses = useGame((s) => s.misses);
  const missCount = h ? Object.keys(misses ?? {}).length : 0;
  const allLabs = acts.flatMap((a) => a.labs);
  const labsDone = allLabs.filter((l) => labDone(p, l.id, l.accept.length)).length;
  const incidents = Object.values(ix.games).flat();
  const solved = incidents.filter((id) => p.games[id]?.solved).length;
  return (
    <>
      <div className="card">
        <h3>🗺️ <T v={{ en: 'The SME quest, act by act', zh: '专家之路：逐个篇章' }} /></h3>
        <div className="row wrap" style={{ gap: 8, marginBottom: 12 }}>
          <span className="chip">🧪 <T v={{ en: `Labs ${labsDone}/${allLabs.length}`, zh: `实验 ${labsDone}/${allLabs.length}` }} /></span>
          <Link className="chip" href="/oncall/">🚨 <T v={{ en: `Incidents solved ${solved}/${incidents.length}`, zh: `已解决事件 ${solved}/${incidents.length}` }} /></Link>
          <Link className={`chip ${missCount ? 'warn' : ''}`} href="/review/">🔁 <T v={{ en: `Missed checks to retry: ${missCount}`, zh: `待重做的错题：${missCount}` }} /></Link>
        </div>
        <div className="col" style={{ gap: 8 }}>
          {acts.map((a) => {
            const m = actMastery(p, a, ix);
            const ld = a.labs.filter((l) => labDone(p, l.id, l.accept.length)).length;
            return (
              <Link key={a.id} href={`/quest/${a.id}/`} className="prog-row">
                <span className="prog-label small">{a.n}. <T v={a.name} /></span>
                <span className="prog-bar"><Bar v={m.total} /></span>
                <span className="prog-meta tiny dim">{Math.round(m.total * 100)}% · <T v={{ en: `labs ${ld}/${a.labs.length}`, zh: `实验 ${ld}/${a.labs.length}` }} /></span>
                <BandChip b={band(m)} />
              </Link>
            );
          })}
        </div>
      </div>
      <div className="card">
        <h3>🏗️ <T v={{ en: "Builder's Playbook chapters", zh: '构建者手册章节' }} /></h3>
        <div className="col" style={{ gap: 8 }}>
          {playbook.map((c) => {
            const u = ix.units[c.id];
            const m = u ? unitMastery(p, u) : null;
            const r = h ? p.lessons[c.id]?.read.length ?? 0 : 0;
            return (
              <Link key={c.id} href={`/playbook/${c.id}/`} className="prog-row">
                <span className="prog-label small">{c.order}. <T v={c.title} /></span>
                <span className="prog-bar"><Bar v={m ? m.total : c.sections ? r / c.sections : 0} /></span>
                <span className="prog-meta tiny dim"><T v={{ en: `read ${r}/${c.sections}`, zh: `已读 ${r}/${c.sections}` }} /></span>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}

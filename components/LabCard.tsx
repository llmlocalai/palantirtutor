'use client';
// A hands-on lab: brief, steps, acceptance checklist and an evidence note, all persisted.
import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { Lab } from '@/lib/types';
import { useGame } from '@/lib/store';
import { useHydrated } from '@/lib/useHydrated';
import { T, pick, useLang } from '@/lib/i18n';

export default function LabCard({ lab, names }: { lab: Lab; names: Record<string, string> }) {
  const lang = useLang();
  const h = useHydrated();
  const prog = useGame((s) => s.labs?.[lab.id]);
  const setLab = useGame((s) => s.setLab);
  const addXp = useGame((s) => s.addXp);
  const done = h ? prog?.done ?? [] : [];
  const evidence = h ? prog?.evidence ?? '' : '';
  const complete = done.length >= lab.accept.length && evidence.trim().length > 0;
  // Controlled draft that follows the stored note (it may arrive later from sync) unless the learner is editing it.
  const [draft, setDraft] = useState(evidence);
  const [editing, setEditing] = useState(false);
  useEffect(() => { if (!editing) setDraft(evidence); }, [evidence, editing]);
  const toggle = (i: number) => {
    const next = done.includes(i) ? done.filter((x) => x !== i) : [...done, i];
    const nowComplete = next.length >= lab.accept.length && evidence.trim().length > 0;
    setLab(lab.id, { done: next, at: nowComplete ? Date.now() : prog?.at });
    if (nowComplete && !prog?.at) addXp(60, 'Lab complete · 实验完成');
  };
  const saveEvidence = (v: string) => {
    if (v === evidence) return;
    const nowComplete = done.length >= lab.accept.length && v.trim().length > 0;
    setLab(lab.id, { evidence: v, at: nowComplete ? prog?.at ?? Date.now() : prog?.at });
    if (nowComplete && !prog?.at) addXp(60, 'Lab complete · 实验完成');
  };
  return (
    <section id={lab.id} className={`card lab ${complete ? 'lab-done' : ''}`}>
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <h3 style={{ margin: 0 }}>🛠️ <T v={lab.title} /></h3>
        <span className="chip">⏱ {lab.minutes} min{complete && <> · ✓ <T v={{ en: 'done', zh: '已完成' }} /></>}</span>
      </div>
      <p className="small"><T v={lab.brief} /></p>
      <div className="row" style={{ gap: 6 }}>{lab.apps.map((a) => <Link key={a} href={`/apps/${a}/`} className="chip">{names[a] ?? a}</Link>)}</div>
      <b className="small"><T v={{ en: 'Do this in your Foundry', zh: '在你的 Foundry 中完成' }} /></b>
      <ol className="small">{lab.steps.map((s, i) => <li key={i}><T v={s} /></li>)}</ol>
      {lab.hint && <details className="small"><summary><T v={{ en: 'Hint', zh: '提示' }} /></summary><T v={lab.hint} /></details>}
      <b className="small"><T v={{ en: 'Done when', zh: '完成标准' }} /></b>
      <div className="col" style={{ gap: 4 }}>
        {lab.accept.map((a, i) => (
          <label key={i} className={`prod-item ${done.includes(i) ? 'done' : ''}`}>
            <input type="checkbox" checked={done.includes(i)} onChange={() => toggle(i)} /><span><T v={a} /></span>
          </label>
        ))}
      </div>
      <label className="small" style={{ display: 'block', marginTop: 8 }}>
        <b><T v={{ en: 'Evidence', zh: '证据' }} /></b> · <span className="muted"><T v={lab.evidence} /></span>
        <textarea className="input" rows={2} style={{ width: '100%', marginTop: 4 }} value={draft} onChange={(e) => setDraft(e.target.value)} onFocus={() => setEditing(true)}
          placeholder={pick({ en: 'Paste a resource path, RID or a one-line result', zh: '粘贴资源路径、RID 或一行结果' }, lang)}
          onBlur={(e) => { setEditing(false); saveEvidence(e.target.value); }} />
      </label>
    </section>
  );
}
